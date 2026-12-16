import { Check, Download, Settings2, ShieldAlert, Monitor, ArrowDown } from "lucide-react";
import proxyQueueAsset from "@/assets/tuco-sync-fila-proxies.webp.asset.json";
import { site } from "@/config/site";
import { useLanguage } from "@/lib/i18n";

const benefits = [
  {
    title: "Sincronização automática",
    text: "Alinha áudio e vídeo por você, sem precisar casar clipe por clipe.",
  },
  {
    title: "Multicâmera na mesma timeline",
    text: "Várias câmeras e gravadores de áudio organizados juntos, prontos para o corte.",
  },
  {
    title: "Proxies em H.264",
    text: "Versões leves para editar com fluidez e economizar espaço no disco.",
  },
  {
    title: "Apple ProRes Proxy",
    text: "Um formato intraframe pensado para um fluxo de edição mais responsivo.",
  },
  {
    title: "Fila de proxies com progresso",
    text: "Acompanhe a geração de cada clipe, do começo ao fim, sem adivinhar.",
  },
  {
    title: "Arquivos originais preservados",
    text: "Os proxies são versões de trabalho. A mídia de origem continua intacta.",
  },
  {
    title: "Pronto para Premiere Pro, DaVinci Resolve e Final Cut",
    text: "Material preparado para seguir direto para a sua edição.",
  },
  {
    title: "Para qualquer projeto multicâmera",
    text: "Eventos, shows, entrevistas ou gravações com várias câmeras e gravadores de áudio.",
  },
  {
    title: "Teste antes de assinar",
    text: "Use o aplicativo gratuitamente por {days} dias antes de escolher um plano.",
  },
];

export function Benefits() {
  const { tr } = useLanguage();
  return (
    <section id="recursos" className="border-t border-border px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-3xl">
          <p className="eyebrow">{tr("Recursos")}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
            {tr("Sincronização multicâmera para sua pós-produção.")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {tr("Câmeras e gravadores na mesma timeline, com proxies para seguir a edição.")}
          </p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ title, text }, index) => (
            <article key={title} className="reveal bg-background p-7">
              <span className="font-mono text-xs text-primary-glow">0{index + 1}</span>
              <h3 className="mt-4 font-display text-xl leading-snug font-semibold text-balance">
                {tr(title)}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{tr(text).replace("{days}", String(site.trialDays))}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProxyGeneration() {
  const { tr } = useLanguage();
  return (
    <section id="proxies" className="overflow-x-clip border-t border-border bg-surface px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="reveal">
          <p className="eyebrow">{tr("Geração de proxies")}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
            {tr("Gere proxies em H.264 e Apple ProRes Proxy.")}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {tr("Além de sincronizar suas câmeras e fontes de áudio, o Tuco Sync também prepara proxies para você trabalhar com mais agilidade na edição, mesmo em projetos multicâmera pesados.")}
          </p>
          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary-glow">
                <Check className="size-3.5" />
              </span>
              <div>
                <h3 className="font-semibold">{tr("H.264")}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {tr("Uma opção prática para gerar arquivos proxy leves e economizar espaço.")}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary-glow">
                <Check className="size-3.5" />
              </span>
              <div>
                <h3 className="font-semibold">{tr("Apple ProRes Proxy")}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {tr("Um formato intraframe pensado para um fluxo de edição mais responsivo.")}
                </p>
              </div>
            </div>
          </div>
          <p className="mt-8 border-l-2 border-primary/60 pl-4 text-sm leading-relaxed text-muted-foreground">
            {tr("Sincronize, gere seus proxies e siga para a edição. Tudo em um fluxo de trabalho.")}
          </p>
        </div>
        <figure className="reveal relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative rounded-2xl border border-border bg-card p-1.5 shadow-(--shadow-glow)">
            <img
              src={proxyQueueAsset.url}
              alt={tr("Fila de Proxies do Tuco Sync codificando arquivos de câmera em 720p H.264, com o progresso de cada clipe")}
              width={1144}
              height={1142}
              loading="lazy"
              className="h-auto w-full rounded-xl"
            />
          </div>
          <figcaption className="eyebrow relative mt-5 text-center">
            {tr("Fila de proxies no aplicativo")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const audiences = [
  {
    title: "Videomakers de casamento",
    text: "Cerimônia, festa, várias câmeras e gravadores de áudio. Deixe a sincronização com o Tuco Sync e comece a edição mais cedo.",
  },
  {
    title: "Produtoras",
    text: "Eventos e gravações multicâmera chegam à edição já sincronizados, projeto após projeto.",
  },
  {
    title: "Editores profissionais",
    text: "Menos tempo alinhando clipes à mão, mais tempo dedicado ao corte, ao ritmo e à história.",
  },
];

export function Audience() {
  const { tr } = useLanguage();
  return (
    <section id="produto" className="border-t border-border bg-surface px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{tr("Quem criou")}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
            {tr("Criado por um videomaker de casamento.")}
          </h2>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            {tr("Sou videomaker de casamento e criei o Tuco Sync para resolver uma etapa que também fazia parte da nossa própria rotina: organizar e sincronizar grandes volumes de áudio e vídeo.")}
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            {tr("O aplicativo está no início da sua jornada. Estamos usando o Tuco Sync nos nossos próprios trabalhos e evoluindo o produto a partir dessa experiência real.")}
          </p>
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {audiences.map(({ title, text }, index) => (
            <li key={title} className="reveal grid grid-cols-[auto_minmax(0,1fr)] gap-6 py-8">
              <span className="pt-1.5 font-mono text-xs text-primary-glow">0{index + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-semibold">{tr(title)}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{tr(text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Demo() {
  const { tr } = useLanguage();
  return (
    <section id="demonstracao" className="border-t border-border px-5 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="reveal text-center">
          <p className="eyebrow">{tr("Demonstração")}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight md:text-5xl">
            {tr("Veja o Tuco Sync em ação.")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            {tr("Do material bruto à timeline sincronizada: acompanhe o processo real, sem promessas artificiais de tempo economizado.")}
          </p>
        </div>
        <div className="reveal relative isolate mt-12 aspect-video overflow-hidden rounded-2xl border border-border bg-card md:rounded-3xl">
          {site.demoVideoEmbedUrl ? (
            <iframe
              src={site.demoVideoEmbedUrl}
              title={tr("Demonstração do Tuco Sync")}
              loading="lazy"
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
              className="size-full"
            />
          ) : (
            <img
              src={site.demoGif.url}
              alt={tr("Demonstração do Tuco Sync sincronizando quatro câmeras e duas trilhas de áudio na timeline")}
              width={site.demoGif.width}
              height={site.demoGif.height}
              loading="lazy"
              className="size-full object-cover"
            />
          )}
        </div>
      </div>
    </section>
  );
}

export function InstallationGuide() {
  const { tr, language } = useLanguage();
  const steps = [
    {
      icon: Download,
      title: "1. Baixe pelo site oficial",
      text: "Faça o download do instalador do Tuco Sync pelo botão desta página e abra o arquivo .dmg.",
    },
    {
      icon: Monitor,
      title: "2. Instale normalmente",
      text: "Arraste o Tuco Sync para a pasta Aplicativos. Depois, tente abrir o aplicativo uma primeira vez.",
    },
    {
      icon: Settings2,
      title: "3. Autorize em Privacidade e Segurança",
      text: "Se o macOS informar que não foi possível verificar o desenvolvedor, abra Ajustes do Sistema → Privacidade e Segurança e selecione Abrir Mesmo Assim para o Tuco Sync. Confirme em Abrir.",
    },
  ];
  return (
    <section id="instalacao" className="border-t border-border bg-surface px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-3xl">
          <p className="eyebrow">{tr("Instalação no Mac")}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
            {tr("Uma autorização extra na primeira abertura.")}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {tr("O Tuco Sync ainda não possui assinatura de desenvolvedor e notarização da Apple. Por isso, o macOS pode exibir um aviso de segurança ao abrir o aplicativo pela primeira vez. Isso não é uma análise ou certificação da Apple: é uma etapa manual de autorização feita por você.")}
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="reveal rounded-2xl border border-border bg-background p-6"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-card text-primary-glow">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-6 font-display text-lg font-semibold">{tr(title)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tr(text)}</p>
            </article>
          ))}
        </div>
        <div className="reveal mt-8 flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/5 p-5">
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-500" />
          <div>
            <p className="font-semibold">{tr("Importante: não desative a segurança do Mac.")}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {tr("Autorize somente o Tuco Sync e baixe o instalador exclusivamente pelo nosso site ou repositório oficial. Se o macOS indicar que o aplicativo contém malware ou foi danificado, não ignore o alerta: interrompa a instalação e fale com o suporte.")}
            </p>
            <a
              href={language === "en" ? "https://support.apple.com/en-us/102445" : "https://support.apple.com/pt-br/102445"}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary-glow hover:underline"
            >
              {tr("Consulte as orientações oficiais da Apple")}{" "}
              <ArrowDown className="size-3 rotate-[-45deg]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
