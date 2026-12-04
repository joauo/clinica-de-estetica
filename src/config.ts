/**
 * ARQUIVO CENTRAL DE CONFIGURAÇÃO
 * Edite aqui a marca, números, endereço, CNPJ, horários, WhatsApp e textos do site.
 */

// TROCAR PELO NÚMERO DE WHATSAPP DE EXEMPLO PELO DA CLÍNICA (DDI + DDD + número, apenas dígitos)
export const WHATSAPP_NUMBER = '5581999999999';

// TROCAR PELA IMAGEM DO HERO (1920x1080, personagens à direita, esquerda limpa)
export const HERO_IMAGE = '/hero.jpg';

// IMAGEM DA SEÇÃO SOBRE A CLÍNICA
export const ABOUT_IMAGE =
  '/assets/aistudio/Retrato_profissional_em_cl_nica_acolhedora_a73205c9.png';

// TROCAR PELO ENDEREÇO DA CLÍNICA PARA O MAPA E PARA O BOTÃO "COMO CHEGAR"
export const MAPS_QUERY = 'Recife, PE';

export const CLINIC_INFO = {
  name: '[Nome da Clínica]',
  city: '[Cidade]',
  tagline: 'Estética facial e corporal',
  professionalName: '[Nome da Profissional]',
  professionalCredential: '[Registro profissional: CRBM / CRM / CRBio / outro]',
  address: '[Endereço da clínica]',
  cnpj: 'CNPJ: [00.000.000/0000-00]',
  whatsappDisplay: '[WhatsApp]',
  whatsappDigits: WHATSAPP_NUMBER,
  instagramDisplay: '[Instagram]',
  instagramUrl: '#agendamento',
  businessHours: [
    'Segunda a sexta: 9h às 19h',
    'Sábado: 9h às 13h',
  ],
  defaultWhatsappMessage:
    'Olá! Gostaria de agendar uma avaliação na [Nome da Clínica].',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const cleanDigits = WHATSAPP_NUMBER.replace(/\D/g, '') || '5581999999999';
  const text = encodeURIComponent(
    customMessage || CLINIC_INFO.defaultWhatsappMessage
  );
  return `https://wa.me/${cleanDigits}?text=${text}`;
}

export function buildGoogleMapsEmbedUrl(query: string = MAPS_QUERY): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export function buildGoogleMapsDirectionsUrl(query: string = MAPS_QUERY): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export interface HeroMetric {
  id: string;
  display?: string;
  target?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const HERO_CONTENT = {
  kicker: 'Clínica de estética facial e corporal',
  headlineLine1: 'Cuidados faciais e corporais',
  headlineLine2Italic: 'com acompanhamento profissional.',
  subtitle:
    'Avaliação presencial para indicar apenas os procedimentos adequados ao seu objetivo.',
  primaryCta: 'Agendar avaliação',
  secondaryCta: 'Ver procedimentos',
  metrics: [
    // SUBSTITUIR PELO DADO REAL (ex.: display: '8+' ou target: 8, suffix: '+')
    {
      id: 'anos',
      display: '[00]+',
      label: 'Anos de atuação',
    },
    // SUBSTITUIR PELO DADO REAL (ex.: display: '1.800+' ou target: 1800, suffix: '+')
    {
      id: 'pacientes',
      display: '[00]+',
      label: 'Pacientes atendidas',
    },
    // SUBSTITUIR PELO DADO REAL (ex.: display: '4.200+' ou target: 4200, suffix: '+')
    {
      id: 'procedimentos',
      display: '[00]+',
      label: 'Procedimentos realizados',
    },
  ] as HeroMetric[],
};

export const SOCIAL_PROOF_CONTENT = {
  // EDITE O TEXTO DA FAIXA DE PROVA SOCIAL LOGO ABAIXO DO HERO
  text: '★ 4,9 no Google · [000]+ avaliações',
};

export const ABOUT_CONTENT = {
  heading: 'Sobre a clínica',
  description:
    'Na [Nome da Clínica], cada atendimento começa com uma escuta atenta e avaliação individualizada. [Nome da Profissional] conduz as avaliações e garante acompanhamento profissional do primeiro contato ao retorno.',
  credentialLine:
    '[Nome da Profissional] · [Registro profissional: CRBM / CRM / CRBio / outro]',
  highlights: [
    'Atendimento com hora marcada',
    'Protocolos definidos após avaliação presencial',
    'Acompanhamento após cada sessão',
  ],
  compactSteps: [
    { number: '1', label: 'Avaliação presencial' },
    { number: '2', label: 'Plano de tratamento' },
    { number: '3', label: 'Acompanhamento' },
  ],
};

export interface ProcedureItem {
  id: string;
  title: string;
  description: string;
}

// ATENÇÃO: Adapte esta lista aos procedimentos que a clínica realmente oferece.
export const FACIAL_PROCEDURES: ProcedureItem[] = [
  {
    id: 'limpeza-pele',
    title: 'Limpeza de pele',
    description: 'Remoção de impurezas e hidratação para equilíbrio da pele.',
  },
  {
    id: 'bioestimuladores',
    title: 'Bioestimuladores de colágeno',
    description: 'Aplicação para melhora gradual da firmeza facial.',
  },
  {
    id: 'peeling',
    title: 'Peeling químico',
    description: 'Renovação superficial para uniformizar textura e manchas.',
  },
  {
    id: 'microagulhamento',
    title: 'Microagulhamento',
    description: 'Estímulo mecânico indicado para cicatrizes e viço.',
  },
  {
    id: 'toxina',
    title: 'Toxina botulínica',
    description: 'Aplicação pontual para suavizar linhas de expressão.',
  },
  {
    id: 'skinbooster',
    title: 'Hidratação injetável',
    description: 'Reposição de ácido hialurônico para elasticidade da pele.',
  },
];

// ATENÇÃO: Adapte esta lista aos procedimentos que a clínica realmente oferece.
export const CORPORAL_PROCEDURES: ProcedureItem[] = [
  {
    id: 'drenagem',
    title: 'Drenagem linfática',
    description: 'Manobras suaves para redução de retenção de líquidos.',
  },
  {
    id: 'radiofrequencia',
    title: 'Radiofrequência',
    description: 'Aquecimento controlado indicado para flacidez corporal.',
  },
  {
    id: 'celulite',
    title: 'Tratamento para celulite',
    description: 'Associação de técnicas para uniformizar a superfície da pele.',
  },
  {
    id: 'criolipolise',
    title: 'Criolipólise',
    description: 'Resfriamento localizado para redução de gordura.',
  },
  {
    id: 'intradermoterapia',
    title: 'Intradermoterapia',
    description: 'Aplicação de ativos específicos conforme avaliação.',
  },
  {
    id: 'modeladora',
    title: 'Massagem modeladora',
    description: 'Técnica manual voltada para contorno e circulação local.',
  },
];

export interface BeforeAfterPair {
  id: string;
  title: string;
  caption: string;
}

export const RESULTS_CONTENT = {
  heading: 'Resultados',
  disclaimer: 'Os resultados variam de pessoa para pessoa.',
  pairs: [
    {
      id: 'res-1',
      title: 'Contorno facial',
      caption: 'Acompanhamento após protocolo de bioestimulação.',
    },
    {
      id: 'res-2',
      title: 'Qualidade da pele',
      caption: 'Sessões combinadas de peeling e hidratação.',
    },
    {
      id: 'res-3',
      title: 'Tratamento corporal',
      caption: 'Evolução após ciclo de radiofrequência e drenagem.',
    },
    {
      id: 'res-4',
      title: 'Linhas de expressão',
      caption: 'Registro de retorno após 15 dias da aplicação.',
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
    procedure: 'Limpeza de pele e peeling',
    rating: 5,
    quote:
      'Fui muito bem atendida desde a recepção. A avaliação explicou o que realmente fazia sentido para a minha pele.',
  },
  {
    id: 'dep-2',
    author: 'Camila Ferreira',
    procedure: 'Bioestimuladores de colágeno',
    rating: 5,
    quote:
      'Ambiente calmo, horário cumprido e retorno para acompanhar o resultado semanas depois.',
  },
  {
    id: 'dep-3',
    author: 'Juliana Almeida',
    procedure: 'Drenagem e radiofrequência',
    rating: 5,
    quote:
      'Gostei da transparência sobre o número de sessões e dos cuidados recomendados entre um atendimento e outro.',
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
      'É uma consulta presencial para analisar suas queixas, histórico de saúde e rotina antes de indicar qualquer procedimento.',
  },
  {
    id: 'faq-2',
    question: 'Os procedimentos exigem afastamento do trabalho?',
    answer:
      'Na maioria dos casos é possível retomar as atividades no mesmo dia, seguindo orientações simples como proteção solar.',
  },
  {
    id: 'faq-3',
    question: 'Em quanto tempo os resultados aparecem?',
    answer:
      'Procedimentos de hidratação têm efeito mais rápido. Já estímulos de colágeno e tratamentos corporais evoluem ao longo das semanas.',
  },
  {
    id: 'faq-4',
    question: 'Existem contraindicações?',
    answer:
      'Sim. Gestação, lactação, alergias ou infecções locais são verificadas durante a avaliação inicial.',
  },
  {
    id: 'faq-5',
    question: 'Como faço para agendar ou remarcar um horário?',
    answer:
      'Pelo formulário abaixo ou diretamente pelo WhatsApp da [Nome da Clínica], com confirmação rápida pela equipe.',
  },
];
