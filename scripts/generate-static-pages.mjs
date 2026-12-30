import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_META, STAGE_ORDER } from '../src/data/siteData.js';
import { getStageMeta, renderSubpageMarkup } from '../src/subpages.js';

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

function buildHtmlDocument(stageKey) {
  const meta = getStageMeta(stageKey, DEFAULT_LOCALE);
  const canonicalUrl = `${SITE_META.baseUrl}${meta.route}`;
  const bodyHtml = renderSubpageMarkup(stageKey, DEFAULT_LOCALE);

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
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${escapeAttr(SITE_META.fullTitle[DEFAULT_LOCALE])}" />
    <meta property="og:title" content="${escapeAttr(meta.seoTitle)}" />
    <meta property="og:description" content="${escapeAttr(meta.seoDescription)}" />
    <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />
    <meta property="og:image" content="${escapeAttr(meta.ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(meta.seoTitle)}" />
    <meta name="twitter:description" content="${escapeAttr(meta.seoDescription)}" />
    <meta name="twitter:image" content="${escapeAttr(meta.ogImage)}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+SC:wght@500;600;700&family=Noto+Serif+TC:wght@500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="qd-standalone" data-stage="${escapeAttr(stageKey)}">
    <div id="subpage-root" class="subpage-root" data-stage="${escapeAttr(stageKey)}">
${bodyHtml}
    </div>
    <script type="module" src="/src/subpage-entry.js"></script>
  </body>
</html>
`;
}

let generated = 0;
for (const stageKey of STAGE_ORDER) {
  const outPath = resolve(rootDir, stageKey, 'index.html');
  mkdirSync(dirname(outPath), { recursive: true });
  const html = buildHtmlDocument(stageKey);
  writeFileSync(outPath, html, 'utf8');
  generated += 1;
  console.log(
    `[generate-static-pages] wrote ${stageKey}/index.html (${Buffer.byteLength(html, 'utf8')} bytes, lang=${DEFAULT_LOCALE})`
  );
}

console.log(`[generate-static-pages] done: ${generated} static subpages generated.`);
