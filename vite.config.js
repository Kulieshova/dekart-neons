import { defineConfig } from 'vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { TEXT, translateHtml } from './src/i18n.js';

// The site's pages: the neon showroom at / and the laser workshop at /laser/.
const PAGES = ['index.html', 'laser/index.html'];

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

// While developing, /pl/laser/ and /uk/laser/ open the laser page, which then translates itself.
const laserInEveryLanguage = () => ({
  name: 'laser-in-every-language',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (/^\/(pl|uk)\/laser\/?(\?|#|$)/.test(req.url)) req.url = req.url.replace(/^\/(pl|uk)\/laser\/?/, '/laser/');
      next();
    });
  },
});

export default defineConfig({
  plugins: [translatedPages(), laserInEveryLanguage()],
  build: { rollupOptions: { input: Object.fromEntries(PAGES.map((page) => [page.replace(/\/?index\.html$/, '') || 'main', resolve(import.meta.dirname, page)])) } },
});
