/**
 * Busca da chave de licença depois da compra (página /obrigado).
 * A chave abaixo é pública (anon): só permite chamar a função de consulta.
 */
const LICENSE_ENDPOINT =
  "https://arjshfkidmpyrokxfvqy.supabase.co/rest/v1/rpc/get_license_by_session";
const LICENSE_PUBLIC_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFyanNoZmtpZG1weXJva3hmdnF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2NzkwMzcsImV4cCI6MjExMjI1NTAzN30.tonzxa-am5mfluT6f6UtHiQCRLkXmiWOL1eFMMGP-sA";

/** O webhook do pagamento pode demorar: 10 tentativas, uma a cada 2 segundos. */
export const LICENSE_MAX_ATTEMPTS = 10;
export const LICENSE_RETRY_MS = 2000;

export type License = { licenseKey: string; plan: string; expiresAt: string | null };
export type LicenseResult = { status: "ready"; license: License } | { status: "unavailable" };

type Options = {
  fetchImpl?: typeof fetch;
  wait?: (ms: number) => Promise<void>;
  signal?: AbortSignal;
};

const defaultWait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

async function requestLicense(sessionId: string, fetchImpl: typeof fetch, signal?: AbortSignal) {
  const response = await fetchImpl(LICENSE_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: LICENSE_PUBLIC_KEY,
      Authorization: `Bearer ${LICENSE_PUBLIC_KEY}`,
    },
    body: JSON.stringify({ p_session_id: sessionId }),
    ...(signal ? { signal } : {}),
  });
  if (!response.ok) return null;
  const data: unknown = await response.json();
  if (typeof data !== "object" || data === null) return null;
  const record = data as Record<string, unknown>;
  const key = record["license_key"];
  if (record["ok"] !== true || typeof key !== "string" || !key) return null;
  const plan = record["plan"];
  const expires = record["expires_at"];
  return {
    licenseKey: key,
    plan: typeof plan === "string" ? plan : "",
    expiresAt: typeof expires === "string" ? expires : null,
  } satisfies License;
}

/** Consulta a chave e repete enquanto o pagamento ainda não foi registrado. */
export async function waitForLicense(sessionId: string, options: Options = {}): Promise<LicenseResult> {
  const { fetchImpl = fetch, wait = defaultWait, signal } = options;
  for (let attempt = 1; attempt <= LICENSE_MAX_ATTEMPTS; attempt++) {
    if (signal?.aborted) break;
    try {
      const license = await requestLicense(sessionId, fetchImpl, signal);
      if (license) return { status: "ready", license };
    } catch {
      // Falha de rede conta como tentativa; a próxima pode funcionar.
    }
    if (attempt < LICENSE_MAX_ATTEMPTS) await wait(LICENSE_RETRY_MS);
  }
  return { status: "unavailable" };
}

const planLabels: Record<string, string> = {
  mensal: "Mensal",
  monthly: "Mensal",
  month: "Mensal",
  anual: "Anual",
  annual: "Anual",
  yearly: "Anual",
  year: "Anual",
  vitalicio: "Vitalício",
  lifetime: "Vitalício",
};

/** Nome do plano como aparece para o cliente; valores desconhecidos aparecem como vieram. */
export function planLabel(plan: string) {
  const key = plan.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return planLabels[key] ?? plan.trim();
}

export function expiryLabel(expiresAt: string | null) {
  if (!expiresAt) return "Sem expiração";
  const date = new Date(expiresAt);
  if (Number.isNaN(date.getTime())) return expiresAt;
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "America/Sao_Paulo" }).format(date);
}
