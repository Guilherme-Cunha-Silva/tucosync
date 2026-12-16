import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { linkProps } from "@/config/site";
import { useLanguage } from "@/lib/i18n";

const styles = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_10px_40px_-10px_var(--primary)]",
  light: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
  outline: "border border-input text-foreground hover:bg-accent",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  size?: "md" | "lg";
  className?: string;
};

/** Botão de ação para navegação interna ou links externos. */
export function CtaLink({ href, children, variant = "primary", size = "md", className }: Props) {
  const { language } = useLanguage();
  return (
    <a
      onClick={() => { if (href.includes("buy.stripe.com")) { try { sessionStorage.setItem("tuco-checkout-language", language); } catch { /* Checkout should still open if storage is unavailable. */ } } }}
      {...linkProps(href)}
      {...(href.includes("buy.stripe.com") ? { target: "_self", rel: undefined } : {})}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden",
        size === "lg" ? "h-13 px-7 text-base" : "h-10 px-5 text-sm",
        styles[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
