export interface ServicePage {
  slug: string;
  title: string;
  description: string;
  heroTitle: string;
  heroAccent: string;
  intro: string;
  summaryHeading: string;
  summary: string;
  features: { title: string; description: string }[];
  steps: string[];
  ctaHeading: string;
}

export const servicePages: ServicePage[] = [
  {
    slug: 'criacao-sites',
    title: 'Criação de sites',
    description:
      'Criação de sites profissionais, rápidos e responsivos para apresentar sua empresa e transformar visitas em oportunidades.',
    heroTitle: 'Um site pensado para',
    heroAccent: 'atrair e converter.',
    intro:
      'Criamos sites institucionais e landing pages alinhados aos objetivos da sua empresa, com conteúdo claro, boa experiência em qualquer dispositivo e estrutura preparada para crescer.',
    summaryHeading: 'Uma presença digital construída para o seu negócio',
    summary:
      'Cada projeto parte do que sua empresa oferece, de quem deseja alcançar e da ação que espera do visitante. O resultado é uma experiência própria para a sua marca, não um modelo genérico.',
    features: [
      {
        title: 'Estratégia e conteúdo',
        description:
          'Organizamos páginas e mensagens para que as pessoas encontrem as informações importantes e entendam como entrar em contato.',
      },
      {
        title: 'Design responsivo',
        description:
          'Planejamos a navegação para funcionar bem em celulares, tablets e computadores, sem perder clareza ou facilidade de uso.',
      },
      {
        title: 'Base técnica sólida',
        description:
          'Desenvolvemos com atenção a desempenho, acessibilidade, segurança e fundamentos técnicos de SEO.',
      },
    ],
    steps: [
      'Entendemos os objetivos, o público e as necessidades do projeto.',
      'Definimos a estrutura, o conteúdo e a direção visual do site.',
      'Desenvolvemos, revisamos e publicamos o projeto com você.',
    ],
    ctaHeading: 'Vamos planejar o site da sua empresa?',
  },
  {
    slug: 'seo',
    title: 'SEO',
    description:
      'SEO técnico e de conteúdo para melhorar a presença orgânica da sua empresa e atrair visitas relevantes dos mecanismos de busca.',
    heroTitle: 'SEO estratégico para',
    heroAccent: 'atrair clientes pela busca.',
    intro:
      'Planejamos melhorias para que seu site seja rastreável, útil para o público e alinhado às buscas relevantes para o negócio. O trabalho é contínuo e não envolve promessas de posições garantidas.',
    summaryHeading: 'Mais relevância para as buscas certas',
    summary:
      'Uma estratégia de SEO combina análise técnica, intenção de busca, conteúdo e acompanhamento de resultados. Priorizamos ações adequadas ao seu site, mercado e objetivos.',
    features: [
      {
        title: 'Diagnóstico técnico',
        description:
          'Analisamos rastreamento, indexação, desempenho, experiência mobile e a estrutura das páginas para identificar prioridades.',
      },
      {
        title: 'Palavras-chave e conteúdo',
        description:
          'Mapeamos temas e intenções de busca para orientar páginas e conteúdos que respondam às dúvidas do seu público.',
      },
      {
        title: 'Otimização contínua',
        description:
          'Acompanhamos indicadores orgânicos e recomendamos ajustes com base na evolução do site e nas oportunidades encontradas.',
      },
    ],
    steps: [
      'Auditamos o site e entendemos o cenário de busca e a concorrência.',
      'Priorizamos melhorias técnicas, páginas e conteúdos.',
      'Implementamos e acompanhamos os resultados para orientar os próximos passos.',
    ],
    ctaHeading: 'Quer entender as oportunidades de SEO do seu site?',
  },
  {
    slug: 'geo',
    title: 'GEO',
    description:
      'Estratégia de GEO para organizar conteúdos e fortalecer a presença da marca em mecanismos de busca generativos e respostas de IA.',
    heroTitle: 'Prepare sua marca para',
    heroAccent: 'as buscas com IA.',
    intro:
      'GEO — Generative Engine Optimization — reúne práticas para tornar as informações da sua marca claras, confiáveis e fáceis de interpretar por mecanismos que geram respostas.',
    summaryHeading: 'Informações claras e confiáveis sobre sua marca',
    summary:
      'A presença em respostas geradas por IA depende de diversos fatores e não pode ser garantida. Trabalhamos nos fundamentos que ajudam usuários e mecanismos a compreenderem melhor sua empresa e seus conteúdos.',
    features: [
      {
        title: 'Entidades e autoridade',
        description:
          'Ajudamos a manter informações coerentes sobre a empresa, seus serviços, especialistas e fontes de referência.',
      },
      {
        title: 'Conteúdo útil e direto',
        description:
          'Estruturamos conteúdos para explicar conceitos, responder dúvidas e apresentar evidências com clareza.',
      },
      {
        title: 'Estrutura compreensível',
        description:
          'Organizamos páginas, links e dados estruturados para explicitar relações e contexto semântico.',
      },
    ],
    steps: [
      'Analisamos a presença digital, as fontes e os conteúdos atuais da marca.',
      'Definimos prioridades de conteúdo, autoridade e estrutura.',
      'Aplicamos as melhorias e revisamos a consistência das informações.',
    ],
    ctaHeading: 'Vamos fortalecer a presença digital da sua marca?',
  },
  {
    slug: 'aeo',
    title: 'AEO',
    description:
      'AEO para estruturar conteúdos que respondem com clareza às perguntas do público em mecanismos de resposta e experiências de busca.',
    heroTitle: 'Respostas úteis para',
    heroAccent: 'as perguntas do seu público.',
    intro:
      'AEO — Answer Engine Optimization — é o trabalho de organizar conteúdos para responder às dúvidas das pessoas de forma objetiva, completa e fácil de localizar.',
    summaryHeading: 'Conteúdo que começa pela dúvida do usuário',
    summary:
      'Compreendemos as perguntas do público e criamos respostas diretas, apoiadas por contexto e fontes adequadas. AEO melhora a clareza do conteúdo, mas não garante destaque em recursos específicos dos buscadores.',
    features: [
      {
        title: 'Mapeamento de perguntas',
        description:
          'Identificamos dúvidas frequentes e necessidades de informação ao longo da jornada do cliente.',
      },
      {
        title: 'Respostas estruturadas',
        description:
          'Organizamos páginas com títulos descritivos, linguagem objetiva e informações suficientes para cada pergunta.',
      },
      {
        title: 'Contexto e confiança',
        description:
          'Completamos as respostas com explicações, autoria e referências que ajudam a demonstrar credibilidade.',
      },
    ],
    steps: [
      'Levantamos as perguntas prioritárias e analisamos como são respondidas hoje.',
      'Planejamos a estrutura e produzimos ou revisamos os conteúdos.',
      'Publicamos, monitoramos a visibilidade e atualizamos conforme necessário.',
    ],
    ctaHeading: 'Quer responder melhor às dúvidas dos seus clientes?',
  },
  {
    slug: 'perfil-empresa-google',
    title: 'Perfil da Empresa no Google',
    description:
      'Configuração e otimização do Perfil da Empresa no Google para melhorar a apresentação do negócio nas buscas locais e no Google Maps.',
    heroTitle: 'Mais clareza para sua empresa',
    heroAccent: 'nas buscas locais.',
    intro:
      'Organizamos o Perfil da Empresa no Google para que clientes encontrem informações confiáveis sobre seus serviços, localização, horários e formas de contato.',
    summaryHeading: 'Informações locais completas e consistentes',
    summary:
      'Um perfil bem cuidado facilita a descoberta da empresa em buscas locais. A configuração deve refletir fielmente o negócio e seguir as diretrizes do Google.',
    features: [
      {
        title: 'Configuração do perfil',
        description:
          'Revisamos categorias, descrição, endereço ou área de atendimento, horários, serviços e canais de contato.',
      },
      {
        title: 'Relevância local',
        description:
          'Alinhamos as informações do perfil às páginas do site e aos dados da empresa em outros canais.',
      },
      {
        title: 'Avaliações e atualizações',
        description:
          'Orientamos boas práticas para acompanhar avaliações e manter as informações do perfil atualizadas.',
      },
    ],
    steps: [
      'Verificamos a elegibilidade e as informações atuais do negócio.',
      'Configuramos ou otimizamos o perfil conforme os dados fornecidos.',
      'Orientamos a manutenção das informações, publicações e avaliações.',
    ],
    ctaHeading: 'Sua empresa atende clientes em uma região específica?',
  },
];
