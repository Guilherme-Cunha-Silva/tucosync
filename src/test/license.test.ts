import { describe, expect, it, vi } from "vitest";
import { LICENSE_RETRY_MS, expiryLabel, planLabel, waitForLicense } from "@/lib/license";

const reply = (body: unknown) => new Response(JSON.stringify(body), { status: 200 });
const pending = () => reply({ ok: false, code: "pending" });

describe("chave de licença após a compra", () => {
  it("repete a cada 2 segundos enquanto está pendente e entrega a chave quando chega", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce(pending())
      .mockResolvedValueOnce(pending())
      .mockResolvedValueOnce(reply({ ok: true, license_key: "TUCO-1234", plan: "annual", expires_at: null }));
    const wait = vi.fn().mockResolvedValue(undefined);

    const result = await waitForLicense("cs_test_123", { fetchImpl, wait });

    expect(result).toEqual({ status: "ready", license: { licenseKey: "TUCO-1234", plan: "annual", expiresAt: null } });
    expect(fetchImpl).toHaveBeenCalledTimes(3);
    expect(wait).toHaveBeenCalledWith(LICENSE_RETRY_MS);
    expect(LICENSE_RETRY_MS).toBe(2000);
    expect(JSON.parse(fetchImpl.mock.calls[0]?.[1]?.body as string)).toEqual({ p_session_id: "cs_test_123" });
  });

  it("desiste depois de 10 tentativas", async () => {
    const fetchImpl = vi.fn().mockImplementation(async () => pending());
    const wait = vi.fn().mockResolvedValue(undefined);

    const result = await waitForLicense("cs_test_123", { fetchImpl, wait });

    expect(result).toEqual({ status: "unavailable" });
    expect(fetchImpl).toHaveBeenCalledTimes(10);
  });

  it("mostra o plano recebido como Mensal, Anual ou Vitalício", () => {
    expect(planLabel("monthly")).toBe("Mensal");
    expect(planLabel("anual")).toBe("Anual");
    expect(planLabel("Vitalício")).toBe("Vitalício");
    expect(planLabel("lifetime")).toBe("Vitalício");
  });

  it("mostra a validade em pt-BR ou 'Sem expiração'", () => {
    expect(expiryLabel(null)).toBe("Sem expiração");
    expect(expiryLabel("2027-12-14T15:00:00Z")).toBe("14 de dezembro de 2027");
  });
});
