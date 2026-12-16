import { Download } from "lucide-react";
import { site } from "@/config/site";
import { CtaLink } from "./CtaLink";
import { WaveBands } from "./WaveBands";
import { useLanguage } from "@/lib/i18n";

export function FinalCta() {
  const { tr } = useLanguage();
  return (
    <section className="relative isolate overflow-hidden border-t border-border px-5 py-28 text-center md:py-36">
      <WaveBands />
      <h2 className="reveal mx-auto max-w-3xl font-display text-4xl leading-tight font-extrabold tracking-tight text-balance md:text-6xl">
        {tr("Pronto para sincronizar sua próxima produção?")}
      </h2>
      <div className="reveal mt-9 flex flex-col items-center gap-4">
        <CtaLink href={site.downloadUrl} size="lg">
          <Download className="size-4" />
          {tr("Testar grátis")}
        </CtaLink>
        <p className="text-sm text-muted-foreground">{tr("Baixe agora e use {days} dias sem pagar.").replace("{days}", String(site.trialDays))}</p>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const { tr } = useLanguage();
  const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

  return (
    <footer className="border-t border-border px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <p className="font-display text-lg font-bold tracking-tight">
          <span className="text-primary-glow">TUCO</span> Sync
        </p>
        <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label={tr("Rodapé")}>
          <a href={`mailto:${site.contactEmail}`} className={linkClass}>
            {tr("Contato")}
          </a>
          <a href={site.termsUrl} className={linkClass}>
            {tr("Termos de uso")}
          </a>
          <a href={site.privacyUrl} className={linkClass}>
            {tr("Política de privacidade")}
          </a>
        </nav>
      </div>
    </footer>
  );
}
