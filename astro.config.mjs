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

// https://astro.build/config
export default defineConfig({
  output: 'static',
  adapter: netlify(),
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  vite: {
    resolve: {
      alias: {
        '@/': path.resolve('./insect-builder-export/src/') + '/',
      }
    }
  }
});
