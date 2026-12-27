export interface BlogCategory {
  slug: string;
  label: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  /** slug da categoria (ver blogCategories) */
  category: string;  published: string; // ISO
  updated: string; // ISO
  readTime: number; // minutos
  /** Capa opcional do artigo (URL em /public). Sem ela, usa BLOG_IMG. */
  image?: string;
  /** Versão mobile (ex.: 640px) da capa do card. Opcional. */
  imageMobile?: string;
  /** URL do artigo quando diferente de /blog/<slug>/ (ex.: artigo na raiz). */
  href?: string;
}

/** Categorias — cada uma vira uma URL real: /blog/<slug>/ */
export const blogCategories: BlogCategory[] = [
  { slug: 'sites', label: 'Sites' },
  { slug: 'landing-pages', label: 'Landing Pages' },
  { slug: 'marketing', label: 'Marketing' },
  { slug: 'seo', label: 'SEO' },
  { slug: 'geo', label: 'GEO' },
  { slug: 'aeo', label: 'AEO' },
  { slug: 'comunicacao', label: 'Comunicação' },
  { slug: 'vendas', label: 'Vendas' },
];

/** Imagem padrão dos cards (dimensões explícitas p/ evitar CLS) */
export const BLOG_IMG = {
  src: '/images/crescimento-negocios-com-google.webp',
  width: 1080,
  height: 608,
};

/** Artigos. Troque por conteúdo real; href = /blog/<slug>/ */
export const blogPosts: BlogPost[] = [
  { slug: 'como-criar-site-empresa-prestacao-servicos', title: 'Como Criar Site Para Empresa de Prestação de Serviços', excerpt: 'Guia completo para planejar, criar e otimizar um site profissional para empresas prestadoras de serviços.', category: 'sites', published: '2026-12-09', updated: '2026-12-09', readTime: 18, image: '/images/blog/como-criar-site-empresa-prestacao-servicos-1200x630.webp', imageMobile: '/images/blog/como-criar-site-empresa-prestacao-servicos-640x336px.webp' },
  { slug: 'como-aparecer-respostas-ia-google', href: '/como-aparecer-respostas-ia-google/', title: 'Como aparecer nas respostas da IA do Google', excerpt: 'Entenda como a IA do Google (AI Overviews e Modo IA) escolhe os sites que cita e o que fazer para aumentar suas chances de aparecer nas respostas.', category: 'geo', published: '2026-12-16', updated: '2026-12-16', readTime: 8, image: '/images/blog/como-aparecer-respostas-ia-google-1200x630.webp', imageMobile: '/images/blog/como-aparecer-respostas-ia-google-640x336.webp' },
  { slug: 'como-colocar-meu-site-primeira-pagina-google', href: '/como-colocar-meu-site-primeira-pagina-google/', title: 'Como Colocar Meu Site na Primeira Página do Google Passo a Passo', excerpt: 'Guia direto com 7 passos para colocar seu site na primeira página do Google e ser encontrado por quem procura seus produtos ou serviços.', category: 'seo', published: '2026-12-17', updated: '2026-12-17', readTime: 12, image: '/images/blog/como-colocar-meu-site-primeira-pagina-google-1200x630.webp', imageMobile: '/images/blog/como-colocar-meu-site-primeira-pagina-google-640x336.webp' },
  { slug: 'o-que-e-seo', title: 'O que é SEO? Como surgiu, como funciona e por que seu site precisa estar otimizado', excerpt: 'Guia completo sobre SEO: história, como os buscadores funcionam, pilares, palavras-chave, E-E-A-T, métricas e ferramentas.', category: 'seo', published: '2026-12-18', updated: '2026-12-18', readTime: 25, image: '/images/blog/o-que-e-seo-1200x630.webp', imageMobile: '/images/blog/o-que-e-seo-640x336.webp' },
  { slug: 'como-criar-site-que-vende', title: 'Como criar um site que vende todos os dias', excerpt: 'Clareza, velocidade, prova social e chamadas para ação bem posicionadas.', category: 'sites', published: '2026-06-01', updated: '2026-12-05', readTime: 8 },
  { slug: 'seo-tecnico-guia', title: 'SEO técnico: guia prático para iniciantes', excerpt: 'Rastreamento, indexação, dados estruturados e Core Web Vitals.', category: 'seo', published: '2026-05-15', updated: '2026-11-28', readTime: 10 },
  { slug: 'copywriting-persuasivo', title: 'Copywriting persuasivo: escreva para converter', excerpt: 'Escrita que desperta desejo, quebra objeções e leva à ação.', category: 'comunicacao', published: '2026-04-29', updated: '2026-11-20', readTime: 6 },
  { slug: 'marketing-digital-2026', title: 'Estratégias de marketing digital para 2026', excerpt: 'Tendências e canais que mais geram resultado para PMEs.', category: 'marketing', published: '2026-05-20', updated: '2026-12-02', readTime: 7 },
  { slug: 'vendas-online', title: 'Técnicas de vendas online que funcionam', excerpt: 'Funil, follow-up e gatilhos para aumentar a taxa de fechamento.', category: 'vendas', published: '2026-04-22', updated: '2026-10-30', readTime: 5 },
  { slug: 'o-que-e-geo', title: 'O que é GEO e por que sua empresa precisa aparecer nas respostas da IA', excerpt: 'Estruture conteúdo para ser citado em respostas de IA.', category: 'geo', published: '2026-05-10', updated: '2026-11-15', readTime: 9 },
  { slug: 'aeo-respostas-diretas', title: 'AEO: otimize seu conteúdo para respostas diretas', excerpt: 'Responda às perguntas do público de forma objetiva.', category: 'aeo', published: '2026-05-05', updated: '2026-11-10', readTime: 6 },
  { slug: 'landing-page-conversao', title: 'Landing pages de alta conversão: o que não pode faltar', excerpt: 'Estrutura, copy e design focados em um único objetivo.', category: 'landing-pages', published: '2026-05-28', updated: '2026-12-01', readTime: 7 },
  { slug: 'palavras-chave-local', title: 'Como escolher palavras-chave para negócio local', excerpt: 'SEO local: apareça nas buscas de quem está perto de você.', category: 'seo', published: '2026-04-08', updated: '2026-10-25', readTime: 5 },
  { slug: 'checklist-antes-de-publicar', title: 'Checklist antes de publicar seu site', excerpt: 'O que revisar de performance, SEO e conteúdo antes de ir ao ar.', category: 'sites', published: '2026-03-30', updated: '2026-10-18', readTime: 4 },
  { slug: 'funil-de-conteudo', title: 'Funil de conteúdo: atrair, educar e converter', excerpt: 'Conteúdos por etapa do funil para gerar mais oportunidades.', category: 'marketing', published: '2026-03-18', updated: '2026-10-10', readTime: 6 },
  { slug: 'whatsapp-vendas', title: 'WhatsApp como canal de vendas: boas práticas', excerpt: 'Atendimento rápido e follow-up para fechar mais negócios.', category: 'vendas', published: '2026-03-10', updated: '2026-10-05', readTime: 5 },
];

export const getCategoryLabel = (slug: string): string =>
  blogCategories.find((c) => c.slug === slug)?.label ?? slug;

export const postsByCategory = (slug: string): BlogPost[] =>
  blogPosts.filter((p) => p.category === slug);
