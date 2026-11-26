import {
  fetchContentFromSupabase,
  saveContentToSupabase,
  uploadImageToSupabase,
} from './supabase-cms';

export type IconKey =
  | 'ShieldCheck'
  | 'Zap'
  | 'UsersRound'
  | 'HeartPulse'
  | 'Home'
  | 'Building2'
  | 'WalletCards'
  | 'Stethoscope'
  | 'UserRound'
  | 'FileCheck2'
  | 'PiggyBank';

export interface ProductDetailItem {
  title: string;
  text: string;
  icon: IconKey;
}

export interface ProductContent {
  slug: string;
  eyebrow: string;
  title: string;
  emphasis: string;
  description: string;
  image: string;
  icon: IconKey;
  color: 'red' | 'gold' | 'navy';
  navSub: string;
  bullets: string[];
  details: ProductDetailItem[];
}

export interface PartnerItem {
  id: string;
  name: string;
  subtitle: string;
  colorHex: string;
  imageUrl?: string;
}

export interface ContactPhoneItem {
  id: string;
  label: string;
  display: string;
  whatsappNumber: string; // digits only e.g. 5562999621647, or empty for phone-only
  type: 'whatsapp' | 'phone';
  prefilledMessage?: string;
}

export interface ContactEmailItem {
  id: string;
  label: string;
  email: string;
  prefilledSubject?: string;
  prefilledBody?: string;
}

export type SocialPlatform =
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'youtube'
  | 'tiktok'
  | 'website';

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  url: string;
  platform?: SocialPlatform;
}

export type AttendantContactPosition = 'left-column' | 'right-column' | 'below-full';

export interface AttendantItem {
  id: string;
  name: string;
  role: string;
  whatsappNumber: string;
  displayPhone: string;
  phoneLabel?: string;
  email?: string;
  emailLabel?: string;
  socialHandle?: string;
  socialUrl?: string;
  businessHours?: string;
  prefilledMessage?: string;
  photoUrl?: string;
  contactPagePosition?: AttendantContactPosition;
}

export type FooterLogoLocation = 'col1' | 'col2' | 'col3' | 'col4' | 'bottom';

export interface FooterExtraLogo {
  id: string;
  imageUrl: string;
  alt: string;
  sizePx: number;
  location: FooterLogoLocation;
}

export interface FooterNavLink {
  id: string;
  label: string;
  href: string;
}

export interface AboutExtraSection {
  id: string;
  imageUrl: string;
  eyebrow?: string;
  title?: string;
  text?: string;
  imagePosition?: 'left' | 'right';
}

export type FooterCardLocation = 'col1' | 'col2' | 'col3' | 'col4' | 'top-row' | 'bottom-row';
export type FooterCardSize = 'compact' | 'normal' | 'large';

export interface FooterContactCard {
  id: string;
  label: string;
  name: string;
  logoUrl?: string;
  logoSizePx?: number;
  hideNameWhenLogo?: boolean;
  role: string;
  buttonText: string;
  action: 'modal' | 'whatsapp' | 'page' | 'url';
  actionUrl?: string;
  location: FooterCardLocation;
  size: FooterCardSize;
}

export interface SiteContent {
  brand: {
    siteTitle: string;
    companyName: string;
    logoUrl: string;
    logoAlt: string;
    logoSizePx: number;
  };
  header: {
    navHome: string;
    navAbout: string;
    navProducts: string;
    navContact: string;
    ctaButton: string;
  };
  hero: {
    imageUrl: string;
    imageAlt: string;
    titleLine1: string;
    titleLine2Prefix: string;
    titleHighlight: string;
    subtitle: string;
  };
  solutions: {
    label: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    description: string;
    footnote: string;
    cardExploreDesktop: string;
    cardExploreMobile: string;
  };
  products: ProductContent[];
  productPageShared: {
    heroCta: string;
    heroBadge: string;
    howWeHelpLabel: string;
    howWeHelpTitlePrefix: string;
    howWeHelpTitleHighlight: string;
    howWeHelpDescription: string;
    ethicsLabel: string;
    ethicsTitle: string;
    ethicsPrinciples: { number: string; title: string; text: string }[];
    coverageLabel: string;
    comparisonLabel: string;
    comparisonTitle: string;
    comparisonDescription: string;
    comparisonCol1: string;
    comparisonCol2: string;
    comparisonCol3: string;
    comparisonFootnote: string;
    comparisonRows: { criterion: string; insurance: string; protection: string }[];
  };
  partnershipHome: {
    label: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    highlights: string[];
    linkText: string;
  };
  partners: {
    label: string;
    title: string;
    footnote: string;
    items: PartnerItem[];
  };
  contactBand: {
    label: string;
    titleLine1: string;
    titleLine2Prefix: string;
    titleHighlight: string;
    description: string;
    buttonText: string;
  };
  aboutPage: {
    heroLabel: string;
    heroTitlePrefix: string;
    heroTitleHighlight: string;
    heroDescription: string;
    imageUrl: string;
    essenceLabel: string;
    essenceTitle: string;
    essenceParagraph1: string;
    essenceParagraph2: string;
    pillars: { title: string; text: string }[];
    extraSections?: AboutExtraSection[];
  };
  contactInfo: {
    brokerName: string;
    brokerRole: string;
    businessHours: string;
    phones: ContactPhoneItem[];
    emails: ContactEmailItem[];
    socials: SocialLinkItem[];
    attendantsModalTitle?: string;
    attendantsModalSubtitle?: string;
    attendants?: AttendantItem[];
    modalLabel: string;
    modalTitle: string;
    modalDescription: string;
    modalWhatsappButton: string;
    modalEmailButton: string;
    pageLabel: string;
    pageTitle: string;
    pageDescription: string;
    digitalCardLabel: string;
    digitalCardTitle: string;
    digitalCardDescription: string;
    digitalCardButton: string;
  };
  footer: {
    logoUrl: string;
    logoSizePx: number;
    logoPosition: 'col1' | 'top-center' | 'col4' | 'bottom';
    extraLogos: FooterExtraLogo[];
    description: string;
    navTitle: string;
    navLinks: FooterNavLink[];
    productsTitle: string;
    contactCardLabel: string;
    contactCardName: string;
    contactCardRole: string;
    contactCardButton: string;
    contactCardAction: 'modal' | 'whatsapp' | 'page';
    contactCards?: FooterContactCard[];
    copyrightText: string;
    legalText: string;
  };
}

export const defaultSiteContent: SiteContent = {
  brand: {
    siteTitle: 'Sirlei Aguiar Corretora de Seguros',
    companyName: 'Sirlei Aguiar Corretora de Seguros',
    logoUrl: '/logo.png',
    logoAlt: 'Sirlei Aguiar Corretora de Seguros',
    logoSizePx: 88,
  },
  header: {
    navHome: 'Início',
    navAbout: 'Sobre Nós',
    navProducts: 'Seguros',
    navContact: 'Contato',
    ctaButton: 'Falar com Corretor',
  },
  hero: {
    imageUrl: '/hero-family.jpg',
    imageAlt: 'Proteção para sua família e patrimônio',
    titleLine1: 'Tranquilidade hoje.',
    titleLine2Prefix: 'Garantindo o ',
    titleHighlight: 'Amanhã.',
    subtitle:
      'Decisões complexas exigem clareza. Combinamos análise inteligente e presença humana para garantir que suas conquistas continuem seguras.',
  },
  solutions: {
    label: 'Soluções Completas',
    titlePrefix: 'Proteção com ',
    titleHighlight: 'nome,',
    titleSuffix: ' não número.',
    description:
      'Nove soluções desenhadas para cuidar do presente e preparar o próximo passo. Escolha as proteções ideais para você e sua família.',
    footnote:
      'Cada proteção é desenhada a partir da sua realidade. Os detalhes, limites e condições são apresentados com clareza na conversa com a nossa equipe.',
    cardExploreDesktop: 'Explorar proteção',
    cardExploreMobile: 'Explorar',
  },
  products: [
    {
      slug: 'auto',
      eyebrow: 'Segurança em Movimento',
      title: 'Seguro Auto',
      emphasis: 'Proteção completa.',
      description:
        'Proteção completa para seu carro e para você. Regulamentado pela SUSEP, com garantia em apólice e análise de risco justa.',
      image: '/card-auto.jpg',
      icon: 'ShieldCheck',
      color: 'red',
      navSub: 'Carro',
      bullets: [
        'Colisão, roubo, furto, incêndio e danos causados pela natureza',
        'Assistência 24h',
        'Danos a terceiros',
      ],
      details: [
        {
          title: 'Segurança SUSEP',
          text: 'Sua apólice é garantida por uma seguradora oficial e regulamentada.',
          icon: 'ShieldCheck',
        },
        {
          title: 'Assistência rápida',
          text: 'Guincho e socorro em qualquer lugar do Brasil.',
          icon: 'Zap',
        },
        {
          title: 'Cobertura a terceiros',
          text: 'Tranquilidade para resolver imprevistos no trânsito.',
          icon: 'UsersRound',
        },
      ],
    },
    {
      slug: 'moto',
      eyebrow: 'Liberdade com segurança',
      title: 'Seguro Moto',
      emphasis: 'Vá e volte.',
      description:
        'Mais segurança para você ir e voltar sempre. Coberturas essenciais para sua rotina sobre duas rodas, com apólice SUSEP.',
      image: '/card-moto.jpg',
      icon: 'ShieldCheck',
      color: 'navy',
      navSub: 'Moto',
      bullets: ['Roubo e furto', 'Colisão', 'Assistência 24h'],
      details: [
        {
          title: 'Segurança Oficial',
          text: 'Proteção real de seguradora regulamentada.',
          icon: 'ShieldCheck',
        },
        {
          title: 'Guincho sem limite',
          text: 'Socorro rápido para pane seca ou mecânica.',
          icon: 'Zap',
        },
        {
          title: 'Danos corporais',
          text: 'Amparo financeiro em caso de acidentes.',
          icon: 'HeartPulse',
        },
      ],
    },
    {
      slug: 'residencial',
      eyebrow: 'O lugar de voltar',
      title: 'Seguro Residencial',
      emphasis: 'Seu lar.',
      description:
        'Proteção para o que realmente importa: seu lar. Coberturas essenciais contra roubo, incêndio e assistência.',
      image: '/card-residencial.jpg',
      icon: 'Home',
      color: 'gold',
      navSub: 'Casa',
      bullets: ['Danos elétricos e incêndio', 'Roubo e furto', 'Assistência 24h'],
      details: [
        {
          title: 'Estrutura e bens',
          text: 'Amparo para tudo o que você construiu.',
          icon: 'Home',
        },
        {
          title: 'Serviços emergenciais',
          text: 'Eletricista, encanador e chaveiro rápidos.',
          icon: 'Zap',
        },
        {
          title: 'Tranquilidade total',
          text: 'Proteção contra intempéries climáticas.',
          icon: 'ShieldCheck',
        },
      ],
    },
    {
      slug: 'empresarial',
      eyebrow: 'Negócios que continuam',
      title: 'Seguro Empresarial',
      emphasis: 'Sua empresa.',
      description:
        'Soluções sob medida para sua empresa crescer segura. Protegemos seu patrimônio e responsabilidade civil.',
      image: '/card-empresarial.jpg',
      icon: 'Building2',
      color: 'navy',
      navSub: 'Negócio',
      bullets: ['Patrimônio e responsabilidade', 'Continuidade', 'Riscos sob medida'],
      details: [
        {
          title: 'Proteção sob medida',
          text: 'Avaliamos os riscos do seu segmento.',
          icon: 'Building2',
        },
        {
          title: 'Responsabilidade Civil',
          text: 'Cobertura contra danos a clientes ou terceiros.',
          icon: 'UsersRound',
        },
        {
          title: 'Lucros cessantes',
          text: 'Garantia de faturamento em caso de parada.',
          icon: 'WalletCards',
        },
      ],
    },
    {
      slug: 'saude',
      eyebrow: 'Mais vida pela frente',
      title: 'Plano de Saúde',
      emphasis: 'Bem-estar diário.',
      description:
        'Mais qualidade de vida para você e sua família. As melhores operadoras com atendimento excelente.',
      image: '/card-saude.jpg',
      icon: 'Stethoscope',
      color: 'gold',
      navSub: 'Saúde',
      bullets: ['Consultas e exames', 'Urgência', 'Hospitais de ponta'],
      details: [
        {
          title: 'Atendimento rápido',
          text: 'Rede credenciada ampla e qualificada.',
          icon: 'Stethoscope',
        },
        {
          title: 'Prevenção',
          text: 'Foco na sua qualidade de vida a longo prazo.',
          icon: 'HeartPulse',
        },
        {
          title: 'Planos adequados',
          text: 'Opções que cabem no seu orçamento.',
          icon: 'WalletCards',
        },
      ],
    },
    {
      slug: 'dental',
      eyebrow: 'Sorriso com confiança',
      title: 'Plano Dental',
      emphasis: 'Saúde bucal.',
      description:
        'Sorria com mais saúde e confiança! Cuidamos da saúde odontológica de toda a sua família com parceiros de ponta.',
      image: '/card-dental.jpg',
      icon: 'UserRound',
      color: 'navy',
      navSub: 'Sorriso',
      bullets: ['Limpezas e exames', 'Urgências 24h', 'Cobertura nacional'],
      details: [
        {
          title: 'Sorriso sempre em dia',
          text: 'Prevenção constante sem surpresas na conta.',
          icon: 'ShieldCheck',
        },
        {
          title: 'Ampla rede credenciada',
          text: 'Dentistas prontos perto de você.',
          icon: 'Stethoscope',
        },
        {
          title: 'Especialidades',
          text: 'Amparo completo para cada necessidade bucal.',
          icon: 'FileCheck2',
        },
      ],
    },
    {
      slug: 'consorcios',
      eyebrow: 'Planejamento que realiza',
      title: 'Consórcios',
      emphasis: 'Seus sonhos.',
      description:
        'Realize seus sonhos com planejamento e economia. A forma mais inteligente de comprar imóveis e veículos sem juros.',
      image: '/card-consorcios.jpg',
      icon: 'PiggyBank',
      color: 'gold',
      navSub: 'Planejamento',
      bullets: [
        'Imóveis, veículos e implementos agrícolas',
        'Oferecemos as melhores condições de ofertas do mercado e melhores condições de juros',
        'Planejamento',
      ],
      details: [
        {
          title: 'Poupança programada',
          text: 'Construa seu patrimônio de forma consistente.',
          icon: 'PiggyBank',
        },
        {
          title: 'Isenção de juros',
          text: 'Pague apenas uma pequena taxa de administração.',
          icon: 'WalletCards',
        },
        {
          title: 'Poder de compra',
          text: 'Use o crédito como pagamento à vista.',
          icon: 'FileCheck2',
        },
      ],
    },
    {
      slug: 'protecao',
      eyebrow: 'Segurança extra',
      title: 'Proteção Familiar',
      emphasis: 'Sempre perto.',
      description:
        'Segurança financeira para você e quem você ama. Uma camada adicional de amparo nas horas de dificuldade.',
      image: '/card-protecao.jpg',
      icon: 'UsersRound',
      color: 'red',
      navSub: 'Família',
      bullets: ['Assistência funeral', 'Renda extra', 'Amparo imediato'],
      details: [
        {
          title: 'Apoio no luto',
          text: 'Organização e cobertura das despesas do funeral.',
          icon: 'ShieldCheck',
        },
        {
          title: 'Amparo imediato',
          text: 'Auxílio direto quando a família mais precisa.',
          icon: 'WalletCards',
        },
        {
          title: 'Foco no acolhimento',
          text: 'Nós cuidamos da burocracia para você focar na família.',
          icon: 'UsersRound',
        },
      ],
    },
  ],
  productPageShared: {
    heroCta: 'Encontrar minha proteção',
    heroBadge: 'Consultoria ética',
    howWeHelpLabel: 'Como ajudamos',
    howWeHelpTitlePrefix: 'Proteção no seu ',
    howWeHelpTitleHighlight: 'ritmo.',
    howWeHelpDescription:
      'Uma solução boa começa com perguntas boas. A nossa consultoria traduz o mercado para a sua realidade.',
    ethicsLabel: 'Nosso compromisso',
    ethicsTitle: 'Profissionalismo que se percebe nos detalhes.',
    ethicsPrinciples: [
      {
        number: '01',
        title: 'Clareza antes da escolha',
        text: 'Explicamos coberturas, limites e condições para você decidir sem pressão.',
      },
      {
        number: '02',
        title: 'Adequação ao seu momento',
        text: 'A recomendação parte do que você precisa proteger, não de uma solução pronta.',
      },
      {
        number: '03',
        title: 'Presença depois da contratação',
        text: 'Nosso relacionamento continua quando você mais precisa de orientação.',
      },
    ],
    coverageLabel: 'O que entra na conversa',
    comparisonLabel: 'Escolher também é se proteger',
    comparisonTitle: 'Seguro ou proteção?',
    comparisonDescription:
      'Os nomes parecem próximos, mas as estruturas são diferentes. Conheça as principais distinções antes de decidir como proteger seu veículo.',
    comparisonCol1: 'Critério',
    comparisonCol2: 'Seguro Veicular',
    comparisonCol3: 'Proteção Veicular',
    comparisonFootnote:
      'A disponibilidade e as condições variam conforme o produto e a análise de cada caso. Conte com uma corretora para entender o que faz sentido para você.',
    comparisonRows: [
      {
        criterion: 'Regulação',
        insurance: 'Regulado e fiscalizado pela SUSEP',
        protection: 'Não possui regulação da SUSEP',
      },
      {
        criterion: 'Formação do preço',
        insurance: 'Calculado conforme seu perfil de risco',
        protection: 'Valor geralmente padronizado por grupo',
      },
      {
        criterion: 'Contrato',
        insurance: 'Apólice com coberturas e garantias definidas',
        protection: 'Contrato de adesão com regras próprias',
      },
      {
        criterion: 'Segurança jurídica',
        insurance: 'Direitos previstos na legislação de seguros',
        protection: 'Relação associativa, com regras diferentes',
      },
      {
        criterion: 'Em caso de sinistro',
        insurance: 'Indenização conforme apólice contratada',
        protection: 'Rateio entre participantes, conforme regulamento',
      },
    ],
  },
  partnershipHome: {
    label: 'Uma parceria próxima',
    titlePrefix: 'Para proteger o que ',
    titleHighlight: 'faz sentido.',
    description:
      'A Sirlei Aguiar Corretora de Seguros sabe que a vida muda e os planos também. Por isso, nosso trabalho começa ouvindo e continua acompanhando cada fase da sua vida, com transparência e ética em cada escolha.',
    highlights: [
      'Atendimento Personalizado',
      'Curadoria das Melhores Seguradoras',
      'Suporte Humanizado',
    ],
    linkText: 'Conheça a história de Sirlei Aguiar',
  },
  partners: {
    label: 'Parcerias',
    title: 'Escolhas que ampliam possibilidades.',
    footnote:
      'Trabalhamos com seguradoras reconhecidas para encontrar a proteção adequada ao seu momento.',
    items: [
      { id: 'p-1', name: 'PORTO', subtitle: 'SEGURO', colorHex: '#0074C8' },
      { id: 'p-2', name: 'Itaú', subtitle: 'Seguros', colorHex: '#EC7000' },
      { id: 'p-3', name: 'azul', subtitle: 'seguros', colorHex: '#00519E' },
      { id: 'p-4', name: 'MSIG', subtitle: 'Mitsui Sumitomo Seguros', colorHex: '#001F5B' },
      { id: 'p-5', name: 'bradesco', subtitle: 'seguros', colorHex: '#CC092F' },
      { id: 'p-6', name: 'MAPFRE', subtitle: 'SEGUROS', colorHex: '#C8102E' },
      { id: 'p-7', name: 'HDI', subtitle: 'SEGUROS', colorHex: '#006A4D' },
      { id: 'p-8', name: 'TOKIO MARINE', subtitle: 'SEGURADORA', colorHex: '#0A1931' },
      { id: 'p-9', name: 'Allianz', subtitle: '', colorHex: '#003781' },
      { id: 'p-10', name: 'SUHAI', subtitle: 'SEGURADORA', colorHex: '#005540' },
      { id: 'p-11', name: 'justos', subtitle: 'seguros', colorHex: '#1B115A' },
      { id: 'p-12', name: 'Yelum', subtitle: 'seguros', colorHex: '#1E278B' },
      { id: 'p-13', name: 'ZURICH', subtitle: '', colorHex: '#2167AE' },
    ],
  },
  contactBand: {
    label: 'Comece por uma conversa',
    titleLine1: 'O próximo passo pode',
    titleLine2Prefix: 'ser ',
    titleHighlight: 'mais simples.',
    description:
      'A tecnologia nos ajuda a visualizar o futuro, mas é a nossa proximidade que garante a proteção real para suas conquistas.',
    buttonText: 'Falar com a equipe',
  },
  aboutPage: {
    heroLabel: 'Nossa História',
    heroTitlePrefix: 'Tradição em cuidar do ',
    heroTitleHighlight: 'que importa.',
    heroDescription:
      'A Sirlei Aguiar Corretora de Seguros une experiência de mercado e atendimento humanizado para garantir que seu patrimônio e sua família estejam sempre protegidos, com transparência e segurança.',
    imageUrl: '/logo.png',
    essenceLabel: 'Essência e Propósito',
    essenceTitle: 'Muito mais que apólices. Entregamos tranquilidade.',
    essenceParagraph1:
      'Nossa trajetória é marcada pela confiança. Acreditamos que cada cliente tem uma necessidade única, por isso oferecemos uma consultoria especializada, analisando os melhores cenários e as coberturas ideais.',
    essenceParagraph2:
      'Trabalhamos com as maiores e mais sólidas seguradoras do mercado para proporcionar soluções completas, seja para sua vida pessoal, sua casa, seus veículos ou sua empresa.',
    pillars: [
      { title: 'Atendimento Consultivo', text: 'Análise criteriosa do seu perfil.' },
      { title: 'Transparência e Ética', text: 'Clareza em todas as etapas.' },
      { title: 'Suporte Humanizado', text: 'Estamos ao seu lado nos momentos difíceis.' },
    ],
    extraSections: [],
  },
  contactInfo: {
    brokerName: 'Vanessa Aguiar',
    brokerRole: 'Corretora de Seguros',
    businessHours: 'Segunda a sexta, das 8h às 18h',
    phones: [
      {
        id: 'tel-1',
        label: 'WhatsApp Principal',
        display: '(62) 9 9962-1647',
        whatsappNumber: '5562999621647',
        type: 'whatsapp',
        prefilledMessage: 'Olá! Gostaria de falar sobre seguros.',
      },
    ],
    emails: [
      {
        id: 'mail-1',
        label: 'E-mail Corretora',
        email: 'sirlei.corretora10@gmail.com',
        prefilledSubject: 'Contato via site',
        prefilledBody: 'Olá! Gostaria de receber mais informações.',
      },
      {
        id: 'mail-2',
        label: 'E-mail Seguradora',
        email: 'vanessaaguiar201512.@gmail.com',
        prefilledSubject: 'Contato via site',
        prefilledBody: 'Olá! Gostaria de receber mais informações.',
      },
    ],
    socials: [
      {
        id: 'soc-1',
        label: 'Instagram',
        handle: '@vanessa.aaguiar',
        url: 'https://instagram.com/vanessa.aaguiar',
        platform: 'instagram',
      },
    ],
    attendantsModalTitle: 'Com quem você gostaria de falar?',
    attendantsModalSubtitle: 'Escolha uma de nossas atendentes para iniciar o atendimento no WhatsApp.',
    attendants: [
      {
        id: 'att-1',
        name: 'Vanessa Aguiar',
        role: 'Corretora de Seguros',
        whatsappNumber: '5562999621647',
        displayPhone: '(62) 9 9962-1647',
        phoneLabel: 'WhatsApp Principal',
        email: 'sirlei.corretora10@gmail.com',
        emailLabel: 'E-mail Corretora',
        socialHandle: '@vanessa.aaguiar',
        socialUrl: 'https://instagram.com/vanessa.aaguiar',
        businessHours: 'Segunda a sexta, das 8h às 18h',
        prefilledMessage: 'Olá! Gostaria de fazer uma cotação.',
        photoUrl: '',
        contactPagePosition: 'left-column',
      },
    ],
    modalLabel: 'Triagem rápida',
    modalTitle: 'Como podemos ajudar?',
    modalDescription:
      'Preencha rapidamente abaixo para direcionarmos o seu atendimento da melhor forma.',
    modalWhatsappButton: 'Conversar pelo WhatsApp',
    modalEmailButton: 'Enviar um e-mail',
    pageLabel: 'Contato',
    pageTitle: 'Vamos começar por uma conversa.',
    pageDescription:
      'Conte um pouco sobre o que você quer proteger. A nossa equipe retorna pelo canal mais conveniente para você.',
    digitalCardLabel: 'Atendimento digital',
    digitalCardTitle: 'Escolha o canal que combina com você.',
    digitalCardDescription:
      'Não fazemos simulações automáticas por aqui. Preferimos entender o seu momento para então apresentar opções responsáveis.',
    digitalCardButton: 'Abrir WhatsApp',
  },
  footer: {
    logoUrl: '',
    logoSizePx: 56,
    logoPosition: 'col1',
    extraLogos: [],
    description:
      'Proteção não precisa ser complicada. Precisa ser bem escolhida, e estar ao seu lado quando importa.',
    navTitle: 'Navegue',
    navLinks: [
      { id: 'fn-1', label: 'Sobre Nós', href: '/sobre' },
      { id: 'fn-2', label: 'Contato', href: '/contato' },
    ],
    productsTitle: 'Proteção',
    contactCardLabel: 'Fale comigo',
    contactCardName: 'Vanessa Aguiar',
    contactCardRole: 'Corretora de Seguros',
    contactCardButton: 'Abrir canal de atendimento',
    contactCardAction: 'modal',
    contactCards: [
      {
        id: 'fc-1',
        label: 'Fale comigo',
        name: 'Vanessa Aguiar',
        logoUrl: '',
        logoSizePx: 56,
        hideNameWhenLogo: true,
        role: 'Corretora de Seguros',
        buttonText: 'Abrir canal de atendimento',
        action: 'modal',
        actionUrl: '',
        location: 'col4',
        size: 'normal',
      },
    ],
    copyrightText: '© 2026 Sirlei Aguiar Corretora de Seguros. Todos os direitos reservados.',
    legalText: 'Atendimento em todo o Brasil · SUSEP sob consulta',
  },
};

export function getFooterContactCards(footer: SiteContent['footer']): FooterContactCard[] {
  if (Array.isArray(footer.contactCards)) {
    return footer.contactCards;
  }
  return [
    {
      id: 'fc-1',
      label: footer.contactCardLabel || 'Fale comigo',
      name: footer.contactCardName || 'Vanessa Aguiar',
      logoUrl: '',
      logoSizePx: 56,
      hideNameWhenLogo: true,
      role: footer.contactCardRole || 'Corretora de Seguros',
      buttonText: footer.contactCardButton || 'Abrir canal de atendimento',
      action: footer.contactCardAction || 'modal',
      actionUrl: '',
      location: 'col4',
      size: 'normal',
    },
  ];
}

export function getAttendants(contactInfo: SiteContent['contactInfo']): AttendantItem[] {
  if (Array.isArray(contactInfo.attendants) && contactInfo.attendants.length > 0) {
    return contactInfo.attendants;
  }
  const primaryWpp =
    contactInfo.phones.find((p) => p.type === 'whatsapp' && p.whatsappNumber) ??
    contactInfo.phones[0];
  if (!primaryWpp?.whatsappNumber) return [];
  return [
    {
      id: 'att-fallback',
      name: contactInfo.brokerName || 'Atendimento',
      role: contactInfo.brokerRole || 'Corretora de Seguros',
      whatsappNumber: primaryWpp.whatsappNumber,
      displayPhone: primaryWpp.display || '',
      phoneLabel: primaryWpp.label || 'WhatsApp',
      email: contactInfo.emails[0]?.email || '',
      emailLabel: contactInfo.emails[0]?.label || '',
      socialHandle: contactInfo.socials[0]?.handle || '',
      socialUrl: contactInfo.socials[0]?.url || '',
      businessHours: contactInfo.businessHours || '',
      prefilledMessage: primaryWpp.prefilledMessage || '',
      photoUrl: '',
      contactPagePosition: 'left-column',
    },
  ];
}

const DB_NAME = 'atlas_seguros_cms';
const STORE_NAME = 'site_content';
const CONTENT_KEY = 'current';
const FALLBACK_LS_KEY = 'atlas_seguros_cms_fallback';

function openCmsDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function deepMerge<T>(defaults: T, saved: Partial<T> | null | undefined): T {
  if (!saved || typeof saved !== 'object') return defaults;
  if (Array.isArray(defaults)) {
    return (Array.isArray(saved) ? saved : defaults) as unknown as T;
  }
  const result = { ...defaults } as Record<string, unknown>;
  for (const key of Object.keys(defaults as Record<string, unknown>)) {
    const defVal = (defaults as Record<string, unknown>)[key];
    const savVal = (saved as Record<string, unknown>)[key];
    if (savVal === undefined) continue;
    if (
      defVal !== null &&
      typeof defVal === 'object' &&
      !Array.isArray(defVal) &&
      typeof savVal === 'object' &&
      savVal !== null &&
      !Array.isArray(savVal)
    ) {
      result[key] = deepMerge(defVal, savVal);
    } else {
      result[key] = savVal;
    }
  }
  return result as T;
}

async function writeLocalCache(content: SiteContent): Promise<void> {
  try {
    const db = await openCmsDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(content, CONTENT_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      localStorage.setItem(FALLBACK_LS_KEY, JSON.stringify(content));
    } catch {
      // Ignore storage errors
    }
  }
}

export async function loadSiteContent(): Promise<SiteContent> {
  const remoteData = await fetchContentFromSupabase();
  if (remoteData) {
    const merged = deepMerge(defaultSiteContent, remoteData);
    void writeLocalCache(merged);
    return merged;
  }

  try {
    const db = await openCmsDb();
    const data = await new Promise<Partial<SiteContent> | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(CONTENT_KEY);
      req.onsuccess = () => resolve(req.result as Partial<SiteContent> | undefined);
      req.onerror = () => reject(req.error);
    });
    if (data) {
      return deepMerge(defaultSiteContent, data);
    }
  } catch {
    // Fallback to localStorage below
  }
  try {
    const raw = localStorage.getItem(FALLBACK_LS_KEY);
    if (raw) {
      return deepMerge(defaultSiteContent, JSON.parse(raw) as Partial<SiteContent>);
    }
  } catch {
    // Ignore parse errors
  }
  return defaultSiteContent;
}

export async function saveSiteContent(content: SiteContent): Promise<boolean> {
  await writeLocalCache(content);
  return saveContentToSupabase(content);
}

export async function resetSiteContent(): Promise<SiteContent> {
  try {
    const db = await openCmsDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(CONTENT_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Ignore
  }
  try {
    localStorage.removeItem(FALLBACK_LS_KEY);
  } catch {
    // Ignore
  }
  await saveContentToSupabase(defaultSiteContent);
  return defaultSiteContent;
}

export async function uploadOrReadImage(file: File, folder = 'uploads'): Promise<string> {
  const publicUrl = await uploadImageToSupabase(file, folder);
  if (publicUrl) {
    return publicUrl;
  }
  return readImageFileAsDataUrl(file);
}

export function readImageFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Não foi possível ler a imagem selecionada.'));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error('Erro ao ler arquivo.'));
    reader.readAsDataURL(file);
  });
}
