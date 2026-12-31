// Pre-renders every page into static HTML for GitHub Pages (run by `npm run build`).
// '/about' is written as about.html, which GitHub Pages serves at /about without a redirect.
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const OUT = path.resolve('dist');
const SSR = path.resolve('dist-ssr');
const { render, pageFile, OLD_PATHS, PATHS, SITE_URL } = await import(pathToFileURL(path.join(SSR, 'entry-server.js')).href);

// The domain lives in the workflow, public/CNAME and siteData.ts: stop if they disagree.
const cname = (await readFile(path.join(OUT, 'CNAME'), 'utf8')).trim();
if (SITE_URL !== `https://${cname}` || (process.env.SITE_URL && process.env.SITE_URL !== SITE_URL)) {
  throw new Error(`Domain mismatch: siteData.ts ${SITE_URL}, CNAME ${cname}, SITE_URL ${process.env.SITE_URL}`);
}

// Security policy for the built site: only this website's own files, plus the service that receives the contact form.
// GitHub Pages cannot send headers, so it is a meta tag. The dev server needs inline scripts and does not use it.
const POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "connect-src 'self' https://api.web3forms.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const template = (await readFile(path.join(OUT, 'index.html'), 'utf8')).replace(
  /(<meta charset="UTF-8" \/>)/,
  `$1\n    <meta http-equiv="Content-Security-Policy" content="${POLICY}" />\n    <meta name="referrer" content="strict-origin-when-cross-origin" />`
);
if (!template.includes('Content-Security-Policy')) throw new Error('index.html has no place for the security policy');

const manifestFile = path.join(OUT, '.vite', 'manifest.json');
const manifest = JSON.parse(await readFile(manifestFile, 'utf8'));

/** The script files a page needs, fetched in parallel instead of one after the other. */
function scripts(url) {
  const files = new Set();
  const add = (key) => {
    const entry = manifest[key];
    if (!entry) throw new Error(`The build has no script for ${key}`);
    if (files.has(entry.file)) return;
    files.add(entry.file);
    entry.imports?.forEach(add);
  };
  add(pageFile(url));
  return [...files].filter((file) => !template.includes(file)).map((file) => `    <link rel="modulepreload" crossorigin href="/${file}">\n`).join('');
}
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html has no match for ${pattern}`);
  return html.replace(pattern, (_match, before, after) => `${before}${value}${after}`);
}

function page(url) {
  const { html, meta } = render(url);
  if (!meta || !html) throw new Error(`Nothing rendered for ${url}`);
  const title = escape(meta.title);
  const description = escape(meta.description);
  let out = replaceOnce(template, /(<title>)[^<]*(<\/title>)/, title);
  for (const name of ['og:title', 'twitter:title']) out = replaceOnce(out, metaTag(name), title);
  for (const name of ['description', 'og:description', 'twitter:description']) out = replaceOnce(out, metaTag(name), description);
  out = replaceOnce(out, metaTag('og:url'), meta.url);
  out = replaceOnce(out, /(<link rel="canonical" href=")[^"]*(")/, meta.url);
  out = out.replace('  </head>', () => `${scripts(url)}  </head>`);
  return replaceOnce(out, /(<div id="root">)(<\/div>)/, html);
}

function metaTag(name) {
  return new RegExp(`(<meta\\s+(?:name|property)="${name}"\\s+content=")[^"]*(")`);
}

async function write(file, content) {
  const target = path.join(OUT, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content);
}

for (const url of PATHS) {
  const html = page(url);
  if (url === '/') {
    await write('index.html', html);
    continue;
  }
  await write(`${url}.html`, html);
  // A page that is also a folder (/services and /services/x) must work with a trailing slash too.
  if (PATHS.some((other) => other.startsWith(`${url}/`))) await write(`${url}/index.html`, html);
}

// Unknown addresses: GitHub Pages serves this page with status 404. It stands for many addresses,
// so data-fresh tells main.tsx to render it again for the address that was opened.
await write(
  '404.html',
  page('/404')
    .replace(/content="index, follow[^"]*"/, 'content="noindex"')
    .replace(/\s*<link rel="canonical"[^>]*>/, '')
    .replace('<div id="root">', '<div id="root" data-fresh>')
);

// Former addresses: a small page that forwards at once, also without JavaScript. Search engines treat it as a move.
for (const [from, to] of Object.entries(OLD_PATHS)) {
  const html = `<!doctype html>
<html lang="en-GB">
  <head>
    <meta charset="UTF-8" />
    <title>This page has moved | AZIWA INFOSYSTEMS</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="refresh" content="0; url=${to}" />
    <link rel="canonical" href="${SITE_URL}${to.split('#')[0]}" />
  </head>
  <body>
    <p>This page has moved. <a href="${to}">Continue to the new page</a></p>
  </body>
</html>
`;
  await write(`${from}.html`, html);
  if (Object.keys(OLD_PATHS).some((other) => other.startsWith(`${from}/`))) await write(`${from}/index.html`, html);
}
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PATHS.map(
    (p) => `  <url>\n    <loc>${SITE_URL}${p}</loc>\n  </url>`
  ).join('\n')}\n</urlset>\n`
);
if (!existsSync(path.join(OUT, 'robots.txt'))) throw new Error('robots.txt is missing from dist/');
await rm(SSR, { recursive: true, force: true });
await rm(path.dirname(manifestFile), { recursive: true, force: true });
console.log(`Pre-rendered ${PATHS.length} pages + 404 into dist/ for ${SITE_URL}`);
