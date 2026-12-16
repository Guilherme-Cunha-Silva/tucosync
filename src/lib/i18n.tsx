import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type Language = "pt" | "en";

const translations: Record<string, string> = {
  "Produto":"Product","Recursos":"Features","Proxies":"Proxies","Instalação":"Installation","Preços":"Pricing",
  "Baixar para macOS":"Download for macOS","Fechar menu":"Close menu","Abrir menu":"Open menu","Principal":"Main navigation","Principal (celular)":"Main navigation",
  "Sincronização de áudio e vídeo · Multicâmera":"Audio & video sync · Multicam",
  "Sincronize áudio e vídeo.":"Sync audio and video.","Prepare sua edição multicâmera.":"Get your multicam edit ready.",
  "Alinhe o material de várias câmeras e gravadores de áudio automaticamente. Gere proxies em H.264 ou Apple ProRes Proxy e prepare seus projetos para edição no Premiere Pro, DaVinci Resolve ou Final Cut.":"Automatically sync footage from multiple cameras and audio recorders. Generate H.264 or Apple ProRes Proxy files and get your projects ready for editing in Premiere Pro, DaVinci Resolve, or Final Cut.",
  "Testar grátis":"Try for free","macOS · Apple Silicon. Windows em desenvolvimento.":"macOS · Apple Silicon. Windows in development.",
  "Teste por {days} dias. Assinatura pelo site.":"Try it free for {days} days. Subscribe on our website.",
  "Tela real do aplicativo":"Real app interface",
  "Recursos":"Features","Sincronização multicâmera para sua pós-produção.":"Multicam synchronization for your post-production.",
  "Câmeras e gravadores na mesma timeline, com proxies para seguir a edição.":"Cameras and audio recorders on one timeline, with proxies ready for editing.",
  "Sincronização automática":"Automatic synchronization","Alinha áudio e vídeo por você, sem precisar casar clipe por clipe.":"Syncs audio and video for you, without manually matching clips one by one.",
  "Multicâmera na mesma timeline":"Multiple cameras on one timeline","Várias câmeras e gravadores de áudio organizados juntos, prontos para o corte.":"Multiple cameras and audio recorders organized together, ready for editing.",
  "Proxies em H.264":"H.264 proxies","Versões leves para editar com fluidez e economizar espaço no disco.":"Lightweight files for smoother editing and less disk space usage.",
  "Apple ProRes Proxy":"Apple ProRes Proxy","Um formato intraframe pensado para um fluxo de edição mais responsivo.":"An intraframe format designed for a more responsive editing workflow.",
  "Fila de proxies com progresso":"Proxy queue with progress","Acompanhe a geração de cada clipe, do começo ao fim, sem adivinhar.":"Track each clip's proxy generation from start to finish.",
  "Arquivos originais preservados":"Original files stay untouched","Os proxies são versões de trabalho. A mídia de origem continua intacta.":"Proxies are working copies. Your original media remains untouched.",
  "Pronto para Premiere Pro, DaVinci Resolve e Final Cut":"Ready for Premiere Pro, DaVinci Resolve, and Final Cut","Material preparado para seguir direto para a sua edição.":"Media prepared to move straight into your editing workflow.",
  "Para qualquer projeto multicâmera":"For any multicam project","Eventos, shows, entrevistas ou gravações com várias câmeras e gravadores de áudio.":"Events, concerts, interviews, or recordings with multiple cameras and audio recorders.",
  "Teste antes de assinar":"Try before subscribing","Use o aplicativo gratuitamente por {days} dias antes de escolher um plano.":"Use the app free for {days} days before choosing a plan.",
  "Geração de proxies":"Proxy generation","Gere proxies em H.264 e Apple ProRes Proxy.":"Generate H.264 and Apple ProRes Proxy files.",
  "Além de sincronizar suas câmeras e fontes de áudio, o Tuco Sync também prepara proxies para você trabalhar com mais agilidade na edição, mesmo em projetos multicâmera pesados.":"Along with syncing your cameras and audio sources, Tuco Sync also generates proxies so you can edit more efficiently, even on demanding multicam projects.",
  "Uma opção prática para gerar arquivos proxy leves e economizar espaço.":"A practical option for creating lightweight proxy files and saving storage space.",
  "Sincronize, gere seus proxies e siga para a edição. Tudo em um fluxo de trabalho.":"Sync, generate your proxies, and move on to editing. All in one workflow.",
  "Fila de Proxies do Tuco Sync codificando arquivos de câmera em 720p H.264, com o progresso de cada clipe":"Tuco Sync proxy queue encoding camera files in 720p H.264, with each clip's progress",
  "Fila de proxies no aplicativo":"In-app proxy queue",
  "Quem criou":"Who built it","Criado por um videomaker de casamento.":"Created by a wedding filmmaker.",
  "Sou videomaker de casamento e criei o Tuco Sync para resolver uma etapa que também fazia parte da nossa própria rotina: organizar e sincronizar grandes volumes de áudio e vídeo.":"I'm a wedding filmmaker, and I created Tuco Sync to solve a task that was part of our own workflow: organizing and syncing large volumes of audio and video.",
  "O aplicativo está no início da sua jornada. Estamos usando o Tuco Sync nos nossos próprios trabalhos e evoluindo o produto a partir dessa experiência real.":"The app is just getting started. We're using Tuco Sync in our own projects and improving it based on real-world experience.",
  "Videomakers de casamento":"Wedding filmmakers","Cerimônia, festa, várias câmeras e gravadores de áudio. Deixe a sincronização com o Tuco Sync e comece a edição mais cedo.":"Ceremony, reception, multiple cameras, and audio recorders. Let Tuco Sync handle synchronization so you can start editing sooner.",
  "Produtoras":"Production companies","Eventos e gravações multicâmera chegam à edição já sincronizados, projeto após projeto.":"Multicam events and recordings arrive in the edit already synced, project after project.",
  "Editores profissionais":"Professional editors","Menos tempo alinhando clipes à mão, mais tempo dedicado ao corte, ao ritmo e à história.":"Less time manually syncing clips, more time focused on the cut, pacing, and story.",
  "Demonstração":"Demo","Veja o Tuco Sync em ação.":"See Tuco Sync in action.",
  "Do material bruto à timeline sincronizada: acompanhe o processo real, sem promessas artificiais de tempo economizado.":"From raw footage to a synced timeline: see the real workflow, with no inflated time-saving claims.",
  "Demonstração do Tuco Sync":"Tuco Sync demo","Demonstração do Tuco Sync sincronizando quatro câmeras e duas trilhas de áudio na timeline":"Tuco Sync demo syncing four cameras and two audio tracks on the timeline",
  "Instalação no Mac":"Installing on Mac","Uma autorização extra na primeira abertura.":"One extra approval the first time you open the app.",
  "O Tuco Sync ainda não possui assinatura de desenvolvedor e notarização da Apple. Por isso, o macOS pode exibir um aviso de segurança ao abrir o aplicativo pela primeira vez. Isso não é uma análise ou certificação da Apple: é uma etapa manual de autorização feita por você.":"Tuco Sync is not yet signed and notarized by Apple. Because of this, macOS may show a security warning the first time you open the app. This is not an Apple review or certification: it is a manual approval step performed by you.",
  "1. Baixe pelo site oficial":"1. Download from the official website","Faça o download do instalador do Tuco Sync pelo botão desta página e abra o arquivo .dmg.":"Download the Tuco Sync installer using the button on this page, then open the .dmg file.",
  "2. Instale normalmente":"2. Install as usual","Arraste o Tuco Sync para a pasta Aplicativos. Depois, tente abrir o aplicativo uma primeira vez.":"Drag Tuco Sync into your Applications folder. Then try opening the app once.",
  "3. Autorize em Privacidade e Segurança":"3. Approve in Privacy & Security","Se o macOS informar que não foi possível verificar o desenvolvedor, abra Ajustes do Sistema → Privacidade e Segurança e selecione Abrir Mesmo Assim para o Tuco Sync. Confirme em Abrir.":"If macOS says the developer cannot be verified, open System Settings → Privacy & Security and select Open Anyway for Tuco Sync. Confirm by clicking Open.",
  "Importante: não desative a segurança do Mac.":"Important: do not disable your Mac's security.",
  "Autorize somente o Tuco Sync e baixe o instalador exclusivamente pelo nosso site ou repositório oficial. Se o macOS indicar que o aplicativo contém malware ou foi danificado, não ignore o alerta: interrompa a instalação e fale com o suporte.":"Approve Tuco Sync only, and download the installer exclusively from our website or official repository. If macOS says the app contains malware or is damaged, do not ignore the warning: stop the installation and contact support.",
  "Consulte as orientações oficiais da Apple":"See Apple's official guidance",
  "Assine do jeito que for melhor para você.":"Choose the plan that works best for you.",
  "Comece com {days} dias gratuitos. Depois, escolha seu plano e pague com segurança pelo site.":"Start with a {days}-day free trial. Then choose your plan and pay securely on our website.",
  "Plano":"Plan","Tipo de plano":"Plan type","Mensal":"Monthly","Anual":"Annual","Avulso":"One-time",
  "Economize {months} {monthLabel}":"Save {months} {monthLabel}","mês":"month","meses":"months",
  "Pagamento único, sem renovação.":"One-time payment, no renewal.","por mês, cobrado todo mês.":"per month, billed monthly.","por ano, cobrado uma vez por ano.":"per year, billed annually.",
  "Assinatura com cobrança mensal.":"Monthly subscription.","12 meses pelo valor de 11.":"12 months for the price of 11.",
  "pagamento único":"one-time payment","por mês":"per month","por ano":"per year",
  "Sincronização automática de áudio e vídeo":"Automatic audio and video synchronization","Multicâmera e gravadores de áudio na mesma timeline":"Multiple cameras and audio recorders on one timeline","Proxies em H.264 e Apple ProRes Proxy":"H.264 and Apple ProRes Proxy files","Arquivos originais preservados":"Original files remain untouched",
  "Assinar agora":"Subscribe now","Comprar agora":"Buy now","Testar grátis por {days} dias":"Try free for {days} days",
  "Pagamento seguro pelo site. A chave chega por e-mail.":"Secure payment on our website. Your license key will be sent by email.",
  "Dúvidas":"FAQ","Perguntas frequentes.":"Frequently asked questions.",
  "Pronto para sincronizar sua próxima produção?":"Ready to sync your next production?","Baixe agora e use {days} dias sem pagar.":"Download now and use it free for {days} days.",
  "Contato":"Contact","Termos de uso":"Terms of use","Política de privacidade":"Privacy policy","Rodapé":"Footer",
  "Confirmando seu pagamento e gerando sua chave...":"Confirming your payment and generating your license key...",
  "Isso leva só alguns segundos.":"This will only take a few seconds.","Obrigado pela sua compra!":"Thank you for your purchase!",
  "Sua chave de licença":"Your license key","Chave copiada!":"Key copied!","Copiar chave":"Copy license key","Validade":"Expiration","Também enviamos esta chave para o seu e-mail.":"We've also sent this key to your email.",
  "Caso não encontre na caixa de entrada, confira sua pasta de Spam ou Lixo Eletrônico.":"If you can't find it in your inbox, check your Spam or Junk folder.",
  "Como ativar no Mac":"How to activate on Mac","Abra o TUCO Sync no seu Mac e clique em Ativar Chave (ou Configurações).":"Open TUCO Sync on your Mac and click Activate License (or Settings).",
  "Cole a chave acima e clique em Ativar.":"Paste the key above and click Activate.",
  "Pronto! Sua licença será vinculada ao seu Mac.":"That's it! Your license will be linked to your Mac.",
  "Seu pagamento está sendo processado.":"Your payment is being processed.",
  "Assim que for confirmado, a chave de licença será enviada para o seu e-mail cadastrado. Caso não encontre, confira sua pasta de Spam ou Lixo Eletrônico.":"Once confirmed, your license key will be sent to your registered email address. If you can't find it, check your Spam or Junk folder.",
  "Tentar novamente":"Try again","Sem expiração":"No expiration",
};

type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; tr: (text: string) => string };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("pt");
  const value = useMemo(() => ({
    language,
    setLanguage,
    tr: (text: string) => language === "en" ? (translations[text] ?? text) : text,
  }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
