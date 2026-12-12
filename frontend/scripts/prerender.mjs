import { preview } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';

if (process.env.CF_PAGES !== '1') {
  console.log('Pré-rendu ignoré : compilation hors Cloudflare Pages.');
  process.exit(0);
}
const { chromium } = await import('playwright');

const routes = [
  '/',
  '/presentation',
  '/videos',
  '/tracts',
  '/contact',
  '/adherer',
  '/mentions-legales',
  '/confidentialite',
];

const dist = resolve('dist');
const siteUrl = 'https://vigi-syndicat.pages.dev';
const originalHtml = await readFile(
  resolve(dist, 'index.html'),
  'utf8'
);

let browser;
let server;

try {
  server = await preview({
    configFile: false,
    base: '/',
    build: {
      outDir: dist,
    },
    preview: {
      host: '127.0.0.1',
      port: 4173,
      strictPort: true,
    },
  });

  browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox'],
  });

  const context = await browser.newContext({
    reducedMotion: 'reduce',
  });

  await context.route('**/*', (route) => {
    const request = route.request();
    const url = new URL(request.url());

    if (
      url.hostname !== '127.0.0.1' ||
      request.resourceType() === 'media'
    ) {
      return route.abort();
    }

    return route.continue();
  });

  const renderedPages = [];

  for (const route of routes) {
    const page = await context.newPage();

    await page.goto(
      `http://127.0.0.1:4173${route}`,
      {
        waitUntil: 'domcontentloaded',
        timeout: 60000,
      }
    );

    await page.waitForSelector('#root main h1', {
        state: 'attached',
        timeout: 30000,
    });

    await page.waitForFunction(
      (expected) =>
        document.querySelector('link[rel="canonical"]')
          ?.getAttribute('href') === expected,
      `${siteUrl}${route}`
    );

    const html = await page.content();

    renderedPages.push({
      route,
      html,
    });

    await page.close();

    console.log(`Pré-rendu réussi : ${route}`);
  }

  for (const { route, html } of renderedPages) {
    const destination =
      route === '/'
        ? resolve(dist, 'index.html')
        : resolve(dist, route.slice(1), 'index.html');

    await mkdir(dirname(destination), {
      recursive: true,
    });

    await writeFile(destination, html, 'utf8');
  }

  const fallbackHtml = originalHtml.replace(
    /<meta\s+name="robots"[^>]*>/i,
    '<meta name="robots" content="noindex, follow" />'
  );

  await writeFile(
    resolve(dist, 'spa.html'),
    fallbackHtml,
    'utf8'
  );

  await writeFile(
    resolve(dist, '404.html'),
    fallbackHtml,
    'utf8'
  );

  console.log('Pré-rendu HTML terminé avec succès.');
} catch (error) {
  console.error('Erreur pendant le pré-rendu :', error);
  process.exitCode = 1;
} finally {
  if (browser) {
    await browser.close();
  }

  if (server) {
    await new Promise((resolve) => {
      server.httpServer.close(resolve);
    });
  }
}
