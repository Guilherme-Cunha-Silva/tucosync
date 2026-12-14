/**
 * Consulta a licença gerada para uma compra no Stripe.
 * A chave anon é pública por design (ela é enviada ao navegador); o acesso aos dados
 * é controlado pela função RPC no Supabase.
 */

const SUPABASE_URL = "https://arjshfkidmpyrokxfvqy.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFyanNoZmtpZG1weXJva3hmdnF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2NzkwMzcsImV4cCI6MjExMjI1NTAzN30.tonzxa-am5mfluT6f6UtHiQCRLkXmiWOL1eFMMGP-sA";

export type LicenseReady = {
  ok: true;
  license_key: string;
  plan: string;
  expires_at: string | null;
};

export type LicensePending = {
  ok: false;
  code: string;
};

export type LicenseResponse = LicenseReady | LicensePending;

export async function getLicenseBySession(sessionId: string): Promise<LicenseResponse> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/get_license_by_session`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify({ p_session_id: sessionId }),
  });

  if (!response.ok) {
    throw new Error(`Falha ao consultar a licença: HTTP ${response.status}`);
  }

  return (await response.json()) as LicenseResponse;
}
