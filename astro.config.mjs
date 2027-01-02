import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import netlify from '@astrojs/netlify';
import netlifyDev from '@netlify/vite-plugin';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteUrl = process.env.SITE_URL || process.env.URL || 'https://archive.mikehiggins.me.uk';

// In development the Netlify plugin serves netlify/functions at /api/*. It is added directly because the
// adapter can't switch off edge functions, whose local server fails to start. This site has none.
const isDev = process.argv.includes('dev');

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  output: 'static',
  // Pictures are resized during the build, so they don't depend on Netlify's image service.
  adapter: isDev ? undefined : netlify({ imageCDN: false }),
  // Its grey comments are easier to read than the usual theme's
  markdown: { shikiConfig: { theme: 'github-dark-default' } },
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap(),
    {
      name: 'flatten-sitemap',
      hooks: {
        'astro:build:done': async ({ dir, logger }) => {
          const outDir = fileURLToPath(dir);
          const sitemapIndexPath = path.join(outDir, 'sitemap-index.xml');
          const sitemap0Path = path.join(outDir, 'sitemap-0.xml');
          const sitemapPath = path.join(outDir, 'sitemap.xml');
          
          try {
            // sitemap-0.xml contains all <url> entries; copy directly to sitemap.xml
            if (await fs.stat(sitemap0Path).then(() => true).catch(() => false)) {
              await fs.copyFile(sitemap0Path, sitemapPath);
              logger.info('Copied all URLs directly into `sitemap.xml`');
              
              // Clean up the index and chunk files so there are no chained files
              await fs.unlink(sitemap0Path).catch(() => {});
              await fs.unlink(sitemapIndexPath).catch(() => {});
            }
            
            const robotsPath = path.join(outDir, 'robots.txt');
            const robotsContent = `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', siteUrl).href}\n`;
            await fs.writeFile(robotsPath, robotsContent, 'utf-8');
            logger.info('Generated `robots.txt` pointing directly to sitemap.xml');
          } catch (e) {
            logger.error('Failed to configure sitemap: ' + e);
          }
        }
      }
    }
  ],
  vite: {
    plugins: isDev ? [netlifyDev({ edgeFunctions: { enabled: false } })] : [],
  }
});
