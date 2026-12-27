/**
 * ============================================================
 *  DADOS DO BLOG
 * ------------------------------------------------------------
 *  Os temas (categorias) NÃO viram diretórios na URL — o filtro
 *  é feito no cliente (menu de navegação) na página /blog/.
 *  Para adicionar/editar artigos, altere apenas este arquivo.
 * ============================================================
 */

export interface BlogCategory {
  /** Identificador usado no filtro (sem acento/espaço) */
  slug: string;
  /** Texto exibido no menu e no card */
  label: string;
}

export interface BlogPost {
  /** Identificador único do artigo */
  id: string;
  title: string;
  excerpt: string;
  /** slug da categoria (ver blogCategories) */
  category: string;
  /** Data de publicação (ISO) */
  date: string;
  /** URL da imagem de capa do artigo */
  coverImage?: string;
}

export const blogCategories: BlogCategory[] = [
  { slug: 'criacao-de-sites', label: 'Criação de Sites' },
  { slug: 'landing-pages', label: 'Landing Pages' },
  { slug: 'marketing-digital', label: 'Marketing Digital' },
  { slug: 'seo', label: 'SEO' },
  { slug: 'geo', label: 'GEO' },
  { slug: 'aeo', label: 'AEO' },
  { slug: 'copywriting', label: 'Copywriting' },
  { slug: 'vendas', label: 'Vendas' },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'como-criar-site-empresa-prestacao-servicos',
    title: 'Como Criar Site Para Empresa de Prestação de Serviços',
    excerpt:
      'Planejamento, estrutura, copywriting, UX, SEO, GEO e AEO para transformar seu site em uma ferramenta de geração de clientes.',
    category: 'criacao-de-sites',
    date: '2026-12-09',    coverImage: '/images/blog/como-criar-site-empresa-prestacao-servicos-1200x630.webp',
  },
  {
    id: 'como-criar-um-site-que-vende',
    title: 'Como criar um site que vende todos os dias',
    excerpt:
      'Os elementos essenciais de um site de alta conversão: clareza, velocidade, prova social e chamadas para ação bem posicionadas.',
    category: 'criacao-de-sites',
    date: '2026-06-01',  },
  {
    id: 'landing-pages-de-alta-conversao',
    title: 'Landing pages de alta conversão: o que não pode faltar',
    excerpt:
      'Estrutura, copy e design que transformam visitantes em leads. Aprenda a montar uma página focada em um único objetivo.',
    category: 'landing-pages',
    date: '2026-05-28',  },
  {
    id: 'estrategias-de-marketing-digital-2026',
    title: 'Estratégias de marketing digital para 2026',
    excerpt:
      'Tendências e canais que mais geram resultado para pequenas e médias empresas no próximo ano.',
    category: 'marketing-digital',
    date: '2026-05-20',  },
  {
    id: 'seo-tecnico-guia-pratico',
    title: 'SEO técnico: guia prático para iniciantes',
    excerpt:
      'Rastreamento, indexação, dados estruturados e Core Web Vitals explicados de forma simples e aplicável.',
    category: 'seo',
    date: '2026-05-15',  },
  {
    id: 'o-que-e-geo-e-por-que-importa',
    title: 'O que é GEO e por que sua marca precisa aparecer na IA',
    excerpt:
      'Generative Engine Optimization: como estruturar seu conteúdo para ser citado em respostas de inteligência artificial.',
    category: 'geo',
    date: '2026-05-10',  },
  {
    id: 'aeo-otimizacao-para-respostas',
    title: 'AEO: otimize seu conteúdo para respostas diretas',
    excerpt:
      'Answer Engine Optimization: responda às perguntas do seu público de forma objetiva e conquiste destaque nas buscas.',
    category: 'aeo',
    date: '2026-05-05',  },
  {
    id: 'copywriting-persuasivo-para-converter',
    title: 'Copywriting persuasivo: escreva para converter',
    excerpt:
      'Técnicas de escrita que despertam desejo, quebram objeções e levam o leitor à ação sem soar forçado.',
    category: 'copywriting',
    date: '2026-04-29',  },
  {
    id: 'tecnicas-de-vendas-online',
    title: 'Técnicas de vendas online que realmente funcionam',
    excerpt:
      'Funil, follow-up e gatilhos mentais aplicados ao digital para aumentar a taxa de fechamento.',
    category: 'vendas',
    date: '2026-04-22',  },
  {
    id: 'velocidade-do-site-impacta-seo-e-vendas',
    title: 'Velocidade do site: o fator que impacta SEO e vendas',
    excerpt:
      'Cada segundo de carregamento afeta posição no Google e taxa de conversão. Veja como otimizar.',
    category: 'seo',
    date: '2026-04-15',  },
  {
    id: 'palavras-chave-para-negocio-local',
    title: 'Como escolher palavras-chave para negócio local',
    excerpt:
      'Pesquisa de palavras-chave voltada para SEO local: apareça nas buscas de quem está perto de você.',
    category: 'seo',
    date: '2026-04-08',  },
];
