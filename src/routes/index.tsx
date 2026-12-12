import { createFileRoute } from "@tanstack/react-router";
import { Faq } from "@/components/landing/Faq";
import { Hero } from "@/components/landing/Hero";
import { Pricing } from "@/components/landing/Pricing";
import { Audience, Benefits, Demo, InstallationGuide, ProxyGeneration } from "@/components/landing/Sections";
import { FinalCta, SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";

const title = "Tuco Sync — Sincronizar áudio e vídeo de casamento, multicâmera e proxies";
const description =
  "Sincronize áudio e vídeo de casamento e projetos multicâmera. Gere proxies H.264 e ProRes Proxy para fluxos de edição no Premiere Pro e DaVinci Resolve. 30 dias grátis no macOS.";
const keywords =
  "sincronizar áudio e vídeo casamento, sincronização multicâmera, sincronizar câmeras e gravadores, proxy ProRes Premiere, proxy H.264, DaVinci Resolve, Adobe Premiere Pro, Tuco Sync";

export const Route = createFileRoute("/")({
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
