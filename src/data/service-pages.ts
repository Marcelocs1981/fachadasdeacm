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
    slug: 'montagem-de-fachadas-em-acm',
    title: 'Fachadas em ACM',
    description:
      'Projeto e instalação de fachadas em ACM para valorizar a identidade visual de lojas e empresas.',
    heroTitle: 'A fachada de ACM que comunica',
    heroAccent: 'a força da sua marca.',
    intro:
      'Planejamos fachadas em ACM de acordo com o espaço, a identidade da empresa e as necessidades de cada projeto.',
    summaryHeading: 'Uma nova presença para o seu ponto comercial',
    summary:
      'A fachada é parte importante da forma como clientes reconhecem um negócio. Com planejamento de materiais, cores, medidas e instalação, sua empresa pode apresentar uma imagem mais consistente e profissional.',
    features: [
      {
        title: 'Projeto alinhado à sua marca',
        description:
          'Consideramos identidade visual, dimensões do local e objetivos do negócio para definir a composição da fachada.',
      },
      {
        title: 'Painéis em ACM',
        description:
          'Utilizamos painéis de alumínio composto para criar uma superfície uniforme e integrar diferentes elementos visuais.',
      },
      {
        title: 'Instalação planejada',
        description:
          'Avaliamos medidas, estrutura e condições do local para organizar a execução e a montagem do projeto.',
      },
    ],
    steps: [
      'Conversamos sobre sua empresa, o local e o resultado que deseja alcançar.',
      'Definimos medidas, materiais e proposta visual para a fachada.',
      'Planejamos a fabricação e a instalação de acordo com o projeto aprovado.',
    ],
    ctaHeading: 'Vamos planejar a fachada da sua empresa?',
  },
  {
    slug: 'totens-iluminados',
    title: 'Totens iluminados',
    description:
      'Totens iluminados personalizados para destacar marcas e orientar clientes em ambientes internos e externos.',
    heroTitle: 'Destaque sua marca',
    heroAccent: 'com um totem iluminado.',
    intro:
      'Criamos totens internos e externos para apresentar sua marca com boa visibilidade em fachadas, acessos e áreas comerciais.',
    summaryHeading: 'Visibilidade para sua marca e seu espaço',
    summary:
      'Um totem pode identificar seu negócio, apoiar a orientação de visitantes e dar destaque à marca. O formato e a iluminação são definidos conforme o local e a finalidade do projeto.',
    features: [
      {
        title: 'Aplicação sob medida',
        description:
          'Planejamos o totem para o ambiente e para a função desejada, seja identificação, orientação ou divulgação.',
      },
      {
        title: 'Estrutura e acabamento',
        description:
          'Definimos dimensões, materiais e acabamento considerando o local de instalação e a apresentação da marca.',
      },
      {
        title: 'Iluminação integrada',
        description:
          'A iluminação LED pode ser incorporada ao projeto para ajudar a destacar a comunicação visual.',
      },
    ],
    steps: [
      'Entendemos o local, a distância de leitura e a função do totem.',
      'Definimos formato, estrutura, comunicação visual e iluminação.',
      'Organizamos a fabricação e a instalação conforme o projeto aprovado.',
    ],
    ctaHeading: 'Quer destacar sua empresa com um totem?',
  },
  {
    slug: 'letreiros-iluminados',
    title: 'Letreiros iluminados',
    description:
      'Letreiros iluminados e letras caixa em diferentes materiais para destacar a identidade da sua empresa.',
    heroTitle: 'Sua marca em evidência',
    heroAccent: 'de dia e à noite.',
    intro:
      'Desenvolvemos letreiros iluminados para fachadas e ambientes comerciais, combinando a identidade da sua marca com materiais e iluminação adequados.',
    summaryHeading: 'Comunicação visual que chama atenção',
    summary:
      'Letras caixa e letreiros iluminados ajudam a identificar seu negócio e reforçar sua marca no espaço. Cada solução considera o local, o estilo visual e a leitura desejada.',
    features: [
      {
        title: 'Letras caixa personalizadas',
        description:
          'Trabalhamos com opções como PVC, acrílico ou galvanizado, conforme o projeto e a aplicação.',
      },
      {
        title: 'Iluminação LED',
        description:
          'A iluminação é definida para valorizar a leitura do letreiro e combinar com a apresentação da marca.',
      },
      {
        title: 'Composição para sua fachada',
        description:
          'Planejamos tamanho, posicionamento e acabamento em relação à fachada e aos outros elementos visuais.',
      },
    ],
    steps: [
      'Analisamos sua marca, o local e como o letreiro será visualizado.',
      'Escolhemos formato, materiais, acabamento e solução de iluminação.',
      'Produzimos e instalamos o letreiro conforme o projeto aprovado.',
    ],
    ctaHeading: 'Vamos criar um letreiro para sua marca?',
  },
  {
    slug: 'lonas-para-fachadas',
    title: 'Lonas para fachadas',
    description:
      'Lonas impressas para fachadas, campanhas e comunicação visual de lojas e empresas.',
    heroTitle: 'Divulgue sua mensagem',
    heroAccent: 'com lonas para fachadas.',
    intro:
      'Produzimos e instalamos lonas impressas para comunicar sua marca, divulgar campanhas ou renovar a apresentação da fachada.',
    summaryHeading: 'Uma solução versátil para sua comunicação',
    summary:
      'Lonas para fachadas podem atender a diferentes necessidades, de uma divulgação temporária a uma comunicação visual permanente. A impressão e a instalação são planejadas para o espaço e a finalidade.',
    features: [
      {
        title: 'Impressão personalizada',
        description:
          'Aplicamos a arte da sua empresa ou campanha em lona impressa, respeitando o formato e as dimensões do espaço.',
      },
      {
        title: 'Planejamento da instalação',
        description:
          'Consideramos medidas, pontos de fixação e condições do local para definir como a lona será instalada.',
      },
      {
        title: 'Usos variados',
        description:
          'A solução pode ser usada em fachadas comerciais, campanhas, identificação de espaços e obras em andamento.',
      },
    ],
    steps: [
      'Definimos a mensagem, as medidas e o local de aplicação.',
      'Preparamos a arte e especificamos a lona e os acabamentos.',
      'Produzimos e instalamos a lona conforme as condições do local.',
    ],
    ctaHeading: 'Precisa renovar ou divulgar sua fachada?',
  },
];
