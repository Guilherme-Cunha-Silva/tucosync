/**
 * Conteúdo editável do site Tuco Sync.
 * Troque aqui links de checkout, planos, contato e o vídeo de demonstração.
 */

export const site = {
  name: "Tuco Sync",
  /** Link usado pelos botões "Começar agora". Troque por um link externo de checkout quando existir. */
  checkoutUrl: "#precos",
  /** E-mail de contato exibido no rodapé e no FAQ. */
  contactEmail: "contato@tucosync.com",
  termsUrl: "#",
  privacyUrl: "#",
  /** URL de incorporação (embed) do vídeo de demonstração. Vazio = mostra o espaço reservado. */
  demoVideoEmbedUrl: "",
};

export type Plan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  /** Link externo de checkout deste plano. */
  checkoutUrl: string;
  highlighted?: boolean;
};

/** PLACEHOLDERS: substitua pelos planos, preços e condições reais. */
export const plans: Plan[] = [
  {
    name: "Plano 1",
    price: "R$ —",
    period: "período a definir",
    description: "Descrição curta deste plano.",
    features: ["Item incluído no plano", "Item incluído no plano", "Item incluído no plano"],
    cta: "Começar agora",
    checkoutUrl: "#precos",
  },
  {
    name: "Plano 2",
    price: "R$ —",
    period: "período a definir",
    description: "Descrição curta deste plano.",
    features: ["Item incluído no plano", "Item incluído no plano", "Item incluído no plano"],
    cta: "Começar agora",
    checkoutUrl: "#precos",
    highlighted: true,
  },
  {
    name: "Plano 3",
    price: "R$ —",
    period: "período a definir",
    description: "Descrição curta deste plano.",
    features: ["Item incluído no plano", "Item incluído no plano", "Item incluído no plano"],
    cta: "Começar agora",
    checkoutUrl: "#precos",
  },
];

export const faqs = [
  {
    question: "Como funciona o Tuco Sync?",
    answer:
      "Você reúne os arquivos das câmeras e dos gravadores de áudio do seu projeto e o Tuco Sync faz a sincronização automaticamente. Com tudo alinhado na timeline, é só exportar o projeto e seguir para a edição.",
  },
  {
    // PLACEHOLDER: informe os sistemas operacionais compatíveis.
    question: "Quais sistemas operacionais são compatíveis?",
    answer: "As informações de compatibilidade serão publicadas aqui em breve.",
  },
  {
    // PLACEHOLDER: explique o modelo de licença.
    question: "Como funciona a licença?",
    answer: "Os detalhes da licença serão publicados em breve, junto com os planos.",
  },
  {
    question: "Como obter suporte?",
    answer: `Fale com a nossa equipe pelo e-mail ${site.contactEmail}.`,
  },
];

/** Abre links externos (checkout) em nova aba; âncoras da página rolam normalmente. */
export function linkProps(url: string) {
  return /^https?:\/\//.test(url)
    ? { href: url, target: "_blank", rel: "noopener noreferrer" }
    : { href: url };
}
