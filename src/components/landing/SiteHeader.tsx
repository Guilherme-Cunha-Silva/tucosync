import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import iconAsset from "@/assets/tuco-sync-icon.png.asset.json";
import { site } from "@/config/site";
import { CtaLink } from "./CtaLink";
import { useLanguage } from "@/lib/i18n";

const links = [
  { label: "Produto", href: "#produto" }, { label: "Recursos", href: "#recursos" },
  { label: "Proxies", href: "#proxies" }, { label: "Instalação", href: "#instalacao" },
  { label: "Preços", href: "#precos" },
];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, tr } = useLanguage();
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
      <a href="#topo" className="flex shrink-0 items-center gap-2.5" aria-label={site.name}>
        <img src={iconAsset.url} alt="" width={32} height={32} className="size-8 rounded-lg" />
        <span className="font-display text-lg font-bold tracking-tight"><span className="text-primary-glow">TUCO</span> Sync</span>
      </a>
      <nav className="hidden items-center gap-5 md:flex" aria-label={tr("Principal")}>
        {links.map(link => <a key={link.href} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{tr(link.label)}</a>)}
      </nav>
      <div className="flex shrink-0 items-center gap-2">
        <div className="inline-flex rounded-full border border-border bg-card p-1" role="group" aria-label="Language">
          {(["pt","en"] as const).map(lang => <button key={lang} type="button" onClick={() => setLanguage(lang)} aria-pressed={language===lang} className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${language===lang ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{lang.toUpperCase()}</button>)}
        </div>
        <CtaLink href={site.downloadUrl} variant="light"><Download className="size-4" /><span className="hidden sm:inline">{tr("Baixar para macOS")}</span><span className="sm:hidden">macOS</span></CtaLink>
        <button type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-label={tr(open ? "Fechar menu" : "Abrir menu")} className="inline-flex size-10 items-center justify-center rounded-full border border-input text-foreground md:hidden">{open ? <X className="size-4" /> : <Menu className="size-4" />}</button>
      </div>
    </div>
    {open && <nav className="border-t border-border px-5 py-3 md:hidden" aria-label={tr("Principal (celular)")}>{links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-3 text-base text-muted-foreground hover:text-foreground">{tr(link.label)}</a>)}</nav>}
  </header>;
}
