// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { readFile, writeFile } from 'node:fs/promises';

const SITE = process.env.SITE_URL ?? 'https://www.wallstories.nl';

/**
 * Dagelijkse aanroep van het Instagram-postschema (src/pages/api/social-plan.ts).
 * Twee tijden (17 en 18 uur UTC), zodat het in winter- én zomertijd na 19.00 uur Nederlandse tijd plaatst;
 * de plaatser zelf wacht tot het geplande uur en plaatst elk item maar één keer.
 */
const crons = {
  name: 'wallstories-crons',
  hooks: {
    'astro:build:done': async () => {
      const pad = new URL('./.vercel/output/config.json', import.meta.url);
      const config = JSON.parse(await readFile(pad, 'utf8').catch(() => 'null'));
      if (!config) return;
      config.crons = [
        { path: '/api/social-plan/?ronde=1', schedule: '0 17 * * *' },
        { path: '/api/social-plan/?ronde=2', schedule: '0 18 * * *' },
      ];
      await writeFile(pad, JSON.stringify(config, null, 2));
    },
  },
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  output: 'static', // pagina's statisch (snel + SEO); API-routes draaien serverless via `prerender = false`
  adapter: vercel({ imageService: false, webAnalytics: { enabled: false } }),
  integrations: [
    crons,
    sitemap({
      filter: (page) => !/\/(winkelwagen|afrekenen|bedankt|v|links)\//.test(page),
      changefreq: 'weekly',
      i18n: undefined,
    }),
  ],
  image: {
    // Responsieve AVIF/WebP via sharp tijdens de build – scherp op retina, licht op mobiel
    responsiveStyles: false,
  },
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
