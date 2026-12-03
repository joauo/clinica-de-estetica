/**
 * ARQUIVO CENTRAL DE CONFIGURAÇÃO — SUA CLÍNICA
 * Edite aqui todos os textos, nomes, endereço, Instagram, WhatsApp e listas do site.
 */

export const CLINIC_INFO = {
  name: 'Sua Clínica',
  tagline: 'Estética Avançada & Bem-Estar',
  professionalName: '[Nome da Profissional]',
  city: '[Cidade]',
  address: '[Endereço]',
  whatsappDisplay: '[WhatsApp]',
  // Substitua pelos dígitos reais com DDI + DDD + número (ex.: '5511999999999')
  whatsappDigits: '5500000000000',
  instagramDisplay: '[Instagram]',
  // Opcional: substitua pela URL do Instagram quando publicar (ex.: 'https://instagram.com/suaclinica')
  instagramUrl: '#agendamento',
  businessHours: [
    'Segunda a Sexta: 09h às 19h',
    'Sábado: 09h às 13h',
  ],
  defaultWhatsappMessage:
    'Olá! Gostaria de agendar uma avaliação na Sua Clínica.',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const cleanDigits = CLINIC_INFO.whatsappDigits.replace(/\D/g, '') || '5500000000000';
  const text = encodeURIComponent(
    customMessage || CLINIC_INFO.defaultWhatsappMessage
  );
  return `https://wa.me/${cleanDigits}?text=${text}`;
}

export interface TrustIndicator {
  id: string;
  value: string;
  label: string;
  icon: 'award' | 'users' | 'sparkles';
}

export const HERO_CONTENT = {
  kicker: 'Estética Avançada & Cuidado Personalizado',
  headlineLine1: 'Realce sua beleza',
  headlineLine2Italic: 'com naturalidade.',
  subtitle:
    'Protocolos faciais e corporais pensados para a sua individualidade em [Cidade], unindo ciência, acolhimento e resultados harmônicos.',
  primaryCta: 'Agendar avaliação',
  secondaryCta: 'Ver procedimentos',
  overlayQuote: 'Cuidado com Propósito. Resultados Naturais.',
  trustIndicators: [
    {
      id: 'exp',
      value: '10+',
      label: 'Anos de Experiência',
      icon: 'award',
    },
    {
      id: 'patients',
      value: '2.500+',
      label: 'Pacientes Atendidas',
      icon: 'users',
    },
    {
      id: 'protocols',
      value: '100%',
      label: 'Protocolos Personalizados',
      icon: 'sparkles',
    },
  ] as TrustIndicator[],
};

export const ABOUT_CONTENT = {
  kicker: 'Sobre',
  heading: 'Olá, eu sou [Nome da Profissional] — sua parceira em autocuidado.',
  bio: 'Com atuação dedicada à estética avançada em [Cidade], [Nome da Profissional] combina rigor técnico, olhar estético refinado e atendimento acolhedor para planejar protocolos seguros que valorizam a sua beleza natural.',
  mission:
    'Nossa missão é simples: cuidar de cada detalhe para você se sentir confiante na própria pele.',
  differentials: [
    {
      id: 'eval',
      label: 'Avaliação individualizada e plano sob medida',
      icon: 'clipboard' as const,
    },
    {
      id: 'tech',
      label: 'Tecnologias seguras e ativos de alta performance',
      icon: 'shield' as const,
    },
    {
      id: 'care',
      label: 'Acompanhamento próximo do início ao pós-procedimento',
      icon: 'heart' as const,
    },
  ],
};

export interface ProcedureItem {
  id: string;
  title: string;
  description: string;
  category: 'Facial' | 'Corporal';
}

export const FACIAL_PROCEDURES: ProcedureItem[] = [
  {
    id: 'limpeza-pele',
    title: 'Limpeza de Pele Profunda',
    description:
      'Higienização completa, extração delicada e hidratação calmante para devolver viço, maciez e equilíbrio à pele.',
    category: 'Facial',
  },
  {
    id: 'bioestimuladores',
    title: 'Bioestimuladores de Colágeno',
    description:
      'Estímulo gradual de firmeza e sustentação facial com efeito natural, progressivo e duradouro.',
    category: 'Facial',
  },
  {
    id: 'peeling-quimico',
    title: 'Peeling & Renovação Celular',
    description:
      'Uniformização do tom e da textura cutânea, suavizando manchas, linhas finas e poros aparentes.',
    category: 'Facial',
  },
  {
    id: 'microagulhamento',
    title: 'Microagulhamento Regenerativo',
    description:
      'Indução controlada de colágeno associada a ativos específicos para luminosidade, cicatrizes e firmeza.',
    category: 'Facial',
  },
  {
    id: 'toxina-preventiva',
    title: 'Toxina Botulínica',
    description:
      'Suavização estratégica das linhas de expressão preservando a naturalidade e a leveza dos movimentos.',
    category: 'Facial',
  },
  {
    id: 'skinbooster',
    title: 'Skinbooster Hidratante',
    description:
      'Hidratação profunda com ácido hialurônico para devolver elasticidade, viço imediato e textura sedosa.',
    category: 'Facial',
  },
];

export const CORPORAL_PROCEDURES: ProcedureItem[] = [
  {
    id: 'drenagem-linfatica',
    title: 'Drenagem Linfática Clínica',
    description:
      'Manobras suaves e precisas que auxiliam na redução de retenção de líquidos, inchaços e sensação de peso.',
    category: 'Corporal',
  },
  {
    id: 'radiofrequencia',
    title: 'Radiofrequência Corporal',
    description:
      'Aquecimento térmico controlado que estimula novas fibras de colágeno para melhora visível da flacidez.',
    category: 'Corporal',
  },
  {
    id: 'protocolo-celulite',
    title: 'Protocolo para Celulite & Contorno',
    description:
      'Associação personalizada de técnicas para uniformizar a textura da pele e valorizar o contorno corporal.',
    category: 'Corporal',
  },
  {
    id: 'criolipolise',
    title: 'Criolipólise Estratégica',
    description:
      'Tratamento não invasivo focado em áreas de gordura localizada com acompanhamento clínico completo.',
    category: 'Corporal',
  },
  {
    id: 'intradermoterapia',
    title: 'Intradermoterapia Corporal',
    description:
      'Aplicação direcionada de ativos firmadores ou redutores definida exclusivamente após avaliação individual.',
    category: 'Corporal',
  },
  {
    id: 'massagem-modeladora',
    title: 'Massagem Modeladora Terapêutica',
    description:
      'Técnica rítmica que ativa a circulação local e auxilia na definição de medidas com conforto.',
    category: 'Corporal',
  },
];

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  icon: 'search' | 'clipboard' | 'sparkles' | 'heartHandshake';
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Avaliação',
    description: 'Escutamos seus objetivos, rotina e histórico em uma conversa acolhedora.',
    icon: 'search',
  },
  {
    number: '02',
    title: 'Plano personalizado',
    description: 'Desenhamos um protocolo exclusivo com etapas e cuidados transparentes.',
    icon: 'clipboard',
  },
  {
    number: '03',
    title: 'Procedimento',
    description: 'Realizamos cada sessão com precisão técnica, conforto e biossegurança.',
    icon: 'sparkles',
  },
  {
    number: '04',
    title: 'Acompanhamento',
    description: 'Monitoramos sua evolução e orientamos a rotina de manutenção em casa.',
    icon: 'heartHandshake',
  },
];

export interface BeforeAfterPair {
  id: string;
  title: string;
  caption: string;
}

export const BEFORE_AFTER_CONTENT = {
  kicker: 'Antes e Depois',
  heading: 'Evolução Real. Beleza Preservada.',
  subtitle:
    'Confira exemplos de protocolos realizados na Sua Clínica sempre respeitando a anatomia e o tempo de cada paciente.',
  disclaimer:
    '* Os resultados variam de pessoa para pessoa, de acordo com características individuais, resposta biológica e adesão às orientações pós-procedimento.',
  pairs: [
    {
      id: 'ba-1',
      title: 'Harmonização & Contorno Facial',
      caption: 'Protocolo combinado para equilíbrio suave e naturalidade dos traços.',
    },
    {
      id: 'ba-2',
      title: 'Bioestimulador de Colágeno',
      caption: 'Melhora progressiva da firmeza e sustentação ao longo de 90 dias.',
    },
    {
      id: 'ba-3',
      title: 'Renovação & Viço Cutâneo',
      caption: 'Associação de peeling clínico e hidratação profunda para textura uniforme.',
    },
    {
      id: 'ba-4',
      title: 'Protocolo de Contorno Corporal',
      caption: 'Plano personalizado focado em firmeza, textura da pele e definição.',
    },
  ] as BeforeAfterPair[],
};

export interface TestimonialItem {
  id: string;
  author: string;
  procedure: string;
  rating: number;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-1',
    author: 'Mariana Costa',
    procedure: 'Paciente de Procedimentos Faciais',
    rating: 5,
    quote:
      'Desde a avaliação inicial me senti ouvida e segura. O resultado ficou super leve e natural, exatamente como eu desejava.',
  },
  {
    id: 'dep-2',
    author: 'Camila Ferreira',
    procedure: 'Paciente de Bioestimuladores',
    rating: 5,
    quote:
      'Atendimento impecável da recepção ao pós-procedimento. A equipe explica cada etapa com muita clareza e carinho.',
  },
  {
    id: 'dep-3',
    author: 'Juliana Almeida',
    procedure: 'Paciente de Protocolo Corporal',
    rating: 5,
    quote:
      'Ambiente acolhedor, pontualidade e um plano pensado realmente para a minha rotina. Já recomendei para várias amigas.',
  },
  {
    id: 'dep-4',
    author: 'Beatriz Souza',
    procedure: 'Paciente de Skincare Clínico',
    rating: 5,
    quote:
      'Minha pele mudou completamente depois que iniciei o acompanhamento. Sinto muito mais viço e confiança no dia a dia.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Como funciona a primeira avaliação?',
    answer:
      'Na avaliação presencial, analisamos suas queixas, tipo de pele ou região corporal, histórico de saúde e rotina diária para indicar apenas os procedimentos que realmente fazem sentido para o seu objetivo.',
  },
  {
    id: 'faq-2',
    question: 'Os procedimentos causam dor ou exigem afastamento?',
    answer:
      'A maioria dos protocolos é minimamente invasiva e bem tolerada, utilizando recursos de conforto como anestésicos tópicos quando indicado. Em grande parte dos casos, você pode retomar suas atividades no mesmo dia.',
  },
  {
    id: 'faq-3',
    question: 'Em quanto tempo consigo perceber os resultados?',
    answer:
      'Tratamentos como limpeza de pele e hidratação oferecem viço imediato. Já protocolos de colágeno, renovação e contorno corporal evoluem de forma gradual nas semanas seguintes, conforme a resposta do organismo.',
  },
  {
    id: 'faq-4',
    question: 'Qualquer pessoa pode realizar os procedimentos?',
    answer:
      'Cada tratamento possui indicações e contraindicações específicas, como gestação, lactação ou sensibilidades cutâneas. Por isso, a avaliação prévia com [Nome da Profissional] é indispensável.',
  },
  {
    id: 'faq-5',
    question: 'Posso combinar procedimentos faciais e corporais no mesmo plano?',
    answer:
      'Sim. Durante o planejamento personalizado, organizamos um cronograma equilibrado para associar cuidados faciais e corporais com segurança e otimização do seu tempo.',
  },
  {
    id: 'faq-6',
    question: 'Como faço para agendar e quais são as formas de pagamento?',
    answer:
      'Você pode agendar diretamente pelo botão de WhatsApp ou preenchendo o formulário ao final desta página. Aceitamos cartão de crédito com parcelamento, PIX e pagamento presencial na Sua Clínica.',
  },
];
