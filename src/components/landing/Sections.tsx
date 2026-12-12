import { AudioWaveform, Check, Cpu, FileVideo, HardDrive, MousePointerClick, Video, Workflow, Zap } from "lucide-react";
import { site } from "@/config/site";

const benefits = [
  {
    icon: AudioWaveform,
    title: "Sincronização automática",
    text: "O Tuco Sync alinha áudio e vídeo por você, sem precisar casar clipe por clipe.",
  },
  {
    icon: Video,
    title: "Agilidade em projetos multicâmera",
    text: "Várias câmeras e gravadores de áudio organizados na mesma timeline.",
  },
  {
    icon: MousePointerClick,
    title: "Menos trabalho manual",
    text: "Troque a parte repetitiva do processo por poucos cliques.",
  },
  {
    icon: Workflow,
    title: "Fluxo de edição mais eficiente",
    text: "Comece a edição com o material já sincronizado e pronto para o corte.",
  },
];

export function Benefits() {
  return (
    <section id="recursos" className="border-t border-border px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Recursos</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
            Menos tempo sincronizando. Mais tempo editando.
          </h2>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }, index) => (
            <article
              key={title}
              className="reveal group bg-background p-7 transition-colors duration-300 hover:bg-surface"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-card text-primary-glow transition-colors group-hover:border-primary/50">
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
              </div>
              <h3 className="mt-8 font-display text-xl leading-snug font-semibold">{title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProxyGeneration() {
  return (
    <section id="proxies" className="border-t border-border bg-surface px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="reveal">
          <p className="eyebrow">Novo recurso · Geração de proxies</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
            Arquivos mais leves. Uma edição mais fluida.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Além de sincronizar suas câmeras e fontes de áudio, o Tuco Sync também prepara proxies
            para você trabalhar com mais agilidade na edição, mesmo em projetos multicâmera pesados.
          </p>
          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary-glow">
                <Check className="size-3.5" />
              </span>
              <div>
                <h3 className="font-semibold">H.264</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Uma opção prática para gerar arquivos proxy leves e economizar espaço.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary-glow">
                <Check className="size-3.5" />
              </span>
              <div>
                <h3 className="font-semibold">Apple ProRes Proxy</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Um formato intraframe pensado para um fluxo de edição mais responsivo.
                </p>
              </div>
            </div>
          </div>
          <p className="mt-8 border-l-2 border-primary/60 pl-4 text-sm leading-relaxed text-muted-foreground">
            Sincronize, gere seus proxies e siga para a edição. Tudo em um fluxo de trabalho.
          </p>
        </div>

        <div className="reveal relative">
          <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-border bg-background p-5 shadow-(--shadow-glow) md:p-7">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-primary-glow">
                  <Cpu className="size-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold">Proxy Generator</p>
                  <p className="text-xs text-muted-foreground">Prepare sua mídia para editar</p>
                </div>
              </div>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary-glow">
                Workflow
              </span>
            </div>

            <div className="mt-6 rounded-xl border border-border bg-card/70 p-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <FileVideo className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">Arquivos originais · 4K</p>
                  <p className="text-xs text-muted-foreground">Múltiplas câmeras e gravações</p>
                </div>
                <span className="font-mono text-xs text-muted-foreground">SOURCE</span>
              </div>
              <div className="my-4 ml-5 h-7 border-l border-dashed border-primary/50" />
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-background p-3">
                  <div className="flex items-center gap-2 text-primary-glow">
                    <Zap className="size-4" />
                    <span className="font-mono text-xs font-semibold">H.264</span>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">Proxy leve</p>
                </div>
                <div className="rounded-lg border border-primary/35 bg-primary/5 p-3">
                  <div className="flex items-center gap-2 text-primary-glow">
                    <HardDrive className="size-4" />
                    <span className="font-mono text-xs font-semibold">PRORES PROXY</span>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">Fluxo de edição</p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-xl border border-border bg-card/50 p-4">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary-glow">
                <Workflow className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">Pronto para a edição</p>
                <p className="text-xs text-muted-foreground">Seu fluxo multicâmera, mais leve.</p>
              </div>
              <Check className="size-4 text-primary-glow" />
            </div>
          </div>
          <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Sincronização + proxies · Tuco Sync
          </p>
        </div>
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
  return (
    <section id="produto" className="border-t border-border bg-surface px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Produto</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
            Feito para quem vive de vídeo.
          </h2>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Um aplicativo de sincronização de áudio e vídeo pensado para a rotina de casamentos,
            eventos e gravações multicâmera.
          </p>
        </div>

        <ul className="divide-y divide-border border-y border-border">
          {audiences.map(({ title, text }, index) => (
            <li key={title} className="reveal grid grid-cols-[auto_minmax(0,1fr)] gap-6 py-8">
              <span className="pt-1.5 font-mono text-xs text-primary-glow">0{index + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Demo() {
  return (
    <section id="demonstracao" className="border-t border-border px-5 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="reveal text-center">
          <p className="eyebrow">Demonstração</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight md:text-5xl">
            Veja o Tuco Sync em ação.
          </h2>
        </div>

        <div className="reveal relative isolate mt-12 aspect-video overflow-hidden rounded-2xl border border-border bg-card md:rounded-3xl">
          {site.demoVideoEmbedUrl ? (
            <iframe
              src={site.demoVideoEmbedUrl}
              title="Demonstração do Tuco Sync"
              loading="lazy"
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
              className="size-full"
            />
          ) : (
            <img
              src={site.demoGif.url}
              alt="Demonstração do Tuco Sync sincronizando quatro câmeras e duas trilhas de áudio na timeline"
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
