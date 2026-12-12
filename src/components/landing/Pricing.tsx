import { Check, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { plans, site } from "@/config/site";
import { CtaLink } from "./CtaLink";

export function Pricing() {
  return (
    <section id="precos" className="border-t border-border bg-surface px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal text-center">
          <p className="eyebrow">Preços</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight md:text-5xl">
            Mensal ou anual.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Comece com {site.trialDays} dias gratuitos. Depois, escolha seu plano e assine diretamente dentro do aplicativo.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl gap-5 md:grid-cols-2">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "reveal flex flex-col rounded-2xl border bg-background p-8",
                plan.highlighted ? "border-primary/60 shadow-(--shadow-glow)" : "border-border",
              )}
            >
              <h3 className="eyebrow text-foreground">{plan.name}</h3>
              <p className="mt-6 font-display text-5xl font-bold tracking-tight">{plan.price}</p>
              <p className="mt-2 text-sm text-muted-foreground">{plan.period}</p>
              <p className="mt-6 mb-8 text-muted-foreground">{plan.description}</p>
              {plan.features.length > 0 && (
                <ul className="mt-6 space-y-3 border-t border-border pt-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-[0.95rem]">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary-glow" />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}
              <CtaLink
                href={plan.downloadUrl}
                variant={plan.highlighted ? "primary" : "outline"}
                className="mt-auto w-full"
              >
                <Download className="size-4" />
                Testar grátis por {site.trialDays} dias
              </CtaLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
