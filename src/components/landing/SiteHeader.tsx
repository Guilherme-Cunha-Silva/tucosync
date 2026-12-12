import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import iconAsset from "@/assets/tuco-sync-icon.png.asset.json";
import { site } from "@/config/site";
import { CtaLink } from "./CtaLink";

const links = [
  { label: "Produto", href: "#produto" },
  { label: "Recursos", href: "#recursos" },
  { label: "Proxies", href: "#proxies" },
  { label: "Preços", href: "#precos" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#topo" className="flex shrink-0 items-center gap-2.5" aria-label={site.name}>
          <img src={iconAsset.url} alt="" width={32} height={32} className="size-8 rounded-lg" />
          <span className="font-display text-lg font-bold tracking-tight">
            <span className="text-primary-glow">TUCO</span> Sync
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CtaLink href={site.downloadUrl} variant="light">
            <Download className="size-4" />
            Baixar para macOS
          </CtaLink>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex size-10 items-center justify-center rounded-full border border-input text-foreground md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border px-5 py-3 md:hidden" aria-label="Principal (celular)">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-base text-muted-foreground hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
