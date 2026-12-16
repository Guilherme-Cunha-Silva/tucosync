import { Download } from "lucide-react";
import { site } from "@/config/site";
import appAsset from "@/assets/tuco-sync-app.webp.asset.json";
import { CtaLink } from "./CtaLink";
import { WaveBands } from "./WaveBands";
import { useLanguage } from "@/lib/i18n";

export function Hero() {
  const { tr } = useLanguage();
  return (
    <section
      id="topo"
      className="relative isolate overflow-hidden px-5 pt-36 pb-20 md:pt-44 md:pb-28"
    >
      <WaveBands />
      <div className="mx-auto max-w-4xl text-center">
        <p className="eyebrow hero-in">{tr("Sincronização de áudio e vídeo · Multicâmera")}</p>
        <h1 className="hero-in mt-6 font-display text-[2.6rem] leading-[1.02] font-extrabold tracking-tight text-balance [animation-delay:80ms] sm:text-6xl md:text-7xl">
          {tr(site.home.heading)}{" "}
          <span className="bg-linear-to-r from-primary-glow to-primary bg-clip-text text-transparent">
            {tr(site.home.headingAccent)}
          </span>
        </h1>
        <p className="hero-in mx-auto mt-6 max-w-2xl text-lg text-pretty text-muted-foreground [animation-delay:160ms] md:text-xl">
          {tr(site.home.introduction)}
        </p>
        <div
          className="hero-in mt-7 flex flex-wrap items-center justify-center gap-2 [animation-delay:200ms]"
          aria-label="Editores compatíveis"
        >
          <span className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold">
            Adobe Premiere Pro
          </span>
          <span className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold">
            DaVinci Resolve
          </span>
          <span className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold">
            Final Cut
          </span>
        </div>
        <div className="hero-in mt-9 flex flex-col items-center gap-3 [animation-delay:240ms]">
          <CtaLink href={site.downloadUrl} size="lg">
            {tr("Testar grátis")}
            <Download className="size-4" />
          </CtaLink>
          <p className="text-sm text-muted-foreground">
            {tr("macOS · Apple Silicon. Windows em desenvolvimento.")}
          </p>
          <p className="text-xs text-muted-foreground">{tr("Teste por {days} dias. Assinatura pelo site.").replace("{days}", String(site.trialDays))}</p>
        </div>
      </div>
      <figure className="hero-in mx-auto mt-16 max-w-6xl [animation-delay:360ms] md:mt-20">
        <div className="rounded-2xl border border-border bg-card p-1.5 shadow-(--shadow-glow) md:rounded-3xl md:p-2">
          <img
            src={appAsset.url}
            alt={tr("Tela do Tuco Sync com quatro câmeras e duas trilhas de áudio sincronizadas na timeline")}
            width={1920}
            height={1202}
            fetchPriority="high"
            className="h-auto w-full rounded-xl md:rounded-2xl"
          />
        </div>
        <figcaption className="eyebrow mt-5 text-center">{tr("Tela real do aplicativo")}</figcaption>
      </figure>
    </section>
  );
}
