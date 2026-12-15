import { createFileRoute } from "@tanstack/react-router";
import { Faq } from "@/components/landing/Faq";
import { Hero } from "@/components/landing/Hero";
import { Pricing } from "@/components/landing/Pricing";
import {
  Audience,
  Benefits,
  Demo,
  InstallationGuide,
  ProxyGeneration,
} from "@/components/landing/Sections";
import { FinalCta, SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";

const title =
  "Tuco Sync — Sincronização multicâmera e proxies para Premiere Pro, DaVinci Resolve e Final Cut";
const description =
  "Sincronize áudio e vídeo de projetos multicâmera e gere proxies H.264 e ProRes Proxy para edição no Premiere Pro, DaVinci Resolve e Final Cut. Criado por um videomaker de casamento. 30 dias grátis no macOS.";
const keywords =
  "sincronização multicâmera, sincronizar áudio e vídeo, sincronizar câmeras e gravadores, proxy ProRes Premiere, proxy H.264, DaVinci Resolve, Adobe Premiere Pro, Final Cut, Tuco Sync";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Benefits />
        <ProxyGeneration />
        <Audience />
        <Demo />
        <InstallationGuide />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
