import { useState } from "react";
import { Check, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { annualBilledMonths, plans, planIncludes, site } from "@/config/site";
import { CtaLink } from "./CtaLink";

const monthsFree = 12 - annualBilledMonths;
const options = ["Mensal", "Anual", "Avulso"] as const;

export function Pricing() {
  const [selected, setSelected] = useState<(typeof options)[number]>("Anual");
  const plan = plans.find((item) => item.name === selected);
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
            Comece com {site.trialDays} dias gratuitos. Depois, escolha seu plano e pague com
            segurança pelo site.
          </p>
        </div>

        <article className="reveal mx-auto mt-14 max-w-lg rounded-2xl border border-primary/60 bg-background p-8 shadow-(--shadow-glow) md:p-10">
          <p className="eyebrow">Plano</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div
              role="radiogroup"
              aria-label="Tipo de plano"
              className="inline-flex rounded-full border border-border bg-card p-1"
            >
              {options.map((label) => (
                <button
                  key={label}
                  type="button"
                  role="radio"
                  aria-checked={selected === label}
                  onClick={() => setSelected(label)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                    selected === label
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            {selected === "Anual" && (
              <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary-glow">
                Economize {monthsFree} {monthsFree === 1 ? "mês" : "meses"}
              </span>
            )}
          </div>

          <p className="mt-8 font-display text-6xl font-bold tracking-tight">{plan.price}</p>
          <p className="mt-2 text-muted-foreground">
            {selected === "Anual" && `${plan.period}, cobrado uma vez por ano.`}
            {selected === "Mensal" && `${plan.period}, cobrado todo mês.`}
            {selected === "Avulso" && "Pagamento único, sem renovação."}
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

          <CtaLink href={plan.checkoutUrl} className="mt-10 w-full" size="lg">
            {plan.cta}
          </CtaLink>
          <CtaLink href={site.downloadUrl} variant="outline" className="mt-3 w-full">
            <Download className="size-4" />
            Testar grátis por {site.trialDays} dias
          </CtaLink>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Pagamento seguro pelo site. A chave chega por e-mail.
          </p>
        </article>
      </div>
    </section>
  );
}
