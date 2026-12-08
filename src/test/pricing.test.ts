import { describe, expect, it } from "vitest";
import { plans } from "@/config/site";

describe("planos", () => {
  it("cobra R$ 29,90 no plano mensal", () => {
    expect(plans.find((plan) => plan.name === "Mensal")?.price).toBe("R$ 29,90");
  });

  it("cobra no plano anual o valor de 11 meses", () => {
    expect(plans.find((plan) => plan.name === "Anual")?.price).toBe("R$ 328,90");
  });
});
