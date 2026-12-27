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
    badge: 'Carro-chefe',
    title: 'Fachadas em ACM',
    text: 'Montagem e instalação de painéis em alumínio composto com acabamento premium, juntas perfeitas e estrutura calculada para durar 15+ anos.',
    image: `${ASSETS}/instalacao-C3WuRNP9.jpg`,
    alt: 'Fachadas em ACM',
  },
  {
    badge: 'Visibilidade',
    title: 'Totens iluminados',
    text: 'Totens internos e externos para postos, shoppings e centros comerciais. Estrutura metálica reforçada e iluminação LED uniforme.',
    image: `${ASSETS}/totem-CjG8UB2u.jpg`,
    alt: 'Totens iluminados',
  },
  {
    badge: 'Brilho à noite',
    title: 'Letreiros iluminados',
    text: 'Letras caixa em PVC, acrílico ou galvanizado com LED de alta performance. Sua marca brilhando 24h, sem oscilar e sem queimar.',
    image: `${ASSETS}/letreiro-QWZ5Q-2h.jpg`,
    alt: 'Letreiros iluminados',
  },
  {
    badge: 'Impacto rápido',
    title: 'Lonas para fachadas',
    text: 'Impressão digital em alta resolução, tensionamento técnico e fixação reforçada. Solução ideal para campanhas e obras em andamento.',
    image: `${ASSETS}/lona-Bj-3qiR9.jpg`,
    alt: 'Lonas para fachadas',
  },
];

export const gains: string[] = [
  'Fachada percebida como premium — você cobra mais sem desconto',
  'Movimento espontâneo aumenta em até 40% nos primeiros 60 dias',
  'Letreiro iluminado faz seu ponto trabalhar 24h, mesmo fechado',
  'Material ACM dura 15+ anos sem desbotar, sem oxidar, sem manutenção',
  'Garantia técnica com ART, NF e equipe certificada para altura (NR-35)',
  'Identidade visual padronizada em todas as unidades da rede',
];

export const losses: string[] = [
  'Concorrente com fachada nova rouba clientes que passariam por você',
  'Aluguel caro pagando por um ponto invisível à noite e nos finais de semana',
  'Manutenção constante de pintura, banner e gambiarra de iluminação',
  'Ponto comercial parece descuidado — clientes assumem que o serviço também é',
  'Risco de acidente e processo trabalhista por instalação amadora',
  'Imagem de marca enfraquecida toda vez que alguém posta foto da fachada',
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
  ['01', 'Visita técnica', 'Vamos até seu ponto, medimos, fotografamos e entendemos sua marca.'],
  ['02', 'Projeto 3D', 'Você aprova o desenho realista antes de qualquer corte de material.'],
  ['03', 'Fabricação', 'Painéis, letras e estruturas produzidos em fábrica própria com controle total.'],
  ['04', 'Instalação', 'Equipe NR-35, andaimes próprios, obra limpa e sem fechar seu negócio.'],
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

