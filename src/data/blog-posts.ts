export interface BlogCategory {
  slug: string;
  label: string;
  description: string;
  salesLinks: { label: string; href: string }[];
}

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  published: string;
  updated: string;
  readTime: number;
  sections: BlogArticleSection[];
}

export const blogCategories: BlogCategory[] = [
  {
    slug: 'acm',
    label: 'ACM',
    description:
      'Espessuras (3 mm/4 mm), pintura PVDF, limpeza, durabilidade e aplicações em fachadas, totens e letras.',
    salesLinks: [
      { label: 'Montagem de fachadas de ACM', href: '/montagem-de-fachadas-de-acm/' },
      { label: 'Totens', href: '/totens/' },
      { label: 'Letra caixa', href: '/letra-caixa/' },
    ],
  },
  {
    slug: 'lonas-e-impressao',
    label: 'Lonas e Impressão',
    description:
      'Tipos de lona (frontlight, backlight, ortofônica), gramatura, acabamentos (ilhós, solda) e durabilidade externa.',
    salesLinks: [{ label: 'Fachadas em lona', href: '/fachadas-em-lona/' }],
  },
  {
    slug: 'iluminacao-e-acabamentos',
    label: 'Iluminação e Acabamentos',
    description:
      'Módulos de LED, letra caixa iluminada (frontlight/backlight), pintura automotiva, aço galvanizado e acrílico.',
    salesLinks: [
      { label: 'Letra caixa', href: '/letra-caixa/' },
      { label: 'Totens', href: '/totens/' },
      { label: 'Montagem de fachadas de ACM', href: '/montagem-de-fachadas-de-acm/' },
    ],
  },
  {
    slug: 'projetos-e-normas',
    label: 'Projetos e Normas',
    description:
      'Lei Cidade Limpa (SP), segurança NR-35/ART, identidade visual comercial e combinações de cores.',
    salesLinks: [{ label: 'Fachadas em ACM em São Paulo', href: '/fachadas-acm/sao-paulo/' }],
  },
];

export const BLOG_IMG = {
  src: '/images/banner_blog_1920x750px.webp',
  width: 1080,
  height: 608,
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'espessura-acm-para-fachadas',
    title: 'Qual espessura de ACM usar na fachada?',
    excerpt:
      'Entenda o que considerar ao escolher entre chapas de ACM de 3 mm e 4 mm para um projeto de comunicação visual.',
    category: 'acm',
    published: '2026-12-28',
    updated: '2026-12-28',
    readTime: 2,
    sections: [
      {
        heading: '3 mm ou 4 mm?',
        paragraphs: [
          'A espessura total do painel é apenas um dos critérios do projeto. O tipo de núcleo, a espessura das lâminas de alumínio, o acabamento e a forma de fixação também influenciam o resultado.',
          'A escolha deve considerar as dimensões das peças, a estrutura de suporte e as condições do local. Peça a especificação do material e a orientação de um profissional antes de definir a solução.',
        ],
      },
    ],
  },
  {
    slug: 'como-escolher-lona-para-fachada',
    title: 'Como escolher lona para uma fachada?',
    excerpt:
      'Frontlight, backlight e lona ortofônica atendem a usos diferentes. Veja o que avaliar antes de imprimir.',
    category: 'lonas-e-impressao',
    published: '2026-12-28',
    updated: '2026-12-28',
    readTime: 2,
    sections: [
      {
        heading: 'Tipo de lona e acabamento',
        paragraphs: [
          'A lona frontlight recebe iluminação pela frente; a backlight é desenvolvida para ser iluminada por trás. Já a lona ortofônica tem perfurações que permitem passagem de ar e pode ser útil em aplicações específicas.',
          'Confira a gramatura indicada para o uso, a qualidade da impressão e o acabamento de fixação, como ilhós ou solda. A estrutura, a exposição ao tempo e a instalação também afetam a durabilidade.',
        ],
      },
    ],
  },
  {
    slug: 'iluminacao-para-letra-caixa',
    title: 'Como escolher a iluminação para letra caixa?',
    excerpt:
      'Conheça as diferenças entre iluminação frontal e retroiluminação e planeje um letreiro adequado ao ponto.',
    category: 'iluminacao-e-acabamentos',
    published: '2026-12-28',
    updated: '2026-12-28',
    readTime: 2,
    sections: [
      {
        heading: 'Iluminação frontal ou backlight?',
        paragraphs: [
          'Na iluminação frontal, a luz aparece na face da letra. No backlight, ela é projetada para trás, criando um contorno luminoso na superfície. A escolha depende do efeito desejado, do material e da posição do letreiro.',
          'Módulos de LED devem ser especificados para a aplicação e instalados de forma a distribuir a luz sem pontos excessivamente brilhantes. Preveja também acesso para manutenção e proteção adequada às condições externas.',
        ],
      },
    ],
  },
  {
    slug: 'cuidados-antes-de-instalar-fachada',
    title: 'O que verificar antes de instalar uma fachada comercial?',
    excerpt:
      'Confira pontos básicos sobre regras locais, projeto e segurança antes de iniciar a instalação de uma fachada.',
    category: 'projetos-e-normas',
    published: '2026-12-28',
    updated: '2026-12-28',
    readTime: 2,
    sections: [
      {
        heading: 'Planejamento, regras e segurança',
        paragraphs: [
          'Antes de produzir, confira as dimensões do local, as condições de fixação e as regras aplicáveis ao imóvel e à cidade. Em São Paulo, por exemplo, a Lei Cidade Limpa estabelece critérios para anúncios e comunicação visual.',
          'O plano de instalação deve considerar os riscos do trabalho em altura e as exigências de segurança pertinentes, incluindo NR-35 quando aplicável. A necessidade de ART deve ser avaliada pelo responsável técnico conforme o escopo do serviço.',
        ],
      },
    ],
  },
];

export const getCategoryLabel = (slug: string): string =>
  blogCategories.find((category) => category.slug === slug)?.label ?? slug;

export const postsByCategory = (slug: string): BlogPost[] =>
  blogPosts.filter((post) => post.category === slug);
