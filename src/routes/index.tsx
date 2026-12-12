import { createFileRoute } from "@tanstack/react-router";
import { Faq } from "@/components/landing/Faq";
import { Hero } from "@/components/landing/Hero";
import { Pricing } from "@/components/landing/Pricing";
import { Audience, Benefits, Demo, ProxyGeneration } from "@/components/landing/Sections";
import { FinalCta, SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";

const title = "Tuco Sync — Sincronização multicâmera e geração de proxies";
const description =
  "Sincronize áudio e vídeo automaticamente e gere proxies em H.264 ou Apple ProRes Proxy. Mais agilidade para editar casamentos, eventos e projetos multicâmera.";

// No og:image here: hosting injects the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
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
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
