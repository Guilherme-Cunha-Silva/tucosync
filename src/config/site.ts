/**
 * Conteúdo editável do site Tuco Sync.
 * Atualize aqui o link de download, planos, contato e o vídeo de demonstração.
 */

import demoGifAsset from "@/assets/tuco-sync-demo.gif.asset.json";

export const site = {
  name: "Tuco Sync",
  /** Download público do instalador para macOS. Atualize este link a cada nova versão. */
  downloadUrl: "https://github.com/Guilherme-Cunha-Silva/tucosync/releases/download/v1.0.0/Tuco.Sync.dmg",
  /** E-mail de contato exibido no rodapé e no FAQ. */
  contactEmail: "contato@tucosync.com",
  termsUrl: "#",
  privacyUrl: "#",
  /** URL de incorporação (embed) de um vídeo de demonstração. Se preenchido, substitui o GIF. */
  demoVideoEmbedUrl: "",
  /** GIF de demonstração exibido na seção "Demonstração". */
  demoGif: { url: demoGifAsset.url, width: 960, height: 540 },
};

export type Plan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  /** O usuário baixa o app e contrata a assinatura dentro dele. */
  downloadUrl: string;
  highlighted?: boolean;
};

/** Preço do plano mensal, em reais. O anual é calculado a partir dele. */
export const monthlyPrice = 29.9;
/** O plano anual custa o valor desta quantidade de meses. */
export const annualBilledMonths = 11;
export const annualPrice = monthlyPrice * annualBilledMonths;

export function formatBRL(value: number) {
  return `R$ ${value.toFixed(2).replace(".", ",")}`;
}

/** Dois planos: mensal e anual. Itens de cada plano são opcionais (lista vazia = não aparece). */
export const plans: Plan[] = [
  {
    name: "Mensal",
    price: formatBRL(monthlyPrice),
    period: "por mês",
    description: "Assinatura com cobrança mensal.",
    features: [],
    cta: "Assinar no aplicativo",
    downloadUrl: "https://github.com/Guilherme-Cunha-Silva/tucosync/releases/download/v1.0.0/Tuco.Sync.dmg",
  },
  {
    name: "Anual",
    price: formatBRL(annualPrice),
    period: "por ano",
    description: `12 meses pelo valor de ${annualBilledMonths}.`,
    features: [],
    cta: "Assinar no aplicativo",
    downloadUrl: "https://github.com/Guilherme-Cunha-Silva/tucosync/releases/download/v1.0.0/Tuco.Sync.dmg",
    highlighted: true,
  },
];

export const faqs = [
  {
    question: "Como funciona o Tuco Sync?",
    answer:
      "Você reúne os arquivos das câmeras e dos gravadores de áudio do seu projeto e o Tuco Sync faz a sincronização automaticamente. Com tudo alinhado na timeline, é só exportar o projeto e seguir para a edição.",
  },
  {
    question: "Quais sistemas operacionais são compatíveis?",
    answer:
      "O Tuco Sync é compatível com macOS em Macs com chip Apple Silicon (linha M, como o M1).",
  },
  {
    question: "Como funciona a licença?",
    answer: `A licença é por assinatura. No plano mensal, a cobrança é de ${formatBRL(monthlyPrice)} por mês. No plano anual, você paga o valor de ${annualBilledMonths} meses: ${formatBRL(annualPrice)} por ano.`,
  },
  {
    question: "Como obter suporte?",
    answer: `Fale com a nossa equipe pelo e-mail ${site.contactEmail}.`,
  },
];

/** Abre links externos em nova aba; âncoras da página rolam normalmente. */
export function linkProps(url: string) {
  return /^https?:\/\//.test(url)
    ? { href: url, target: "_blank", rel: "noopener noreferrer" }
    : { href: url };
}
