import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/config/site";
import { useLanguage } from "@/lib/i18n";

export function Faq() {
  const { tr } = useLanguage();
  return (
    <section id="faq" className="border-t border-border px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
        <div className="reveal">
          <p className="eyebrow">{tr("Dúvidas")}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight md:text-5xl">
            Perguntas frequentes.
          </h2>
        </div>

        <Accordion type="single" collapsible className="reveal border-t border-border">
          {faqs.map((faq) => (
            <AccordionItem key={tr(faq.question)} value={tr(faq.question)}>
              <AccordionTrigger className="py-6 text-left font-display text-lg font-semibold hover:no-underline md:text-xl">
                {tr(faq.question)}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                {tr(faq.answer)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
