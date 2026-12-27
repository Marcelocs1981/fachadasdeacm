/**
 * ============================================================
 *  DADOS CENTRAIS DO SITE
 * ------------------------------------------------------------
 *  SUBSTITUA os textos/conteúdos abaixo pelo que vier do
 *  protótipo do Figma Make. Menu, rodapé e as páginas dinâmicas
 *  (src/pages/[...slug].astro) leem tudo daqui — para alterar,
 *  edite em UM lugar só.
 * ============================================================
 */

import { servicePages } from './service-pages';

export interface NavLink {
  label: string;
  href: string;
  /** Submenu opcional (dropdown) */
  children?: NavLink[];
}

export interface ContentSection {
  heading: string;
  body: string[];
}

export interface PageContent {
  /** Rota sem barras: "empresa" -> /empresa/ */
  slug: string;
  /** Título da aba do navegador (SEO) */
  title: string;
  /** Meta description (SEO) */
  description: string;
  /** Título principal (h1) da página */
  heading: string;
  /** Parágrafo de introdução (opcional) */
  intro?: string;
  sections: ContentSection[];
}

/** Dados globais da marca / contato */
export const site = {
  name: 'FA Comunicação Visual',
  // TODO: domínio real (mantenha igual ao astro.config.mjs)
  url: 'https://www.fachadasdeacm.com.br',
  description:
    'Criação de sites e SEO para empresas que querem vender todos os dias.',
  email: 'contato@fachadasdeacm.com.br',
  phone: '+55 (11) 99999-9999',
  whatsapp: '5511999999999',
  address: 'São Paulo — SP',
  social: [
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
  ],
};

/** Menu principal (carregado no Header em todas as páginas) */
export const nav: NavLink[] = [
  {
    label: 'Serviços',
    href: '/servicos/',
    children: servicePages.map((service) => ({
      label: service.title,
      href: `/servicos/${service.slug}/`,
    })),
  },
  {
    label: 'Empresa',
    href: '/empresa/',
    children: [
      { label: 'Política de Privacidade', href: '/politica-de-privacidade/' },
      { label: 'Termos de Uso', href: '/termos-de-uso/' },
      { label: 'Trabalhe Conosco', href: '/trabalhe-conosco/' },
    ],
  },
  { label: 'Blog', href: '/blog/' },
  {
    label: 'Contato',
    href: '/contato/',
    children: [
      { label: 'Enviar Email', href: 'mailto:contato@fachadasdeacm.com.br' },
    ],
  },
  { label: 'Orçamento', href: '/orcamento/' },
];

/** Blocos de links do rodapé */
export const footerLinks: { title: string; links: NavLink[] }[] = [
  {
    title: 'Navegação',
    links: [
      { label: 'Início', href: '/' },
      { label: 'Empresa', href: '/empresa/' },
      { label: 'Serviços', href: '/servicos/' },
      { label: 'Contato', href: '/contato/' },
      { label: 'Orçamento', href: '/orcamento/' },
    ],
  },
  {
    title: 'Institucional',
    links: [
      { label: 'Trabalhe Conosco', href: '/trabalhe-conosco/' },
      { label: 'Política de Privacidade', href: '/politica-de-privacidade/' },
      { label: 'Termos de Uso', href: '/termos-de-uso/' },
    ],
  },
];

/** Conteúdo das páginas geradas por src/pages/[...slug].astro */
export const pages: PageContent[] = [
  {
    slug: 'empresa',
    title: 'Empresa',
    description:
      'Conheça nossa empresa de criação de sites e SEO: quem somos, nossa missão e por que escolher nosso trabalho.',
    heading: 'Uma empresa focada em resultados digitais',
    intro:
      'Ajudamos empresas a construir presença digital sólida, com sites rápidos, bem posicionados e feitos para converter.',
    sections: [
      {
        heading: 'Nossa história',
        body: [
          'Nascemos da vontade de simplificar o universo digital para pequenas e médias empresas.',
          'Desde o início, unimos design, tecnologia e marketing para entregar projetos que realmente geram resultado.',
        ],
      },
      {
        heading: 'Nossa missão',
        body: [
          'Tornar a presença digital acessível, profissional e eficiente para todo tipo de negócio.',
        ],
      },
      {
        heading: 'Por que nos escolher',
        body: [
          'Atendimento próximo, prazos respeitados e foco em desempenho, acessibilidade e SEO desde a primeira linha de código.',
        ],
      },
    ],
  },
  {
    slug: 'servicos',
    title: 'Serviços',
    description:
      'Criação de sites, otimização para buscadores (SEO), manutenção e suporte. Conheça os serviços digitais que oferecemos.',
    heading: 'Serviços digitais sob medida',
    intro: 'Soluções completas para sua empresa aparecer e vender na internet.',
    sections: [
      {
        heading: 'Criação de sites',
        body: [
          'Sites institucionais, landing pages e lojas virtuais com design responsivo e carregamento rápido.',
        ],
      },
      {
        heading: 'SEO — otimização para buscadores',
        body: [
          'Estrutura técnica, conteúdo e performance pensados para posicionar sua empresa no Google.',
        ],
      },
      {
        heading: 'Manutenção e suporte',
        body: [
          'Atualizações, correções e acompanhamento contínuo para o seu site estar sempre no ar e seguro.',
        ],
      },
    ],
  },
  {
    slug: 'contato',
    title: 'Contato',
    description: 'Fale com a nossa equipe por e-mail, telefone ou WhatsApp.',
    heading: 'Fale com a gente',
    intro: 'Use um dos canais abaixo ou preencha o formulário para retornarmos.',
    sections: [
      {
        heading: 'Canais de atendimento',
        body: [
          `E-mail: ${site.email}`,
          `Telefone: ${site.phone}`,
          `Endereço: ${site.address}`,
        ],
      },
      {
        heading: 'Horário de atendimento',
        body: ['Segunda a sexta, das 9h às 18h.'],
      },
    ],
  },
  {
    slug: 'orcamento',
    title: 'Orçamento',
    description:
      'Solicite um orçamento de site ou SEO. Conte o que você precisa e retornamos com uma proposta personalizada.',
    heading: 'Solicite um orçamento',
    intro:
      'Conte o que você precisa e retornamos com uma proposta personalizada para o seu projeto.',
    sections: [
      {
        heading: 'Como funciona',
        body: [
          '1. Você nos conta seu objetivo.',
          '2. Analisamos o cenário e preparamos a proposta.',
          '3. Alinhamos escopo, prazo e investimento.',
        ],
      },
      {
        heading: 'O que está incluso',
        body: [
          'Planejamento, desenvolvimento, otimização para buscadores e suporte após a entrega.',
        ],
      },
    ],
  },
  {
    slug: 'politica-de-privacidade',
    title: 'Política de Privacidade',
    description:
      'Saiba como coletamos, usamos e protegemos as informações dos usuários do nosso site.',
    heading: 'Política de Privacidade',
    intro:
      'Esta política descreve como tratamos os dados pessoais coletados neste site.',
    sections: [
      {
        heading: 'Coleta de informações',
        body: [
          'Podemos coletar dados fornecidos voluntariamente por você, como nome, e-mail e telefone, por meio dos nossos canais de contato.',
        ],
      },
      {
        heading: 'Uso dos dados',
        body: [
          'As informações são utilizadas para responder solicitações, enviar propostas e melhorar a experiência no site.',
        ],
      },
      {
        heading: 'Cookies',
        body: [
          'Utilizamos cookies para garantir o funcionamento e a análise de uso do site.',
        ],
      },
      {
        heading: 'Seus direitos',
        body: [
          'Você pode solicitar a inclusão, alteração ou exclusão dos seus dados a qualquer momento pelo nosso e-mail de contato.',
        ],
      },
    ],
  },
  {
    slug: 'termos-de-uso',
    title: 'Termos de Uso',
    description:
      'Condições para uso do nosso site, propriedade intelectual e limitação de responsabilidade.',
    heading: 'Termos de Uso',
    intro: 'Ao acessar e usar este site, você concorda com os termos abaixo.',
    sections: [
      {
        heading: 'Aceitação dos termos',
        body: [
          'O uso deste site implica a concordância integral com as condições descritas nesta página.',
        ],
      },
      {
        heading: 'Uso do site',
        body: [
          'É proibido utilizar o site para fins ilícitos ou que possam comprometer o funcionamento dos serviços.',
        ],
      },
      {
        heading: 'Propriedade intelectual',
        body: [
          'Todos os textos, imagens e marcas deste site pertencem aos seus respectivos titulares.',
        ],
      },
      {
        heading: 'Limitação de responsabilidade',
        body: [
          'Não nos responsabilizamos por danos decorrentes do uso indevido das informações aqui disponibilizadas.',
        ],
      },
    ],
  },
  {
    slug: 'trabalhe-conosco',
    title: 'Trabalhe Conosco',
    description:
      'Faça parte da nossa equipe. Envie seu currículo e venha crescer com a gente.',
    heading: 'Trabalhe Conosco',
    intro:
      'Gostamos de gente curiosa, que aprende rápido e se importa com resultados. Se esse é o seu perfil, queremos te conhecer.',
    sections: [
      {
        heading: 'Como se candidatar',
        body: [
          `Envie seu currículo para ${site.email} com o assunto "Vaga — Trabalhe Conosco".`,
        ],
      },
      {
        heading: 'Vagas abertas',
        body: [
          'Desenvolvedor(a) front-end, Designer UI e Analista de SEO — remoto ou presencial.',
        ],
      },
    ],
  },
];
