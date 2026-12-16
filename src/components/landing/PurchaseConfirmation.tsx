import { useEffect, useState } from "react";
import { AlertTriangle, Check, Copy, Loader2, Mail } from "lucide-react";
import iconAsset from "@/assets/tuco-sync-icon.png.asset.json";
import { getLicenseBySession, type LicenseReady } from "@/lib/license";
import { useLanguage } from "@/lib/i18n";

const MAX_ATTEMPTS = 10;
const RETRY_DELAY_MS = 2000;

type State =
  { status: "loading" } | { status: "ready"; license: LicenseReady } | { status: "timeout" };

function formatExpiry(expiresAt: string | null, language: "pt" | "en") {
  if (!expiresAt) return language === "en" ? "No expiration" : "Sem expiração";
  return new Date(expiresAt).toLocaleDateString(language === "en" ? "en-US" : "pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });
}

export function PurchaseConfirmation({ sessionId }: { sessionId: string | undefined }) {
  const { language, setLanguage, tr } = useLanguage();
  const [state, setState] = useState<State>({ status: "loading" });
  const [attemptRun, setAttemptRun] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const checkoutLanguage = sessionStorage.getItem("tuco-checkout-language");
    if (checkoutLanguage === "en") setLanguage("en");
    sessionStorage.removeItem("tuco-checkout-language");
  }, [setLanguage]);

  useEffect(() => {
    if (!sessionId) {
      setState({ status: "timeout" });
      return;
    }

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let attempts = 0;
    setState({ status: "loading" });

    const run = async () => {
      attempts += 1;
      try {
        const data = await getLicenseBySession(sessionId);
        if (cancelled) return;
        if (data.ok) {
          setState({ status: "ready", license: data });
          return;
        }
      } catch {
        // Falha de rede ou resposta inesperada: conta como tentativa e tenta de novo.
      }
      if (cancelled) return;
      if (attempts >= MAX_ATTEMPTS) {
        setState({ status: "timeout" });
        return;
      }
      timer = setTimeout(run, RETRY_DELAY_MS);
    };

    run();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [sessionId, attemptRun]);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copyKey = async (key: string) => {
    try {
      await navigator.clipboard.writeText(key);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#10121A] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(112,76,250,0.35),transparent_70%)]"
      />

      <header className="relative mx-auto flex max-w-3xl items-center justify-between px-5 py-6">
        <a href="/" className="flex items-center gap-2.5" aria-label="Tuco Sync">
          <img src={iconAsset.url} alt="" width={32} height={32} className="size-8 rounded-lg" />
          <span className="font-display text-lg font-bold tracking-tight">
            <span className="text-[#9478FF]">TUCO</span> Sync
          </span>
        </a>
        <div className="inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1" role="group" aria-label="Language"><button type="button" onClick={() => setLanguage("pt")} aria-pressed={language === "pt"} className={`rounded-full px-2.5 py-1 text-xs font-semibold ${language === "pt" ? "bg-[#704CFA] text-white" : "text-white/60"}`}>PT</button><button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"} className={`rounded-full px-2.5 py-1 text-xs font-semibold ${language === "en" ? "bg-[#704CFA] text-white" : "text-white/60"}`}>EN</button></div>
      </header>

      <main className="relative mx-auto max-w-2xl px-5 pb-20 pt-6 md:pt-12">
        {state.status === "loading" && (
          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center shadow-[0_30px_80px_-30px_rgba(112,76,250,0.45)] backdrop-blur-xl md:p-12">
            <Loader2 className="mx-auto size-10 animate-spin text-[#9478FF]" aria-hidden />
            <h1 className="mt-6 font-display text-2xl font-bold tracking-tight md:text-3xl">
              {tr("Confirmando seu pagamento e gerando sua chave...")}
            </h1>
            <p className="mt-3 text-sm text-white/60">{tr("Isso leva só alguns segundos.")}</p>
          </section>
        )}

        {state.status === "ready" && (
          <div className="space-y-6">
            <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_30px_80px_-30px_rgba(112,76,250,0.45)] backdrop-blur-xl md:p-10">
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-[#26C77D]/15 text-[#26C77D]">
                <Check className="size-6" aria-hidden />
              </span>
              <h1 className="mt-6 font-display text-3xl font-bold tracking-tight md:text-4xl">
                {tr("Obrigado pela sua compra!")}
              </h1>

              <div className="mt-8 rounded-2xl border border-[#704CFA]/50 bg-[#704CFA]/10 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9478FF]">
                  {tr("Sua chave de licença")}
                </p>
                <p className="mt-3 break-all rounded-xl bg-black/40 px-4 py-4 font-mono text-lg tracking-wider text-white md:text-xl">
                  {state.license.license_key}
                </p>
                <button
                  type="button"
                  onClick={() => copyKey(state.license.license_key)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#704CFA] px-6 py-3.5 text-base font-semibold text-white shadow-[0_10px_40px_-10px_#704CFA] transition-colors hover:bg-[#9478FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9478FF]"
                >
                  {copied ? (
                    <Check className="size-5" aria-hidden />
                  ) : (
                    <Copy className="size-5" aria-hidden />
                  )}
                  {copied ? tr("Chave copiada!") : tr("Copiar chave")}
                </button>
              </div>

              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <dt className="text-xs uppercase tracking-[0.18em] text-white/50">{tr("Plano")}</dt>
                  <dd className="mt-2 font-display text-xl font-semibold">{language === "en" ? ({ monthly: "Monthly", mensal: "Monthly", annual: "Annual", anual: "Annual", one_time: "One-time", single: "One-time", avulso: "One-time" }[state.license.plan.toLowerCase()] ?? state.license.plan) : state.license.plan}</dd>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <dt className="text-xs uppercase tracking-[0.18em] text-white/50">{tr("Validade")}</dt>
                  <dd className="mt-2 font-display text-xl font-semibold capitalize">
                    {formatExpiry(state.license.expires_at, language)}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#26C77D]/40 bg-[#26C77D]/10 p-5">
                <Mail className="mt-0.5 size-5 shrink-0 text-[#26C77D]" aria-hidden />
                <p className="text-sm leading-relaxed text-white/90">
                  <strong className="font-semibold text-[#26C77D]">
                    {tr("Também enviamos esta chave para o seu e-mail.")}
                  </strong>{" "}
                  {tr("Caso não encontre na caixa de entrada, confira sua pasta de Spam ou Lixo Eletrônico.")}
                </p>
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:p-10">
              <h2 className="font-display text-xl font-semibold">{tr("Como ativar no Mac")}</h2>
              <ol className="mt-6 space-y-5">
                {[
                  tr("Abra o TUCO Sync no seu Mac e clique em Ativar Chave (ou Configurações)."),
                  tr("Cole a chave acima e clique em Ativar."),
                  tr("Pronto! Sua licença será vinculada ao seu Mac."),
                ].map((step, index) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#26C77D]/15 font-mono text-sm font-semibold text-[#26C77D]">
                      {index + 1}
                    </span>
                    <p className="pt-1 leading-relaxed text-white/80">{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        )}

        {state.status === "timeout" && (
          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-xl md:p-12">
            <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-[#704CFA]/20 text-[#9478FF]">
              <AlertTriangle className="size-6" aria-hidden />
            </span>
            <h1 className="mt-6 font-display text-2xl font-bold tracking-tight md:text-3xl">
              {tr("Seu pagamento está sendo processado.")}
            </h1>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-white/70">
              {tr("Assim que for confirmado, a chave de licença será enviada para o seu e-mail cadastrado. Caso não encontre, confira sua pasta de Spam ou Lixo Eletrônico.")}
            </p>
            <button
              type="button"
              onClick={() => setAttemptRun((value) => value + 1)}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-[#704CFA] px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_40px_-10px_#704CFA] transition-colors hover:bg-[#9478FF]"
            >
              {tr("Tentar novamente")}
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
