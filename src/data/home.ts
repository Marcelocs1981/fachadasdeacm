/**
 * ============================================================
 *  DADOS DA PÁGINA INICIAL (landing de fachadas em ACM)
 *  ------------------------------------------------------------
 *  Centralizados aqui para manter o index.astro enxuto.
 *  Altere os textos em UM lugar só.
 * ============================================================
 */

export interface Problem {
  title: string;
  text: string;
}

export interface Service {
  slug: string;
  badge: string;
  title: string;
  text: string;
  image: string;
  alt: string;
}

export interface Advantage {
  icon: 'target' | 'bolt' | 'layers' | 'clock';
  title: string;
  text: string;
}

export interface Testimonial {
  quote: string;
  initial: string;
  name: string;
  role: string;
}

/**
 * Base das imagens (preview Lovable). Substitua por assets finais
 * hospedados em /public/images quando disponíveis.
 */
const ASSETS =
  'https://id-preview--ab05a1d0-4429-4ee0-90d8-b223e505f49b.lovable.app/assets';

export const problems: Problem[] = [
  {
    title: 'Ninguém vê seu negócio',
    text: 'Pessoas passam na frente todos os dias e não percebem que sua loja existe. Letreiro apagado, fachada desbotada, identidade visual de 1998.',
  },
  {
    title: 'Concorrente leva o cliente',
    text: 'A loja ao lado tem fachada nova, iluminação profissional e parece premium. O cliente entra lá e nem cogita o seu espaço.',
  },
  {
    title: 'Você paga aluguel caro por nada',
    text: 'Ponto comercial bom não é só localização — é visibilidade. Sem fachada profissional, você paga por um ponto que não converte.',
  },
  {
    title: 'Reformas baratas custam o dobro',
    text: "Pintura desbota em 6 meses. Banner rasga no primeiro vento. Letreiro do 'amigo' queima e ninguém dá assistência. Você refaz tudo, de novo.",
  },
];

export const services: Service[] = [
  {
    slug: 'montagem-de-fachadas-em-acm',
    badge: 'Carro-chefe',
    title: 'Fachadas em ACM',
    text: 'Montagem e instalação de painéis em alumínio composto com acabamento premium, juntas perfeitas e estrutura calculada para durar 15+ anos.',
    image: '/images/servicos/fachada-em-acm-com-letra-caixa-dia.-1200x630.webp',
    alt: 'Fachada comercial revestida em ACM preto fosco com letras-caixa em acrílico durante o dia',
  },
  {
    slug: 'totens-iluminados',
    badge: 'Visibilidade',
    title: 'Totens iluminados',
    text: 'Totens internos e externos para postos, shoppings e centros comerciais. Estrutura metálica reforçada e iluminação LED uniforme.',
    image: `${ASSETS}/totem-CjG8UB2u.jpg`,
    alt: 'Totens iluminados',
  },
  {
    slug: 'letreiros-iluminados',
    badge: 'Brilho à noite',
    title: 'Letreiros iluminados',
    text: 'Letras caixa em PVC, acrílico ou galvanizado com LED de alta performance. Sua marca brilhando 24h, sem oscilar e sem queimar.',
    image: `${ASSETS}/letreiro-QWZ5Q-2h.jpg`,
    alt: 'Letreiros iluminados',
  },
  {
    slug: 'lonas-para-fachadas',
    badge: 'Impacto rápido',
    title: 'Lonas para fachadas',
    text: 'Impressão digital em alta resolução, tensionamento técnico e fixação reforçada. Solução ideal para campanhas e obras em andamento.',
    image: `${ASSETS}/lona-Bj-3qiR9.jpg`,
    alt: 'Lonas para fachadas',
  },
];

export const todayPoints: string[] = [
  'Um visual que já não mostra a qualidade do seu serviço',
  'Um ponto que passa despercebido na rua',
  'Pouca visibilidade depois que escurece',
  'Repinturas, trocas de lona e pequenos reparos frequentes',
  'Dúvidas sobre a segurança da instalação',
  'Um visual diferente em cada ponto',
];

export const afterPoints: string[] = [
  'Aparência premium, que valoriza o seu preço',
  'Mais destaque para atrair quem passa pela sua porta',
  'Letreiro iluminado que divulga seu ponto mesmo com a loja fechada',
  'Acabamento em ACM, durável e de fácil limpeza',
  'Instalação com ART, nota fiscal e equipe treinada em NR-35',
  'Identidade padronizada, em uma loja ou em toda a rede',
];

export const advantages: Advantage[] = [
  {
    icon: 'target',
    title: 'Preço Justo',
    text: 'Temos o melhor preço de fachadas em ACM, lonas impressas, totens e letreiros luminosos, sem perder a qualidade dos serviços.',
  },
  {
    icon: 'bolt',
    title: 'Rapidez',
    text: 'Serviços de instalação de fachadas em ACM, lonas impressas, totens e letreiros luminosos com rapidez.',
  },
  {
    icon: 'layers',
    title: 'Organização',
    text: 'Serviços de fachadas em ACM, lonas impressas, totens e letreiros luminosos com limpeza e organização.',
  },
  {
    icon: 'clock',
    title: 'Pontualidade',
    text: 'Pontualidade nos serviços de fachadas em ACM, lonas impressas, totens e letreiros luminosos.',
  },
];

export const steps: [string, string, string][] = [
  ['01', 'Visita e medição', 'Avaliamos o local, o acesso e o que sua marca precisa comunicar.'],
  ['02', 'Projeto e orçamento', 'Você vê a simulação da fachada antes de aprovar.'],
  ['03', 'Fabricação', 'Cortamos, dobramos, imprimimos e montamos as peças.'],
  ['04', 'Instalação', 'Nossa equipe instala e entrega o local limpo.'],
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Trocamos a fachada antiga por ACM preto com letreiro iluminado. No primeiro mês, o movimento aumentou 42%. Cliente novo entrava dizendo: 'achei que tinha aberto agora'. Melhor investimento que fiz no negócio.",
    initial: 'R',
    name: 'Ricardo Almeida',
    role: 'Proprietário — Auto Center Almeida',
  },
  {
    quote:
      'Eu tinha medo de obra demorada e bagunça. Eles entregaram em 6 dias úteis, limpíssimo, e a clínica nem precisou fechar. Hoje minha fachada parece de São Paulo capital — e eu estou no interior.',
    initial: 'J',
    name: 'Juliana Rocha',
    role: 'Sócia — Clínica Vitta Estética',
  },
  {
    quote:
      'Padronizamos os 8 postos com totens e ACM. Equipe técnica de verdade, ART, NR-35, tudo dentro da lei. Nunca tive dor de cabeça com prazo. Já contratei pra mais 3 unidades este ano.',
    initial: 'M',
    name: 'Marcos Tavares',
    role: 'Gerente — Rede Posto Brasil (8 unidades)',
  },
  {
    quote:
      "Pedi 3 orçamentos. Os outros eram 'mais barato' mas sem garantia, sem nota, sem nada. Aqui me explicaram cada material, vi a fábrica, assinei contrato. A diferença está em cada detalhe da instalação.",
    initial: 'P',
    name: 'Patrícia Lemos',
    role: 'Dona — Padaria Pão de Ouro',
  },
];

export const stats: [string, string][] = [
  ['500+', 'fachadas entregues'],
  ['15', 'anos de mercado'],
  ['4.9★', 'no Google'],
];

