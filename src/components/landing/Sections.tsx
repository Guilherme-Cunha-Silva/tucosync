import { AudioWaveform, Check, ChevronsUpDown, HardDrive, MousePointerClick, Video, Workflow } from "lucide-react";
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

// Miniatura da timeline: [recuo %, largura %] de cada clipe na trilha.
const proxyTracks: { label: string; audio?: boolean; clips: [number, number][] }[] = [
  { label: "V1", clips: [[6, 9], [1, 30], [1, 14], [1, 22]] },
  { label: "V2", clips: [[6, 12], [3, 8], [9, 38]] },
  { label: "V3", clips: [[10, 26], [1, 16], [1, 24]] },
  { label: "A1", audio: true, clips: [[2, 94]] },
];

const proxySteps = ["Sincronize o projeto", "Escolha H.264 ou ProRes Proxy", "Clique em Proxies"];

export function ProxyGeneration() {
  return (
    <section id="proxies" className="border-t border-border bg-surface px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="reveal">
          <p className="eyebrow">Geração de proxies</p>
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
          <div
            aria-hidden="true"
            className="relative overflow-hidden rounded-2xl border border-border bg-[#0b0d14] shadow-(--shadow-glow)"
          >
            <div className="space-y-1.5 p-4 md:p-5">
              {proxyTracks.map(({ label, clips, audio }) => (
                <div key={label} className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-3">
                  <span className="font-mono text-[11px] font-semibold text-muted-foreground">{label}</span>
                  <div className="flex h-9 gap-1 rounded-md bg-white/[0.03] p-0.5 md:h-10">
                    {clips.map(([offset, width], index) => (
                      <span
                        key={index}
                        style={{ marginLeft: `${offset}%`, width: `${width}%` }}
                        className={
                          audio
                            ? "proxy-wave rounded-[5px] bg-emerald-500 text-emerald-900/70"
                            : "proxy-wave rounded-[5px] bg-blue-600 text-blue-950/60"
                        }
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.02] px-4 py-3.5 md:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-primary text-primary-glow">
                  <Check className="size-3.5" />
                </span>
                <p className="truncate text-sm font-semibold">Sincronização concluída!</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium">
                  720p H.264
                  <ChevronsUpDown className="size-3.5 text-muted-foreground" />
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/50 bg-emerald-500/10 px-3 py-2 text-sm font-semibold text-emerald-400 ring-4 ring-emerald-500/15">
                  <HardDrive className="size-4" />
                  Proxies
                </span>
              </div>
            </div>
          </div>

          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {proxySteps.map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-sm leading-snug text-muted-foreground">
                <span className="font-mono text-xs text-primary-glow">0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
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
