import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, CircleCheck, Copy, Loader2, Mail, RefreshCw } from "lucide-react";
import iconAsset from "@/assets/tuco-sync-icon.png.asset.json";
import { WaveBands } from "@/components/landing/WaveBands";
import { site } from "@/config/site";
import { expiryLabel, planLabel, waitForLicense, type License } from "@/lib/license";

const title = "Compra confirmada — Tuco Sync";
const description = "Sua chave de licença do Tuco Sync e como ativar o aplicativo no Mac.";

export const Route = createFileRoute("/obrigado")({
  validateSearch: (search: Record<string, unknown>): { session_id?: string } => {
    const value = search["session_id"];
    return typeof value === "string" && value ? { session_id: value } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ThankYou,
});

type State = { status: "loading" } | { status: "ready"; license: License } | { status: "unavailable" };

const activationSteps = [
  <>Abra o TUCO Sync no seu Mac e clique em <strong className="font-semibold text-foreground">Ativar Chave</strong> (ou Configurações).</>,
  <>Cole a chave acima e clique em <strong className="font-semibold text-foreground">Ativar</strong>.</>,
  <>Pronto! Sua licença será vinculada ao seu Mac.</>,
];

const cardClass = "rounded-3xl border border-border bg-card/70 p-6 backdrop-blur-xl sm:p-10";
const buttonClass =
  "inline-flex h-13 w-full items-center justify-center gap-2 rounded-full px-7 text-base font-medium transition-all duration-200 hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden sm:w-auto";

function ThankYou() {
  const { session_id: sessionId } = Route.useSearch();
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<State>(sessionId ? { status: "loading" } : { status: "unavailable" });

  useEffect(() => {
    if (!sessionId) {
      setState({ status: "unavailable" });
      return;
    }
    const controller = new AbortController();
    setState({ status: "loading" });
    void waitForLicense(sessionId, { signal: controller.signal }).then((result) => {
      if (!controller.signal.aborted) setState(result);
    });
    return () => controller.abort();
  }, [sessionId, attempt]);

  const retry = () => (sessionId ? setAttempt((value) => value + 1) : window.location.reload());

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <WaveBands />
      <header className="relative mx-auto flex h-16 max-w-3xl items-center px-5">
        <Link to="/" className="flex items-center gap-2.5" aria-label={site.name}>
          <img src={iconAsset.url} alt="" width={32} height={32} className="size-8 rounded-lg" />
          <span className="font-display text-lg font-bold tracking-tight">
            <span className="text-primary-glow">TUCO</span> Sync
          </span>
        </Link>
      </header>
      <main className="relative mx-auto max-w-3xl px-5 pt-8 pb-20 sm:pt-14">
        {state.status === "loading" && <Loading />}
        {state.status === "ready" && <Confirmed license={state.license} />}
        {state.status === "unavailable" && <Processing onRetry={retry} />}
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Precisa de ajuda? Escreva para{" "}
          <a href={`mailto:${site.contactEmail}`} className="text-foreground underline underline-offset-4">
            {site.contactEmail}
          </a>
          .
        </p>
      </main>
    </div>
  );
}

function Loading() {
  return (
    <section className={`${cardClass} hero-in text-center`} role="status" aria-live="polite">
      <Loader2 className="mx-auto size-10 animate-spin text-primary-glow" aria-hidden />
      <h1 className="mt-6 font-display text-2xl font-bold tracking-tight sm:text-3xl">
        Confirmando seu pagamento e gerando sua chave...
      </h1>
      <p className="mt-3 text-muted-foreground">Isso leva só alguns segundos. Não feche esta página.</p>
    </section>
  );
}

function Processing({ onRetry }: { onRetry: () => void }) {
  return (
    <section className={`${cardClass} hero-in text-center`}>
      <Mail className="mx-auto size-10 text-primary-glow" aria-hidden />
      <h1 className="mt-6 font-display text-2xl font-bold tracking-tight sm:text-3xl">
        Seu pagamento está sendo processado
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
        Assim que ele for confirmado, sua chave de licença será enviada para o e-mail cadastrado na compra. Caso não
        encontre na caixa de entrada, confira sua pasta de Spam ou Lixo Eletrônico.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className={`${buttonClass} mt-8 bg-primary text-primary-foreground shadow-[0_10px_40px_-10px_var(--primary)] hover:bg-primary/90`}
      >
        <RefreshCw className="size-4" aria-hidden />
        Tentar novamente
      </button>
    </section>
  );
}

function Confirmed({ license }: { license: License }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(license.licenseKey);
    } catch {
      const field = document.createElement("textarea");
      field.value = license.licenseKey;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
  };

  return (
    <div className="hero-in space-y-5">
      <section className={cardClass}>
        <p className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3.5 py-1.5 text-sm font-medium text-success">
          <CircleCheck className="size-4" aria-hidden />
          Pagamento confirmado
        </p>
        <h1 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-5xl">Obrigado pela sua compra!</h1>
        <p className="mt-3 text-muted-foreground">Esta é a sua chave de licença do TUCO Sync.</p>

        <div className="mt-8 rounded-2xl border border-primary/40 bg-background/60 p-5 sm:p-6">
          <p className="eyebrow">Chave de licença</p>
          <p data-testid="license-key" className="mt-3 font-mono text-xl font-medium break-all text-foreground select-all sm:text-2xl">
            {license.licenseKey}
          </p>
        </div>
        <button
          type="button"
          onClick={copy}
          className={`${buttonClass} mt-5 ${copied ? "bg-success text-success-foreground" : "bg-primary text-primary-foreground shadow-[0_10px_40px_-10px_var(--primary)] hover:bg-primary/90"}`}
        >
          {copied ? <Check className="size-5" aria-hidden /> : <Copy className="size-5" aria-hidden />}
          <span aria-live="polite">{copied ? "Chave copiada!" : "Copiar chave"}</span>
        </button>

        <dl className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
          <div>
            <dt className="eyebrow">Plano</dt>
            <dd className="mt-1.5 text-lg font-medium">{planLabel(license.plan) || "—"}</dd>
          </div>
          <div>
            <dt className="eyebrow">Validade</dt>
            <dd className="mt-1.5 text-lg font-medium">{expiryLabel(license.expiresAt)}</dd>
          </div>
        </dl>
      </section>

      <aside className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-primary/50 bg-primary/15 p-5 sm:p-6">
        <Mail className="mt-0.5 size-6 shrink-0 text-primary-glow" aria-hidden />
        <p className="text-base font-medium text-foreground">
          Também enviamos esta chave para o seu e-mail. Caso não encontre na caixa de entrada, confira sua pasta de
          Spam ou Lixo Eletrônico.
        </p>
      </aside>

      <section className={cardClass}>
        <h2 className="font-display text-2xl font-bold tracking-tight">Como ativar no Mac</h2>
        <ol className="mt-6 space-y-4">
          {activationSteps.map((step, index) => (
            <li key={index} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary/20 font-mono text-sm text-primary-glow">
                {index + 1}
              </span>
              <p className="pt-1 text-muted-foreground">{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
