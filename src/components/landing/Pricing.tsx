import { useState } from "react";
import { Check, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { annualBilledMonths, plans, planIncludes, site } from "@/config/site";
import { CtaLink } from "./CtaLink";

const monthsFree = 12 - annualBilledMonths;

export function Pricing() {
  const [annual, setAnnual] = useState(true);
  const plan = plans.find((item) => item.name === (annual ? "Anual" : "Mensal"));
  if (!plan) throw new Error("Plano não encontrado em src/config/site.ts");

  return (
    <section id="precos" className="border-t border-border bg-surface px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal text-center">
          <p className="eyebrow">Preços</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight md:text-5xl">
            Assine do jeito que for melhor para você.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Comece com {site.trialDays} dias gratuitos e assine diretamente dentro do aplicativo.
          </p>
        </div>

        <article className="reveal mx-auto mt-14 max-w-lg rounded-2xl border border-primary/60 bg-background p-8 shadow-(--shadow-glow) md:p-10">
          <p className="eyebrow">Assinatura</p>

          <div className="mt-5 flex items-center gap-3">
            <div
              role="radiogroup"
              aria-label="Período de cobrança"
              className="inline-flex rounded-full border border-border bg-card p-1"
            >
              {[
                { label: "Mensal", value: false },
                { label: "Anual", value: true },
              ].map((option) => (
                <button
                  key={option.label}
                  type="button"
                  role="radio"
                  aria-checked={annual === option.value}
                  onClick={() => setAnnual(option.value)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                    annual === option.value
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {annual && (
              <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary-glow">
                Economize {monthsFree} {monthsFree === 1 ? "mês" : "meses"}
              </span>
            )}
          </div>

          <p className="mt-8 font-display text-6xl font-bold tracking-tight">{plan.price}</p>
          <p className="mt-2 text-muted-foreground">
            {annual
              ? `${plan.period}, cobrado uma vez por ano.`
              : `${plan.period}, cobrado todo mês.`}
          </p>
          <p className="mt-4 text-muted-foreground">{plan.description}</p>

          <ul className="mt-8 space-y-3 border-t border-border pt-8">
            {planIncludes.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-[0.95rem]">
                <Check className="mt-0.5 size-4 shrink-0 text-primary-glow" />
                {feature}
              </li>
            ))}
          </ul>

          <CtaLink href={plan.downloadUrl} className="mt-10 w-full" size="lg">
            <Download className="size-4" />
            Testar grátis
          </CtaLink>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Assinatura direto no aplicativo.
          </p>
        </article>
      </div>
    </section>
  );
}
