/**
 * Conteúdo editável do site Tuco Sync.
 * Atualize aqui o link de download, planos, contato e o vídeo de demonstração.
 */

import demoGifAsset from "@/assets/tuco-sync-demo.gif.asset.json";

export const site = {
  name: "Tuco Sync",
  home: {
    title: "Tuco Sync — Sincronizar áudio e vídeo multicâmera no Mac",
    description:
      "Sincronize câmeras e gravadores de áudio no Mac e gere proxies H.264 ou ProRes Proxy para Premiere Pro, DaVinci Resolve e Final Cut.",
    heading: "Sincronize áudio e vídeo.",
    headingAccent: "Prepare sua edição multicâmera.",
    introduction:
      "Alinhe o material de várias câmeras e gravadores de áudio automaticamente. Gere proxies em H.264 ou Apple ProRes Proxy e prepare seus projetos para edição no Premiere Pro, DaVinci Resolve ou Final Cut.",
  },
  /** Download público do instalador para macOS. Atualize este link a cada nova versão. */
  downloadUrl:
    "https://github.com/Guilherme-Cunha-Silva/tucosync/releases/latest/download/Tuco.Sync.dmg",
  /** Dias de teste gratuito antes da assinatura. Aparece nos botões, nos preços e no FAQ. */
  trialDays: 30,
  contactEmail: "tuco.sync@gmail.com",
  termsUrl: "#",
  privacyUrl: "#",
  demoVideoEmbedUrl: "",
  demoGif: { url: demoGifAsset.url, width: 960, height: 540 },
};

export type Plan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  checkoutUrl: string;
  downloadUrl: string;
  highlighted?: boolean;
};

export const monthlyPrice = 29.9;
export const annualBilledMonths = 11;
export const singlePrice = 34.9;
export const annualPrice = monthlyPrice * annualBilledMonths;

export function formatBRL(value: number) {
  return `R$ ${value.toFixed(2).replace(".", ",")}`;
}

/** Itens exibidos no card de preço. Edite aqui para mudar o que cada plano inclui. */
export const planIncludes = [
  "Sincronização automática de áudio e vídeo",
  "Multicâmera e gravadores de áudio na mesma timeline",
  "Proxies em H.264 e Apple ProRes Proxy",
  "Arquivos originais preservados",
];

export const plans: Plan[] = [
  {
    name: "Mensal",
    price: formatBRL(monthlyPrice),
    period: "por mês",
    description: "Assinatura com cobrança mensal.",
    features: [],
    cta: "Assinar agora",
    checkoutUrl: "https://buy.stripe.com/dRmfZg83X8Sf4QV9Gxd7q00",
    downloadUrl: site.downloadUrl,
  },
  {
    name: "Anual",
    price: formatBRL(annualPrice),
    period: "por ano",
    description: `12 meses pelo valor de ${annualBilledMonths}.`,
    features: [],
    cta: "Assinar agora",
    checkoutUrl: "https://buy.stripe.com/6oU5kC3NHd8vbfjg4Vd7q01",
    downloadUrl: site.downloadUrl,
    highlighted: true,
  },
  {
    name: "Avulso",
    price: formatBRL(singlePrice),
    period: "pagamento único",
    description: "Compra avulsa, sem assinatura.",
    features: [],
    cta: "Comprar agora",
    checkoutUrl: "https://buy.stripe.com/5kQcN41Fz6K72IN7ypd7q02",
    downloadUrl: site.downloadUrl,
  },
];

export const faqs = [
  {
    question: "Posso sincronizar várias câmeras e gravadores de áudio?",
    answer:
      "Sim. O Tuco Sync sincroniza áudio e vídeo automaticamente e organiza câmeras e gravadores na mesma timeline. É uma ferramenta para preparar projetos multicâmera de casamentos, eventos, shows e entrevistas antes da edição.",
  },
  {
    question: "Com quais editores posso trabalhar?",
    answer:
      "O Tuco Sync foi desenvolvido para preparar projetos que seguem para edição no Adobe Premiere Pro, no DaVinci Resolve e no Final Cut. Ele organiza a sincronização e a geração de proxies para dar continuidade ao seu fluxo de pós-produção.",
  },
  {
    question: "Quais formatos de proxy estão disponíveis?",
    answer:
      "Você pode gerar proxies em H.264 ou Apple ProRes Proxy. São opções para preparar versões mais leves dos arquivos e adaptar o fluxo de trabalho às necessidades de cada projeto.",
  },
  {
    question: "Os proxies substituem os arquivos originais?",
    answer:
      "Não. Os proxies são versões de trabalho para facilitar a edição. Os arquivos originais continuam sendo a mídia de origem do projeto.",
  },
  {
    question: "Quais sistemas operacionais são compatíveis?",
    answer:
      "No momento, o Tuco Sync está disponível para macOS em Macs com Apple Silicon (linha M, como M1, M2, M3 e M4). A versão para Windows está em desenvolvimento.",
  },
  {
    question: "Por que o Mac pode mostrar um aviso ao instalar?",
    answer:
      "O aplicativo ainda não possui assinatura e notarização da Apple. Por isso, o macOS pode exibir um aviso na primeira abertura. Na seção Instalação no Mac, explicamos como autorizar somente o Tuco Sync em Privacidade e Segurança, sem desativar a proteção geral do sistema.",
  },
  {
    question: "Posso testar antes de assinar?",
    answer: `Sim. Você pode testar o Tuco Sync gratuitamente por ${site.trialDays} dias antes de assinar.`,
  },
  {
    question: "Como funciona a licença?",
    answer: `Depois dos ${site.trialDays} dias gratuitos, você escolhe um plano no site: mensal por ${formatBRL(monthlyPrice)} ao mês, anual por ${formatBRL(annualPrice)} ao ano (12 meses pelo valor de ${annualBilledMonths}) ou avulso por ${formatBRL(singlePrice)} em pagamento único. Após a compra, sua chave de licença aparece na página de confirmação e também é enviada para o seu e-mail.`,
  },
  {
    question: "Como obter suporte?",
    answer: `Fale com a nossa equipe pelo e-mail ${site.contactEmail}.`,
  },
];

export function linkProps(url: string) {
  return /^https?:\/\//.test(url)
    ? { href: url, target: "_blank", rel: "noopener noreferrer" }
    : { href: url };
}
