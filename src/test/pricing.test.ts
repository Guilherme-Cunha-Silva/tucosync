import { describe, expect, it } from "vitest";
import { faqs, plans, site } from "@/config/site";

describe("planos", () => {
  it("cobra R$ 29,90 no plano mensal", () => {
    expect(plans.find((plan) => plan.name === "Mensal")?.price).toBe("R$ 29,90");
  });

  it("cobra no plano anual o valor de 11 meses", () => {
    expect(plans.find((plan) => plan.name === "Anual")?.price).toBe("R$ 328,90");
  });

  it("cobra R$ 34,90 no plano avulso", () => {
    expect(plans.find((plan) => plan.name === "Avulso")?.price).toBe("R$ 34,90");
  });

  it("oferece 30 dias de teste gratuito", () => {
    expect(site.trialDays).toBe(30);
    expect(faqs.find((faq) => faq.question === "Posso testar antes de assinar?")?.answer).toContain(
      "30 dias",
    );
  });
});
