import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JOURNAL_ISSUES } from '../src/data/journalData.js';
import { SITE_META, STAGE_ORDER } from '../src/data/siteData.js';
import { LUMA_CHECKOUT_SCRIPT_ID, LUMA_CHECKOUT_SCRIPT_SRC, UPCOMING_EVENTS } from '../src/data/upcomingEvents.js';
import { getJournalArticleMeta, getStageMeta, renderJournalArticle, renderSubpageMarkup } from '../src/subpages.js';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const rootDir = resolve(__dirname, '..');
const DEFAULT_LOCALE = 'zh-HK';

function escapeAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function articleJsonLd(article, meta, canonicalUrl) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${canonicalUrl}#article`,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    isPartOf: { '@id': `${SITE_META.baseUrl}/#website` },
    inLanguage: DEFAULT_LOCALE,
    headline: article.title[DEFAULT_LOCALE],
    description: meta.seoDescription,
    image: [meta.ogImage],
    datePublished: article.date.replaceAll('.', '-'),
    author: article.author[DEFAULT_LOCALE].split('×').map((name) => ({ '@type': 'Person', name: name.trim() })),
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_META.baseUrl}/#organization`,
      name: SITE_META.brand[DEFAULT_LOCALE],
      alternateName: SITE_META.brand.en,
    },
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function buildHtmlDocument(meta, bodyHtml, article) {
  const canonicalUrl = `${SITE_META.baseUrl}${meta.route}`;
  const root = article
    ? `<div id="article-root" class="qd-subpage qd-article-page" data-article="${escapeAttr(article.id)}" data-locale="${DEFAULT_LOCALE}">`
    : `<div id="subpage-root" class="subpage-root" data-stage="${escapeAttr(meta.key)}">`;
  const entry = article ? 'article-entry' : 'subpage-entry';
  const structuredData = article
    ? `\n    <script type="application/ld+json">${articleJsonLd(article, meta, canonicalUrl)}</script>`
    : '';
  const lumaScript = !article && meta.key === 'field-notes' && UPCOMING_EVENTS.length > 0
    ? `\n    <script id="${escapeAttr(LUMA_CHECKOUT_SCRIPT_ID)}" src="${escapeAttr(LUMA_CHECKOUT_SCRIPT_SRC)}"></script>`
    : '';

  return `<!DOCTYPE html>
<html lang="zh-HK">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeAttr(meta.seoTitle)}</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" sizes="1080x1080" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <meta name="description" content="${escapeAttr(meta.seoDescription)}" />
    <meta name="theme-color" content="#FFFFFF" />
    <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />
    <meta property="og:type" content="${article ? 'article' : 'website'}" />
    <meta property="og:locale" content="zh_HK" />
    <meta property="og:site_name" content="${escapeAttr(SITE_META.fullTitle[DEFAULT_LOCALE])}" />
    <meta property="og:title" content="${escapeAttr(meta.seoTitle)}" />
    <meta property="og:description" content="${escapeAttr(meta.seoDescription)}" />
    <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />
    <meta property="og:image" content="${escapeAttr(meta.ogImage)}" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${escapeAttr(meta.seoTitle)}" />
    <meta name="twitter:description" content="${escapeAttr(meta.seoDescription)}" />
    <meta name="twitter:image" content="${escapeAttr(meta.ogImage)}" />${structuredData}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+SC:wght@500;600;700&family=Noto+Serif+TC:wght@500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="qd-standalone" data-stage="${escapeAttr(meta.key || 'journal')}">
    ${root}
${bodyHtml}
    </div>
    <script type="module" src="/src/${entry}.js"></script>${lumaScript}
  </body>
</html>
`;
}

function writePage(meta, markup, article) {
  const outPath = resolve(rootDir, `.${meta.route}/index.html`);
  mkdirSync(dirname(outPath), { recursive: true });
  const html = buildHtmlDocument(meta, markup, article);
  writeFileSync(outPath, html, 'utf8');
  console.log(`[generate-static-pages] wrote ${meta.route}/index.html`);
  return meta.route;
}

const routes = ['/'];
for (const stageKey of STAGE_ORDER) {
  routes.push(writePage(getStageMeta(stageKey, DEFAULT_LOCALE), renderSubpageMarkup(stageKey, DEFAULT_LOCALE)));
}
const articleIds = JOURNAL_ISSUES.map((issue) => issue.id);
if (new Set(articleIds).size !== articleIds.length || articleIds.some((id) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))) {
  throw new Error('Journal articles must have unique, URL-safe IDs');
}
for (const issue of JOURNAL_ISSUES) {
  routes.push(writePage(getJournalArticleMeta(issue.id, DEFAULT_LOCALE), renderJournalArticle(issue.id, DEFAULT_LOCALE), issue));
}

const locations = routes.map((route) => `  <url><loc>${escapeAttr(SITE_META.baseUrl + route)}</loc></url>`).join('\n');
writeFileSync(resolve(rootDir, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locations}
</urlset>
`);
console.log(`[generate-static-pages] wrote sitemap for ${routes.length} canonical URLs.`);
