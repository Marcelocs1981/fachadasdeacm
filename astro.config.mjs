// @ts-check
import { defineConfig, passthroughImageService } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: troque pelo domínio real do site (usado no canonical e no sitemap)
  site: 'https://www.criasiteseo.com.br',
  // Garante URLs com barra final: /empresa/, /servicos/, ...
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Desativa a recompressão nativa (Sharp), preservando as imagens já otimizadas
  image: {
    service: passthroughImageService(),
  },
});
