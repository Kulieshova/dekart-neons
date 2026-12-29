import { defineConfig } from 'vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { TEXT, translateHtml } from './src/i18n.js';

// The site's pages: the neon showroom at /, the laser workshop at /laser/, and the privacy notice at /privacy/.
const PAGES = ['index.html', 'laser/index.html', 'privacy/index.html'];

// After the build, write each page again in each other language (/pl/, /pl/laser/, /uk/, …), so search
// engines and visitors get it straight from the server instead of waiting for the script to swap it in.
const translatedPages = () => {
  let root = process.cwd();
  return {
    name: 'translated-pages',
    apply: 'build',
    configResolved(config) {
      root = config.root;
    },
    writeBundle(options, bundle) {
      const dir = resolve(root, options.dir ?? 'dist');
      for (const page of PAGES) {
        const built = bundle[page];
        const html = built ? String(built.source) : readFileSync(join(dir, page), 'utf8');
        for (const code of Object.keys(TEXT)) {
          const out = join(dir, code, page);
          mkdirSync(resolve(out, '..'), { recursive: true });
          writeFileSync(out, translateHtml(html, code));
        }
      }
    },
  };
};

// While developing, /pl/laser/, /uk/privacy/ and the like open the English page, which then translates itself.
const pagesInEveryLanguage = () => ({
  name: 'pages-in-every-language',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const page = req.url.match(/^\/(pl|uk)\/(laser|privacy)\/?(?=\?|#|$)/);
      if (page) req.url = req.url.replace(page[0], `/${page[2]}/`);
      next();
    });
  },
});

export default defineConfig({
  plugins: [translatedPages(), pagesInEveryLanguage()],
  build: { rollupOptions: { input: Object.fromEntries(PAGES.map((page) => [page.replace(/\/?index\.html$/, '') || 'main', resolve(import.meta.dirname, page)])) } },
});
