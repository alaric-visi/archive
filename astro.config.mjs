import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import netlify from '@astrojs/netlify';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import jsBeautify from 'js-beautify';

const { html: beautifyHtml } = jsBeautify;

function htmlFormatterIntegration() {
  return {
    name: 'html-formatter',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        logger.info('Beautifying static HTML source files for human readability...');
        const outDir = fileURLToPath(dir);
        
        async function formatDirectory(currentDir) {
          const entries = await fs.readdir(currentDir, { withFileTypes: true });
          for (const entry of entries) {
            const fullPath = path.join(currentDir, entry.name);
            if (entry.isDirectory()) {
              await formatDirectory(fullPath);
            } else if (entry.isFile() && entry.name.endsWith('.html')) {
              const rawHtml = await fs.readFile(fullPath, 'utf-8');
              const formattedHtml = beautifyHtml(rawHtml, {
                indent_size: 2,
                preserve_newlines: false,
                max_preserve_newlines: 1,
                indent_inner_html: true,
                wrap_attributes: 'auto',
                unformatted: ['astro-island', 'pre', 'code', 'textarea', 'script', 'style', 'span', 'a', 'strong', 'em', 'b', 'i', 'u'],
                content_unformatted: ['astro-island', 'pre', 'code', 'textarea'],
                extra_liners: ['head', 'body', '/html', 'main', 'header', 'nav', 'footer', 'aside', 'section', 'article', 'div'],
              });
              await fs.writeFile(fullPath, formattedHtml, 'utf-8');
            }
          }
        }
        
        await formatDirectory(outDir);
        logger.info('All HTML files successfully formatted and beautified.');
      },
    },
  };
}

import sitemap from '@astrojs/sitemap';

const siteUrl = process.env.SITE_URL || process.env.URL || 'https://archive.mikehiggins.me.uk';

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  output: 'static',
  adapter: netlify(),
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => !page.includes('/test-glitch'),
    }),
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
    resolve: {
    }
  }
});
