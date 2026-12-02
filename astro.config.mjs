// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// GitHub Actions sets GITHUB_REPOSITORY ("owner/repo") and GITHUB_REPOSITORY_OWNER.
// For a custom domain later, set SITE_URL (e.g. https://voltexpert.rs) and the base becomes "/".
const owner = process.env.GITHUB_REPOSITORY_OWNER;
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
const customSite = process.env.SITE_URL;

const site = customSite ?? (owner ? `https://${owner.toLowerCase()}.github.io` : 'http://localhost:4321');
const base = customSite ? '/' : repo ? `/${repo}` : '/';

export default defineConfig({
  site,
  base,
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'sr', locales: { sr: 'sr-Latn', en: 'en' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
