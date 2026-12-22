import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, '../dist');
const CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; frame-src 'self' https://open.spotify.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'";

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json',
};

function resolveFile(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  if (!path.extname(p)) {
    const asDir = path.join(dist, p, 'index.html');
    if (fs.existsSync(asDir)) return asDir;
    const asHtml = path.join(dist, `${p}.html`);
    if (fs.existsSync(asHtml)) return asHtml;
  }
  return path.join(dist, p);
}

const server = http.createServer((req, res) => {
  const file = resolveFile(req.url || '/');
  if (!file.startsWith(dist) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404, { 'Content-Security-Policy': CSP });
    res.end('not found');
    return;
  }
  const ext = path.extname(file);
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Content-Security-Policy': CSP,
  });
  fs.createReadStream(file).pipe(res);
});

await new Promise((resolve) => server.listen(4173, '127.0.0.1', resolve));
const origin = 'http://127.0.0.1:4173';

const browser = await chromium.launch();
const results = [];
const pagesToVisit = ['/', '/about', '/faqs', '/guides', '/blog', '/projects', '/contact'];

function relevantErrors(errors) {
  return errors.filter((e) => {
    const t = String(e);
    // Ignore third-party Spotify noise inside iframe; keep our CSP/runtime errors.
    if (t.includes('open.spotify.com') && !t.includes("Content Security Policy")) return false;
    return true;
  });
}

async function assertToggle(page, viewportName) {
  const errors = [];
  page.on('pageerror', (err) => errors.push(String(err)));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => typeof window.gzSetLang === 'function');

  const chrome = await page.evaluate(() => ({
    hasBeach: !!document.querySelector('.top-nav-beach'),
    hasDock: !!document.querySelector('.top-nav-dock'),
    hasMusic: !!document.querySelector('[data-spotify-toggle]'),
    hasFaqsInNav: Array.from(document.querySelectorAll('.top-nav-links a')).some((a) =>
      (a.getAttribute('href') || '').includes('/faqs')
    ),
    navHrefs: Array.from(document.querySelectorAll('.top-nav-links a')).map((a) => a.getAttribute('href')),
    overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    position: getComputedStyle(document.querySelector('.top-nav')).position,
    top: getComputedStyle(document.querySelector('.top-nav')).top,
  }));

  const before = await page.evaluate(() => ({
    lang: document.documentElement.getAttribute('data-lang'),
    enVisible: getComputedStyle(document.querySelector('.eyebrow.lang-en')).display !== 'none',
    esVisible: getComputedStyle(document.querySelector('.eyebrow.lang-es')).display !== 'none',
    enText: document.querySelector('.eyebrow.lang-en')?.textContent?.trim(),
    esText: document.querySelector('.eyebrow.lang-es')?.textContent?.trim(),
    esPressed: document.querySelector('[data-lang-set="es"]')?.getAttribute('aria-pressed'),
    enPressed: document.querySelector('[data-lang-set="en"]')?.getAttribute('aria-pressed'),
  }));

  await page.locator('[data-lang-set="es"]').click();
  await page.waitForFunction(() => document.documentElement.getAttribute('data-lang') === 'es');

  const afterEs = await page.evaluate(() => ({
    lang: document.documentElement.getAttribute('data-lang'),
    stored: localStorage.getItem('gz-lang'),
    enVisible: getComputedStyle(document.querySelector('.eyebrow.lang-en')).display !== 'none',
    esVisible: getComputedStyle(document.querySelector('.eyebrow.lang-es')).display !== 'none',
    esPressed: document.querySelector('[data-lang-set="es"]')?.getAttribute('aria-pressed'),
    enPressed: document.querySelector('[data-lang-set="en"]')?.getAttribute('aria-pressed'),
    esActive: document.querySelector('[data-lang-set="es"]')?.classList.contains('is-active'),
  }));

  await page.locator('[data-lang-set="en"]').click();
  await page.waitForFunction(() => document.documentElement.getAttribute('data-lang') === 'en');

  const afterEn = await page.evaluate(() => ({
    lang: document.documentElement.getAttribute('data-lang'),
    stored: localStorage.getItem('gz-lang'),
    enVisible: getComputedStyle(document.querySelector('.eyebrow.lang-en')).display !== 'none',
    esVisible: getComputedStyle(document.querySelector('.eyebrow.lang-es')).display !== 'none',
  }));

  // Spotify popover: closed by default, opens on click, closes on Escape.
  const spotifyClosed = await page.evaluate(() => {
    const btn = document.querySelector('[data-spotify-toggle]');
    const pop = document.querySelector('[data-spotify-popover]');
    return {
      expanded: btn?.getAttribute('aria-expanded'),
      hasOpenClass: pop?.classList.contains('is-open'),
      iframeCount: pop?.querySelectorAll('iframe').length ?? -1,
    };
  });

  await page.locator('[data-spotify-toggle]').click();
  await page.waitForFunction(() => {
    const pop = document.querySelector('[data-spotify-popover]');
    return pop?.classList.contains('is-open') && pop.querySelector('iframe');
  });

  const spotifyOpen = await page.evaluate(() => {
    const btn = document.querySelector('[data-spotify-toggle]');
    const iframe = document.querySelector('[data-spotify-popover] iframe');
    return {
      expanded: btn?.getAttribute('aria-expanded'),
      src: iframe?.getAttribute('src') || '',
      allow: iframe?.getAttribute('allow') || '',
    };
  });

  await page.keyboard.press('Escape');
  await page.waitForFunction(() => {
    const btn = document.querySelector('[data-spotify-toggle]');
    const pop = document.querySelector('[data-spotify-popover]');
    return btn?.getAttribute('aria-expanded') === 'false' && !pop?.classList.contains('is-open');
  });

  const spotifyAfterClose = await page.evaluate(() => ({
    expanded: document.querySelector('[data-spotify-toggle]')?.getAttribute('aria-expanded'),
    iframeStillMounted: !!document.querySelector('[data-spotify-popover] iframe'),
    isOpen: document.querySelector('[data-spotify-popover]')?.classList.contains('is-open'),
  }));

  // Static header must leave the viewport after scrolling (not sticky/fixed).
  // Force instant scroll — site CSS uses scroll-behavior: smooth.
  const scrollCheck = await page.evaluate(() => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 500);
    const nav = document.querySelector('.top-nav');
    const rect = nav.getBoundingClientRect();
    const result = {
      scrollY: window.scrollY,
      position: getComputedStyle(nav).position,
      top: getComputedStyle(nav).top,
      bottom: rect.bottom,
      leftViewport: rect.bottom < 0,
    };
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;
    return result;
  });

  // Persist lang across navigation
  await page.locator('[data-lang-set="es"]').click();
  await page.waitForFunction(() => document.documentElement.getAttribute('data-lang') === 'es');
  const navChecks = [];
  for (const route of pagesToVisit.slice(1)) {
    await page.goto(`${origin}${route}`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => typeof window.gzGetLang === 'function');
    const state = await page.evaluate(() => ({
      route: location.pathname,
      lang: document.documentElement.getAttribute('data-lang'),
      stored: localStorage.getItem('gz-lang'),
      esPressed: document.querySelector('[data-lang-set="es"]')?.getAttribute('aria-pressed'),
    }));
    navChecks.push(state);
  }

  const filteredErrors = relevantErrors(errors);
  const ok =
    chrome.hasBeach &&
    chrome.hasDock &&
    chrome.hasMusic &&
    !chrome.hasFaqsInNav &&
    chrome.navHrefs.join(',') === '/,/guides,/projects,/blog,/about,/contact' &&
    !chrome.overflowX &&
    chrome.position === 'relative' &&
    before.lang === 'en' &&
    before.enVisible &&
    !before.esVisible &&
    afterEs.lang === 'es' &&
    afterEs.stored === 'es' &&
    afterEs.esVisible &&
    !afterEs.enVisible &&
    afterEs.esPressed === 'true' &&
    afterEs.enPressed === 'false' &&
    afterEs.esActive === true &&
    afterEn.lang === 'en' &&
    afterEn.stored === 'en' &&
    afterEn.enVisible &&
    !afterEn.esVisible &&
    spotifyClosed.expanded === 'false' &&
    spotifyClosed.iframeCount === 0 &&
    spotifyOpen.expanded === 'true' &&
    spotifyOpen.src.includes('open.spotify.com/embed/playlist/37i9dQZF1DXc8kgYqQLMfH') &&
    spotifyOpen.allow.includes('autoplay') &&
    spotifyAfterClose.expanded === 'false' &&
    spotifyAfterClose.iframeStillMounted === true &&
    spotifyAfterClose.isOpen === false &&
    scrollCheck.scrollY > 400 &&
    scrollCheck.position === 'relative' &&
    scrollCheck.leftViewport === true &&
    navChecks.every((n) => n.lang === 'es' && n.stored === 'es' && n.esPressed === 'true') &&
    filteredErrors.length === 0;

  results.push({
    viewport: viewportName,
    ok,
    chrome,
    before,
    afterEs,
    afterEn,
    spotifyClosed,
    spotifyOpen,
    spotifyAfterClose,
    scrollCheck,
    navChecks,
    errors: filteredErrors,
  });
}

for (const [name, size] of [
  ['mobile-390x844', { width: 390, height: 844 }],
  ['desktop-1440x900', { width: 1440, height: 900 }],
]) {
  const context = await browser.newContext({ viewport: size });
  const page = await context.newPage();
  await assertToggle(page, name);
  await context.close();
}

await browser.close();
server.close();

const failed = results.filter((r) => !r.ok);
console.log(JSON.stringify(results, null, 2));
if (failed.length) {
  console.error('LANG TOGGLE VERIFICATION FAILED');
  process.exit(1);
}
console.log('LANG TOGGLE VERIFICATION PASSED');
