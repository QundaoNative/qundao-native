import {
  LOCALE_ORDER,
  LOCALE_LABELS,
  SITE_META,
  STAGE_ORDER,
  STAGE_ROUTES,
  STAGES,
  UI_COPY,
  MANIFESTO_DATA,
  FIELD_NOTES_DATA,
  QR_SVG_DATA,
  CONNECT_DATA,
} from './data/siteData.js';
import { JOURNAL_CATEGORIES, JOURNAL_META, JOURNAL_ISSUES } from './data/journalData.js';

export { STAGE_ORDER, STAGE_ROUTES, LOCALE_ORDER };

const LOCALE_STORAGE_KEY = 'qundao-locale';
const VISITED_STORAGE_KEY = 'qundao-visited-stages';
const REF_STORAGE_KEY = 'qundao-ref';

let currentLocaleCache = 'zh-HK';

function isBrowser() {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

function normalizeLocale(loc) {
  if (loc === 'en') return 'en';
  if (loc === 'zh-CN' || loc === 'zh-Hans' || loc === 'zh-SG') return 'zh-CN';
  if (loc === 'zh-HK' || loc === 'zh-TW' || loc === 'zh-Hant' || loc === 'zh') return 'zh-HK';
  return 'zh-HK';
}

function normalizeStageKey(stageKey) {
  return STAGE_ORDER.includes(stageKey) ? stageKey : 'manifesto';
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function t(field, locale) {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[locale] ?? field['zh-HK'] ?? field['zh-CN'] ?? field.en ?? '';
}

export function getLocale() {
  if (!isBrowser()) return currentLocaleCache;
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get('lang');
    if (fromUrl && LOCALE_ORDER.includes(normalizeLocale(fromUrl))) {
      const normalized = normalizeLocale(fromUrl);
      currentLocaleCache = normalized;
      window.localStorage.setItem(LOCALE_STORAGE_KEY, normalized);
      return normalized;
    }
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved) {
      const normalized = normalizeLocale(saved);
      currentLocaleCache = normalized;
      return normalized;
    }
  } catch {
    // ignore storage errors
  }
  return currentLocaleCache;
}

export function setLocale(loc) {
  const normalized = normalizeLocale(loc);
  currentLocaleCache = normalized;
  if (isBrowser()) {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, normalized);
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
      }
    } catch {
      // ignore storage/history errors
    }
    document.documentElement.lang = normalized;
    try {
      window.dispatchEvent(new CustomEvent('qundao:locale-change', { detail: { locale: normalized } }));
    } catch {
      // ignore event errors
    }
  }
  return normalized;
}

export function getStageMeta(stageKey, locale = 'zh-HK') {
  const key = normalizeStageKey(stageKey);
  const loc = normalizeLocale(locale);
  const stage = STAGES[key];
  return {
    key: stage.key,
    no: stage.no,
    route: stage.route,
    en: stage.en,
    eyebrow: stage.eyebrow,
    name: t(stage.name, loc),
    navLabel: t(stage.navLabel, loc),
    subtitle: t(stage.subtitle, loc),
    seoTitle: t(stage.seo.title, loc),
    seoDescription: t(stage.seo.description, loc),
    ogImage: stage.seo.ogImage,
  };
}

function readVisitedStages() {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(VISITED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => STAGE_ORDER.includes(item)) : [];
  } catch {
    return [];
  }
}

function markStageVisited(stageKey) {
  if (!isBrowser()) return [];
  const key = normalizeStageKey(stageKey);
  const visited = readVisitedStages();
  if (!visited.includes(key)) {
    visited.push(key);
    try {
      window.localStorage.setItem(VISITED_STORAGE_KEY, JSON.stringify(visited));
    } catch {
      // ignore storage errors
    }
  }
  return visited;
}

export function getReferralCode() {
  if (!isBrowser()) return '';
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = (params.get('ref') || '').trim();
    if (fromUrl) {
      if (/^[A-Za-z0-9_-]{1,40}$/.test(fromUrl)) {
        window.sessionStorage.setItem(REF_STORAGE_KEY, fromUrl);
        return fromUrl;
      }
      return '';
    }
    const stored = (window.sessionStorage.getItem(REF_STORAGE_KEY) || '').trim();
    return /^[A-Za-z0-9_-]{1,40}$/.test(stored) ? stored : '';
  } catch {
    return '';
  }
}

function withRef(baseText, refCode) {
  return refCode ? `${baseText} [ref:${refCode}]` : baseText;
}

/* ============================================================================
   ISLAND 01 RENDERER · /manifesto (High-Density Above-the-Fold Split)
   ============================================================================ */
function renderManifestoStage(locale) {
  const data = MANIFESTO_DATA;
  const lines = data.manifestoLines[locale] || data.manifestoLines['zh-HK'];

  const manifestoLinesHtml = lines
    .map((line, idx) => {
      const cls = idx === lines.length - 1 ? 'qd-m-line is-closing' : 'qd-m-line';
      return `<p class="${cls}">${escapeHtml(line)}</p>`;
    })
    .join('');

  const metricsHtml = data.metrics
    .map(
      (item) => `
        <div class="qd-m-metric">
          <strong>${escapeHtml(t(item.value, locale))}</strong>
          <span>${escapeHtml(t(item.label, locale))}</span>
        </div>
      `
    )
    .join('');

  const areItemsHtml = data.whatWeAre.items
    .map((item) => `<li>${escapeHtml(t(item, locale))}</li>`)
    .join('');

  const areNotItemsHtml = data.whatWeAreNot.items
    .map((item) => `<li>${escapeHtml(t(item, locale))}</li>`)
    .join('');

  const creatorsHtml = data.creators
    .map((creator) => {
      const imgCls = creator.cropBeigeEdge ? 'qd-c-avatar qd-portrait-jun' : 'qd-c-avatar';
      const linksHtml = creator.links
        .map(
          (lnk) => `
            <a class="qd-inline-link" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(t(lnk.label, locale))}
            </a>
          `
        )
        .join('');

      return `
        <article class="qd-c-card">
          <div class="qd-c-head">
            <div class="qd-c-frame">
              <img class="${imgCls}" src="${escapeHtml(creator.avatar)}" alt="${escapeHtml(t(creator.name, locale))}" loading="lazy" />
            </div>
            <div class="qd-c-id">
              <span class="qd-mono-dim">${escapeHtml(creator.code)}</span>
              <h3>${escapeHtml(t(creator.name, locale))}</h3>
              <div class="qd-c-role">${escapeHtml(t(creator.role, locale))}</div>
            </div>
          </div>
          <p class="qd-c-bio">${escapeHtml(t(creator.bio, locale))}</p>
          <div class="qd-c-links">${linksHtml}</div>
        </article>
      `;
    })
    .join('');

  const principlesHtml = data.principles
    .map(
      (p) => `
        <article class="qd-p-cell">
          <div class="qd-p-head">
            <span class="qd-mono-signal">${escapeHtml(p.no)}</span>
            <h3>${escapeHtml(t(p.title, locale))}</h3>
          </div>
          <p>${escapeHtml(t(p.desc, locale))}</p>
        </article>
      `
    )
    .join('');

  return `
    <section class="qd-band qd-manifesto-hero" aria-label="Brand Manifesto">
      <div class="qd-manifesto-split">
        <div class="qd-manifesto-left">
          <span class="qd-eyebrow">${escapeHtml(data.eyebrow)}</span>
          <h1 class="qd-motto-display">${escapeHtml(SITE_META.motto)}</h1>
          <p class="qd-slogan-line">${escapeHtml(SITE_META.slogan)}</p>
          <div class="qd-m-metrics" aria-label="Key Signals">
            ${metricsHtml}
          </div>
        </div>

        <div class="qd-manifesto-right">
          <div class="qd-m-statement-bar">
            <span class="qd-mono-dim">${escapeHtml(t(SITE_META.fullTitle, locale))}</span>
            <span class="qd-mono-dim">${escapeHtml(SITE_META.coordinates)}</span>
          </div>
          <div class="qd-m-statement-body">
            ${manifestoLinesHtml}
          </div>
        </div>
      </div>
    </section>

    <section class="qd-band" aria-label="Positioning">
      <div class="qd-contrast-grid">
        <article class="qd-contrast-col is-yes">
          <h2 class="qd-contrast-title">
            <i class="qd-signal-dot" aria-hidden="true"></i>
            ${escapeHtml(t(data.whatWeAre.label, locale))}
          </h2>
          <ul class="qd-contrast-list">${areItemsHtml}</ul>
        </article>
        <article class="qd-contrast-col is-no">
          <h2 class="qd-contrast-title">
            <span class="qd-dash" aria-hidden="true">—</span>
            ${escapeHtml(t(data.whatWeAreNot.label, locale))}
          </h2>
          <ul class="qd-contrast-list">${areNotItemsHtml}</ul>
        </article>
      </div>
    </section>

    <section class="qd-band" aria-label="Curators & Co-Creators">
      <div class="qd-band-head">
        <h2 class="qd-h2">${escapeHtml(t(data.creatorsHeading, locale))}</h2>
        <span class="qd-mono-dim">03 · HONG KONG</span>
      </div>
      <div class="qd-c-grid">
        ${creatorsHtml}
      </div>
    </section>

    <section class="qd-band qd-band-last" aria-label="Core Principles">
      <div class="qd-band-head">
        <h2 class="qd-h2">${escapeHtml(t(data.principlesHeading, locale))}</h2>
        <span class="qd-mono-dim">01 — 03</span>
      </div>
      <div class="qd-p-grid">
        ${principlesHtml}
      </div>
    </section>
  `;
}

/* ============================================================================
   ISLAND 02 RENDERER · /field-notes (2 Real Tracks + High-Density 3-Col Gallery)
   ============================================================================ */
function renderFieldNotesStage(locale, activeFilter = 'all') {
  const data = FIELD_NOTES_DATA;

  const counts = {
    all: data.editions.length,
    'ai-night-club': data.editions.filter((e) => e.track === 'ai-night-club').length,
    workshop: data.editions.filter((e) => e.track === 'workshop').length,
  };

  const filtersHtml = data.filters
    .map((f) => {
      const active = activeFilter === f.id;
      return `
        <button
          type="button"
          class="qd-filter-btn${active ? ' is-active' : ''}"
          data-filter="${escapeHtml(f.id)}"
          aria-pressed="${active ? 'true' : 'false'}"
        >
          <span>${escapeHtml(t(f.label, locale))}</span>
          <span class="qd-filter-num">(${counts[f.id] ?? 0})</span>
        </button>
      `;
    })
    .join('');

  const cardsHtml = data.editions
    .map((ed) => {
      const hidden = activeFilter !== 'all' && ed.track !== activeFilter;
      const isWorkshop = ed.track === 'workshop';
      return `
        <article
          class="qd-g-card"
          data-track="${escapeHtml(ed.track)}"
          ${hidden ? 'hidden' : ''}
        >
          <button
            type="button"
            class="qd-g-trigger"
            data-open-gallery="${escapeHtml(ed.id)}"
            aria-label="${escapeHtml(`${ed.vol} ${t(ed.title, locale)}`)}"
          >
            <div class="qd-g-media">
              <img src="${escapeHtml(ed.photo)}" alt="${escapeHtml(`${ed.vol} ${t(ed.title, locale)}`)}" loading="lazy" />
              <span class="qd-g-badge${isWorkshop ? ' is-workshop' : ''}">
                ${escapeHtml(ed.vol)} · ${escapeHtml(t(ed.trackLabel, locale))}
              </span>
            </div>
            <div class="qd-g-body">
              <div class="qd-g-meta">
                <span>${escapeHtml(ed.date)} · ${escapeHtml(t(ed.location, locale))}</span>
                <span class="qd-g-stat">${escapeHtml(t(ed.attendance, locale))}</span>
              </div>
              <h2 class="qd-g-title">${escapeHtml(t(ed.title, locale))}</h2>
              <p class="qd-g-summary">${escapeHtml(t(ed.summary, locale))}</p>
            </div>
          </button>
        </article>
      `;
    })
    .join('');

  return `
    <section class="qd-compact-top">
      <div class="qd-top-bar-row">
        <div class="qd-top-title-group">
          <h1 class="qd-h1-compact">${escapeHtml(t(data.title, locale))}</h1>
          <span class="qd-mono-dim">${escapeHtml(t(data.subtitle, locale))}</span>
        </div>
        <div class="qd-filter-bar" role="group" aria-label="Filter events">
          ${filtersHtml}
        </div>
      </div>
    </section>

    <section class="qd-band qd-band-last qd-gallery-wrap" aria-label="Event Gallery">
      <div class="qd-g-grid" data-gallery-grid>
        ${cardsHtml}
      </div>
    </section>
  `;
}

/* ============================================================================
   ISLAND 03 RENDERER · /journal (Claude / Anthropic Articles Index Style)
   ============================================================================ */
function renderJournalStage(locale, activeCategory = 'all') {
  const catMap = new Map(JOURNAL_CATEGORIES.map((c) => [c.id, c]));

  const counts = {};
  for (const cat of JOURNAL_CATEGORIES) {
    counts[cat.id] =
      cat.id === 'all'
        ? JOURNAL_ISSUES.length
        : JOURNAL_ISSUES.filter((issue) => issue.category === cat.id).length;
  }

  const filterBarHtml = JOURNAL_CATEGORIES.map((cat) => {
    const active = activeCategory === cat.id;
    return `
      <button
        type="button"
        class="qd-filter-btn${active ? ' is-active' : ''}"
        data-journal-filter="${escapeHtml(cat.id)}"
        aria-pressed="${active ? 'true' : 'false'}"
      >
        <span>${escapeHtml(t(cat.label, locale))}</span>
        <span class="qd-filter-num">(${counts[cat.id] ?? 0})</span>
      </button>
    `;
  }).join('');

  const visibleIssues =
    activeCategory === 'all'
      ? JOURNAL_ISSUES
      : JOURNAL_ISSUES.filter((issue) => issue.category === activeCategory);

  const listHtml =
    visibleIssues.length > 0
      ? visibleIssues
          .map((issue) => {
            const cat = catMap.get(issue.category);
            return `
              <button
                type="button"
                class="qd-a-row"
                data-open-article="${escapeHtml(issue.id)}"
              >
                <div class="qd-a-meta">
                  <time class="qd-a-date">${escapeHtml(issue.date)}</time>
                  <span class="qd-a-cat">${escapeHtml(cat ? t(cat.label, locale) : '')}</span>
                </div>
                <div class="qd-a-main">
                  <h2 class="qd-a-title">${escapeHtml(t(issue.title, locale))}</h2>
                  <p class="qd-a-excerpt">${escapeHtml(t(issue.excerpt, locale))}</p>
                </div>
                <div class="qd-a-read">
                  <span>${escapeHtml(t(issue.readTime, locale))}</span>
                  <span class="qd-a-arrow" aria-hidden="true">→</span>
                </div>
              </button>
            `;
          })
          .join('')
      : `
        <div class="qd-a-empty">
          <span>${escapeHtml(t(JOURNAL_META.emptyLine, locale))}</span>
          <button type="button" class="qd-inline-btn" data-journal-filter="all">
            ${escapeHtml(locale === 'en' ? 'Show All' : '查看全部')}
          </button>
        </div>
      `;

  return `
    <section class="qd-compact-top">
      <div class="qd-top-bar-row">
        <div class="qd-top-title-group is-stacked">
          <h1 class="qd-h1-compact">${escapeHtml(t(JOURNAL_META.title, locale))}</h1>
          <p class="qd-top-sub">${escapeHtml(t(JOURNAL_META.subtitle, locale))}</p>
        </div>
        <div class="qd-filter-bar" role="group" aria-label="Filter articles">
          ${filterBarHtml}
        </div>
      </div>
    </section>

    <section class="qd-band qd-band-last qd-articles-wrap" aria-label="Articles List">
      <div class="qd-a-list">
        ${listHtml}
      </div>
      <p class="qd-a-colophon">
        <i class="qd-signal-dot" aria-hidden="true"></i>
        <span>${escapeHtml(t(JOURNAL_META.colophon, locale))}</span>
      </p>
    </section>
  `;
}

function renderArticleModalBody(articleId, locale) {
  const copy = UI_COPY[locale];
  const issue = JOURNAL_ISSUES.find((item) => item.id === articleId);
  if (!issue) return '';

  const cat = JOURNAL_CATEGORIES.find((c) => c.id === issue.category);

  const blocksHtml = issue.blocks
    .map((blk) => {
      if (blk.type === 'heading') {
        return `<h3 class="qd-article-h3">${escapeHtml(t(blk.text, locale))}</h3>`;
      }
      if (blk.type === 'figure') {
        return `
          <figure class="qd-article-figure">
            <img src="${escapeHtml(blk.src)}" alt="${escapeHtml(t(blk.caption, locale))}" />
            <figcaption class="qd-fig-bar">
              <span>${escapeHtml(blk.fig)}</span>
              <span>${escapeHtml(t(blk.caption, locale))}</span>
            </figcaption>
          </figure>
        `;
      }
      if (blk.type === 'quote') {
        return `
          <blockquote class="qd-article-quote">
            <p>“${escapeHtml(t(blk.text, locale))}”</p>
            <cite>— ${escapeHtml(t(blk.cite, locale))}</cite>
          </blockquote>
        `;
      }
      if (blk.type === 'callout') {
        return `
          <aside class="qd-article-callout">
            <span class="qd-mono-signal">${escapeHtml(t(blk.label, locale))}</span>
            <p>${escapeHtml(t(blk.text, locale))}</p>
          </aside>
        `;
      }
      return `<p class="qd-article-p">${escapeHtml(t(blk.text, locale))}</p>`;
    })
    .join('');

  return `
    <div class="qd-modal-header">
      <div class="qd-modal-meta">
        <span class="qd-code-badge">${escapeHtml(issue.issueNo)}</span>
        <span class="qd-mono-dim">${escapeHtml(cat ? t(cat.label, locale) : '')} · ${escapeHtml(issue.date)} · ${escapeHtml(t(issue.readTime, locale))}</span>
      </div>
      <button type="button" class="qd-modal-close" data-modal-close aria-label="${escapeHtml(copy.close)}">
        <span>${escapeHtml(copy.modalCloseHint)}</span>
        <span aria-hidden="true">✕</span>
      </button>
    </div>

    <div class="qd-modal-scroll">
      <article class="qd-article-reader">
        <header class="qd-article-header">
          <div class="qd-mono-signal">${escapeHtml(t(issue.author, locale))}</div>
          <h2 class="qd-article-title">${escapeHtml(t(issue.title, locale))}</h2>
          <p class="qd-article-subtitle">${escapeHtml(t(issue.subtitle, locale))}</p>
        </header>

        <figure class="qd-article-figure">
          <img src="${escapeHtml(issue.cover.src)}" alt="${escapeHtml(t(issue.cover.alt, locale))}" />
          <figcaption class="qd-fig-bar">
            <span>${escapeHtml(issue.cover.fig)}</span>
            <span>${escapeHtml(issue.date)}</span>
          </figcaption>
        </figure>

        <div class="qd-article-pullquote">
          <p>${escapeHtml(t(issue.pullQuote.text, locale))}</p>
          <span>${escapeHtml(t(issue.pullQuote.attribution, locale))}</span>
        </div>

        <div class="qd-article-body">
          ${blocksHtml}
        </div>

        <footer class="qd-article-footer">
          <a
            class="qd-btn qd-btn-primary"
            href="${escapeHtml(STAGE_ROUTES[issue.relatedStage] || '/field-notes')}"
            data-stage-link="${escapeHtml(issue.relatedStage || 'field-notes')}"
          >
            ${escapeHtml(t(issue.relatedLabel, locale))}
          </a>
          <button type="button" class="qd-btn qd-btn-outline" data-modal-close>
            ${escapeHtml(copy.backToArticles)}
          </button>
        </footer>
      </article>
    </div>
  `;
}

/* ============================================================================
   ISLAND 04 RENDERER · /connect (Single-Screen Minimalist Contact + 4 QR Cards)
   ============================================================================ */
function renderQrGraphic(card) {
  if (card.qrType === 'svg') {
    const qr = QR_SVG_DATA[card.qrKey];
    if (qr) {
      const vb = `-1 -1 ${qr.size + 2} ${qr.size + 2}`;
      return `
        <div class="qd-qr-box is-scannable">
          <svg
            class="qd-qr-svg"
            viewBox="${vb}"
            role="img"
            aria-label="${escapeHtml(card.id)} QR code"
            shape-rendering="crispEdges"
          >
            <rect x="-1" y="-1" width="${qr.size + 2}" height="${qr.size + 2}" fill="#ffffff" />
            <path d="${qr.path}" fill="#0d0d0d" />
          </svg>
        </div>
      `;
    }
  }

  return `
    <div class="qd-qr-box is-plate" aria-label="${escapeHtml(`${card.plateTag} ${card.plateCode}`)}">
      <svg class="qd-qr-plate-corners" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M8 8h22v22H8zM12 12v14h14V12zM16 16h6v6h-6z" fill="#0d0d0d" />
        <path d="M90 8h22v22H90zM94 12v14h14V12zM98 16h6v6h-6z" fill="#0d0d0d" />
        <path d="M8 90h22v22H8zM12 94v14h14V94zM16 98h6v6h-6z" fill="#0d0d0d" />
        <rect x="94" y="94" width="14" height="14" fill="none" stroke="#e85d3f" stroke-width="2.5" />
        <rect x="99" y="99" width="4" height="4" fill="#e85d3f" />
      </svg>
      <div class="qd-qr-plate-center">
        <span class="qd-qr-plate-tag">${escapeHtml(card.plateTag)}</span>
        <strong class="qd-qr-plate-code">${escapeHtml(card.plateCode)}</strong>
      </div>
    </div>
  `;
}

function renderConnectStage(locale, refCode = '') {
  const copy = UI_COPY[locale];
  const data = CONNECT_DATA;
  const direct = data.direct;

  const mailtoSubject = encodeURIComponent(
    withRef(t(direct.mailtoSubject, locale), refCode)
  );
  const mailtoHref = `mailto:${direct.emailValue}?subject=${mailtoSubject}`;

  const wechatToast = refCode
    ? locale === 'en'
      ? `Copied ${direct.wechatValue} · Ref: ${refCode}`
      : locale === 'zh-CN'
        ? `已复制微信号 ${direct.wechatValue}（来源备注 ref:${refCode}）`
        : `已複製微信號 ${direct.wechatValue}（來源備註 ref:${refCode}）`
    : `${copy.copied}: ${direct.wechatValue}`;

  const qrCardsHtml = data.qrCards
    .map((card) => {
      let actionHtml = '';
      if (card.actionType === 'copy') {
        actionHtml = `
          <button
            type="button"
            class="qd-btn qd-btn-outline qd-btn-sm qd-btn-full"
            data-copy-text="${escapeHtml(card.copyValue)}"
            data-copy-toast="${escapeHtml(wechatToast)}"
          >
            ${escapeHtml(t(card.actionLabel, locale))}
          </button>
        `;
      } else if (card.actionType === 'link') {
        actionHtml = `
          <a
            class="qd-btn qd-btn-outline qd-btn-sm qd-btn-full"
            href="${escapeHtml(card.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${escapeHtml(t(card.actionLabel, locale))}
          </a>
        `;
      } else if (card.actionType === 'copy-and-link') {
        actionHtml = `
          <div class="qd-qr-btn-pair">
            <button
              type="button"
              class="qd-btn qd-btn-outline qd-btn-sm"
              data-copy-text="${escapeHtml(card.copyValue)}"
            >
              ${escapeHtml(t(card.actionLabel, locale))}
            </button>
            <a
              class="qd-btn qd-btn-outline qd-btn-sm qd-btn-icon"
              href="${escapeHtml(card.url)}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="${escapeHtml(t(card.title, locale))}"
            >
              ${escapeHtml(card.linkLabel)}
            </a>
          </div>
        `;
      } else if (card.actionType === 'stage') {
        actionHtml = `
          <a
            class="qd-btn qd-btn-outline qd-btn-sm qd-btn-full"
            href="${escapeHtml(STAGE_ROUTES[card.stageTarget])}"
            data-stage-link="${escapeHtml(card.stageTarget)}"
          >
            ${escapeHtml(t(card.actionLabel, locale))}
          </a>
        `;
      }

      return `
        <article class="qd-qr-card">
          <div class="qd-qr-head">
            <span class="qd-mono-signal">${escapeHtml(card.no)}</span>
            <h3>${escapeHtml(t(card.title, locale))}</h3>
          </div>
          ${renderQrGraphic(card)}
          <div class="qd-qr-caption">${escapeHtml(t(card.caption, locale))}</div>
          <div class="qd-qr-foot">${actionHtml}</div>
        </article>
      `;
    })
    .join('');

  return `
    <section class="qd-compact-top">
      <div class="qd-top-bar-row">
        <div class="qd-top-title-group">
          <h1 class="qd-h1-compact">${escapeHtml(t(data.title, locale))}</h1>
          <span class="qd-top-sub-inline">${escapeHtml(t(data.subtitle, locale))}</span>
        </div>
        ${
          refCode
            ? `<div class="qd-ref-pill"><i class="qd-signal-dot" aria-hidden="true"></i><span>${escapeHtml(copy.refLabel)}</span><code>ref:${escapeHtml(refCode)}</code></div>`
            : `<span class="qd-mono-dim">${escapeHtml(SITE_META.coordinates)}</span>`
        }
      </div>
    </section>

    <section class="qd-band qd-connect-wrap" aria-label="Direct Contact and QR Channels">
      <div class="qd-direct-strip">
        <div class="qd-direct-card">
          <div class="qd-direct-info">
            <span class="qd-mono-dim">${escapeHtml(t(direct.wechatLabel, locale))}</span>
            <div class="qd-direct-val-row">
              <strong>${escapeHtml(direct.wechatValue)}</strong>
              ${refCode ? `<code class="qd-ref-tag">[ref:${escapeHtml(refCode)}]</code>` : ''}
            </div>
          </div>
          <div class="qd-direct-actions">
            <button
              type="button"
              class="qd-btn qd-btn-primary qd-btn-sm"
              data-copy-text="${escapeHtml(direct.wechatValue)}"
              data-copy-toast="${escapeHtml(wechatToast)}"
            >
              ${escapeHtml(copy.copyWechat)}
            </button>
          </div>
        </div>

        <div class="qd-direct-card">
          <div class="qd-direct-info">
            <span class="qd-mono-dim">${escapeHtml(t(direct.emailLabel, locale))}</span>
            <div class="qd-direct-val-row">
              <strong>${escapeHtml(direct.emailValue)}</strong>
            </div>
          </div>
          <div class="qd-direct-actions">
            <button
              type="button"
              class="qd-btn qd-btn-outline qd-btn-sm"
              data-copy-text="${escapeHtml(direct.emailValue)}"
            >
              ${escapeHtml(copy.copyEmail)}
            </button>
            <a class="qd-btn qd-btn-primary qd-btn-sm" href="${escapeHtml(mailtoHref)}">
              ${escapeHtml(copy.sendEmail)}
            </a>
          </div>
        </div>
      </div>

      <div class="qd-qr-grid">
        ${qrCardsHtml}
      </div>

      <div class="qd-connect-closing">
        <span class="qd-connect-motto">${escapeHtml(SITE_META.motto)}</span>
        <span class="qd-mono-dim">${escapeHtml(SITE_META.slogan)}</span>
      </div>
    </section>
  `;
}

function renderStageContent(stageKey, locale, state = {}) {
  switch (stageKey) {
    case 'manifesto':
      return renderManifestoStage(locale);
    case 'field-notes':
      return renderFieldNotesStage(locale, state.filter || 'all');
    case 'journal':
      return renderJournalStage(locale, state.journalCategory || 'all');
    case 'connect':
      return renderConnectStage(locale, state.refCode || '');
    default:
      return renderManifestoStage(locale);
  }
}

export function renderSubpageMarkup(stageKey, locale = 'zh-HK', options = {}) {
  const key = normalizeStageKey(stageKey);
  const loc = normalizeLocale(locale);
  const copy = UI_COPY[loc];
  const visited = Array.isArray(options.visitedStages) ? options.visitedStages : [];

  const currentIndex = STAGE_ORDER.indexOf(key);
  const prevKey = STAGE_ORDER[(currentIndex - 1 + STAGE_ORDER.length) % STAGE_ORDER.length];
  const nextKey = STAGE_ORDER[(currentIndex + 1) % STAGE_ORDER.length];
  const prevMeta = getStageMeta(prevKey, loc);
  const nextMeta = getStageMeta(nextKey, loc);

  const navItemsHtml = STAGE_ORDER.map((itemKey) => {
    const item = getStageMeta(itemKey, loc);
    const isActive = itemKey === key;
    const isVisited = visited.includes(itemKey);
    return `
      <a
        class="qd-nav-link${isActive ? ' is-active' : ''}${isVisited ? ' is-visited' : ''}"
        href="${escapeHtml(item.route)}"
        data-stage-link="${escapeHtml(itemKey)}"
        ${isActive ? 'aria-current="page"' : ''}
      >
        <span class="qd-nav-no">${escapeHtml(item.no)}</span>
        <span class="qd-nav-label">${escapeHtml(item.navLabel)}</span>
      </a>
    `;
  }).join('');

  const localeBtnsHtml = LOCALE_ORDER.map((code) => {
    const isActive = code === loc;
    return `
      <button
        type="button"
        class="qd-locale-btn${isActive ? ' is-active' : ''}"
        data-set-locale="${escapeHtml(code)}"
        aria-pressed="${isActive ? 'true' : 'false'}"
      >${escapeHtml(LOCALE_LABELS[code])}</button>
    `;
  }).join('<span class="qd-locale-sep" aria-hidden="true">|</span>');

  const mainHtml = renderStageContent(key, loc, options);

  return `
    <div class="qd-subpage" data-stage="${escapeHtml(key)}" data-locale="${escapeHtml(loc)}">
      <header class="qd-topbar">
        <div class="qd-topbar-inner">
          <div class="qd-topbar-left">
            <button type="button" class="qd-back-btn" data-back-to-map>
              <span aria-hidden="true">←</span>
              <span class="qd-back-full">${escapeHtml(copy.backToMap)}</span>
              <span class="qd-back-short">${escapeHtml(copy.backShort)}</span>
            </button>
          </div>

          <nav class="qd-topbar-nav" aria-label="Archipelago islands">
            ${navItemsHtml}
          </nav>

          <div class="qd-topbar-right">
            <div class="qd-locale-switch" role="group" aria-label="${escapeHtml(copy.localeLabel)}">
              ${localeBtnsHtml}
            </div>
          </div>
        </div>

        <nav class="qd-mobile-nav" aria-label="Archipelago islands mobile">
          ${navItemsHtml}
        </nav>
      </header>

      <main class="qd-main">
        ${mainHtml}
      </main>

      <nav class="qd-stage-pager" aria-label="Island pagination">
        <div class="qd-container qd-pager-inner">
          <a class="qd-pager-link" href="${escapeHtml(prevMeta.route)}" data-stage-link="${escapeHtml(prevKey)}">
            <span class="qd-mono-dim">← ${escapeHtml(copy.prevIsland)}</span>
            <strong>${escapeHtml(prevMeta.no)} · ${escapeHtml(prevMeta.name)}</strong>
          </a>
          <button type="button" class="qd-pager-map" data-back-to-map>
            <span>${escapeHtml(copy.backToMap)}</span>
          </button>
          <a class="qd-pager-link is-next" href="${escapeHtml(nextMeta.route)}" data-stage-link="${escapeHtml(nextKey)}">
            <span class="qd-mono-dim">${escapeHtml(copy.nextIsland)} →</span>
            <strong>${escapeHtml(nextMeta.no)} · ${escapeHtml(nextMeta.name)}</strong>
          </a>
        </div>
      </nav>

      <footer class="qd-footer">
        <div class="qd-container qd-footer-inner">
          <div class="qd-footer-brand">
            <strong>${escapeHtml(t(SITE_META.fullTitle, loc))}</strong>
            <span>${escapeHtml(SITE_META.slogan)}</span>
          </div>
          <div class="qd-footer-meta">
            <span>${escapeHtml(SITE_META.coordinates)}</span>
            <a href="${escapeHtml(SITE_META.githubOrgUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="mailto:${escapeHtml(SITE_META.email)}">${escapeHtml(SITE_META.email)}</a>
          </div>
        </div>
      </footer>

      <div class="qd-toast" data-toast role="status" aria-live="polite" hidden></div>

      <div class="qd-modal" data-content-modal role="dialog" aria-modal="true" aria-label="Article Reader" hidden>
        <div class="qd-modal-backdrop" data-modal-close></div>
        <div class="qd-modal-sheet" data-modal-content></div>
      </div>

      <div class="qd-lightbox" data-lightbox role="dialog" aria-modal="true" aria-label="Gallery Detail" hidden>
        <div class="qd-lightbox-backdrop" data-lightbox-close></div>
        <div class="qd-lightbox-dialog">
          <div class="qd-lightbox-bar">
            <span class="qd-mono-light" data-lightbox-meta></span>
            <div class="qd-lightbox-controls">
              <button type="button" class="qd-lb-btn" data-lightbox-prev aria-label="${escapeHtml(copy.prev)}">←</button>
              <button type="button" class="qd-lb-btn" data-lightbox-next aria-label="${escapeHtml(copy.next)}">→</button>
              <button type="button" class="qd-lb-btn qd-lb-close" data-lightbox-close aria-label="${escapeHtml(copy.close)}">${escapeHtml(copy.close)} ✕</button>
            </div>
          </div>
          <div class="qd-lightbox-body">
            <div class="qd-lightbox-media">
              <img alt="" data-lightbox-img />
            </div>
            <div class="qd-lightbox-info">
              <div class="qd-lightbox-top">
                <span class="qd-g-badge" data-lightbox-badge></span>
                <span class="qd-mono-light-dim" data-lightbox-attendance></span>
              </div>
              <h3 class="qd-lightbox-title" data-lightbox-title></h3>
              <p class="qd-lightbox-desc" data-lightbox-desc></p>
              <a class="qd-lb-link" data-lightbox-link target="_blank" rel="noopener noreferrer" hidden></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

async function copyToClipboard(text) {
  if (!isBrowser()) return false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function mountSubpage(containerEl, stageKey, options = {}) {
  if (!containerEl) return { unmount() {} };

  const key = normalizeStageKey(stageKey);
  let activeLocale = normalizeLocale(options.locale || getLocale());
  setLocale(activeLocale);

  let activeFilter = 'all';
  let activeJournalCategory = 'all';
  let activeArticleId = null;
  let activeGalleryId = null;
  let toastTimer = null;
  let unmounted = false;

  const visitedStages = markStageVisited(key);
  const refCode = getReferralCode();

  function getVisibleEditions() {
    if (activeFilter === 'all') return FIELD_NOTES_DATA.editions;
    return FIELD_NOTES_DATA.editions.filter((ed) => ed.track === activeFilter);
  }

  function syncDialogFlag() {
    if (activeGalleryId || activeArticleId) {
      document.documentElement.dataset.lightboxOpen = 'true';
    } else {
      delete document.documentElement.dataset.lightboxOpen;
    }
  }

  function showToast(message) {
    const toastEl = containerEl.querySelector('[data-toast]');
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    toastEl.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
      toastEl.hidden = true;
    }, 2400);
  }

  function updateModalView() {
    const modal = containerEl.querySelector('[data-content-modal]');
    const sheet = containerEl.querySelector('[data-modal-content]');
    if (!modal || !sheet) return;

    if (activeArticleId) {
      sheet.innerHTML = renderArticleModalBody(activeArticleId, activeLocale);
      modal.hidden = false;
    } else {
      modal.hidden = true;
      sheet.innerHTML = '';
    }
    syncDialogFlag();
  }

  function closeModal() {
    activeArticleId = null;
    updateModalView();
  }

  function updateLightboxView() {
    const lb = containerEl.querySelector('[data-lightbox]');
    if (!lb) return;
    const pool = getVisibleEditions();
    const idx = pool.findIndex((ed) => ed.id === activeGalleryId);
    if (idx < 0) {
      lb.hidden = true;
      activeGalleryId = null;
      syncDialogFlag();
      return;
    }

    const ed = pool[idx];
    const metaEl = lb.querySelector('[data-lightbox-meta]');
    const imgEl = lb.querySelector('[data-lightbox-img]');
    const badgeEl = lb.querySelector('[data-lightbox-badge]');
    const attEl = lb.querySelector('[data-lightbox-attendance]');
    const titleEl = lb.querySelector('[data-lightbox-title]');
    const descEl = lb.querySelector('[data-lightbox-desc]');
    const linkEl = lb.querySelector('[data-lightbox-link]');

    if (metaEl) {
      metaEl.textContent = `${ed.date} · ${t(ed.location, activeLocale)} · (${idx + 1}/${pool.length})`;
    }
    if (imgEl) {
      imgEl.src = ed.photo;
      imgEl.alt = `${ed.vol} ${t(ed.title, activeLocale)}`;
    }
    if (badgeEl) {
      badgeEl.textContent = `${ed.vol} · ${t(ed.trackLabel, activeLocale)}`;
      badgeEl.classList.toggle('is-workshop', ed.track === 'workshop');
    }
    if (attEl) {
      attEl.textContent = t(ed.attendance, activeLocale);
    }
    if (titleEl) {
      titleEl.textContent = t(ed.title, activeLocale);
    }
    if (descEl) {
      descEl.textContent = t(ed.detail || ed.summary, activeLocale);
    }
    if (linkEl) {
      if (ed.link && ed.link.url) {
        linkEl.href = ed.link.url;
        linkEl.textContent = t(ed.link.label, activeLocale);
        linkEl.hidden = false;
      } else {
        linkEl.hidden = true;
        linkEl.removeAttribute('href');
        linkEl.textContent = '';
      }
    }

    lb.hidden = false;
    syncDialogFlag();
  }

  function stepLightbox(delta) {
    const pool = getVisibleEditions();
    if (pool.length === 0) return;
    const currentIdx = pool.findIndex((ed) => ed.id === activeGalleryId);
    const nextIdx = (currentIdx + delta + pool.length) % pool.length;
    activeGalleryId = pool[nextIdx].id;
    updateLightboxView();
  }

  function closeLightbox() {
    activeGalleryId = null;
    updateLightboxView();
  }

  function render() {
    if (unmounted) return;
    containerEl.innerHTML = renderSubpageMarkup(key, activeLocale, {
      visitedStages,
      filter: activeFilter,
      journalCategory: activeJournalCategory,
      refCode,
    });
    if (activeArticleId) {
      updateModalView();
    }
    if (activeGalleryId) {
      updateLightboxView();
    }
  }

  function handleClick(event) {
    const target = event.target;
    if (!(target instanceof Element)) return;

    // 1. Back to map
    const backBtn = target.closest('[data-back-to-map]');
    if (backBtn) {
      event.preventDefault();
      closeLightbox();
      closeModal();
      if (typeof options.onBackToMap === 'function') {
        options.onBackToMap(event);
      } else {
        window.location.href = refCode ? `/?ref=${encodeURIComponent(refCode)}` : '/';
      }
      return;
    }

    // 2. Navigate to another stage
    const stageLink = target.closest('[data-stage-link]');
    if (stageLink) {
      const nextStage = stageLink.getAttribute('data-stage-link');
      if (nextStage && STAGE_ORDER.includes(nextStage)) {
        closeLightbox();
        closeModal();
        if (nextStage === key) {
          event.preventDefault();
          return;
        }
        if (typeof options.onNavigateStage === 'function') {
          event.preventDefault();
          options.onNavigateStage(nextStage, event);
          return;
        }
      }
    }

    // 3. Trilingual locale switcher
    const localeBtn = target.closest('[data-set-locale]');
    if (localeBtn) {
      const nextLoc = normalizeLocale(localeBtn.getAttribute('data-set-locale'));
      if (nextLoc !== activeLocale) {
        activeLocale = setLocale(nextLoc);
        render();
        if (typeof options.onLocaleChange === 'function') {
          options.onLocaleChange(activeLocale);
        }
      }
      return;
    }

    // 4. Field Notes gallery track filter
    const filterBtn = target.closest('[data-filter]');
    if (filterBtn) {
      activeFilter = filterBtn.getAttribute('data-filter') || 'all';
      containerEl.querySelectorAll('[data-filter]').forEach((btn) => {
        const active = btn.getAttribute('data-filter') === activeFilter;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      containerEl.querySelectorAll('[data-gallery-grid] [data-track]').forEach((card) => {
        const track = card.getAttribute('data-track');
        card.hidden = activeFilter !== 'all' && track !== activeFilter;
      });
      return;
    }

    // 5. Articles category filter
    const journalFilterBtn = target.closest('[data-journal-filter]');
    if (journalFilterBtn) {
      activeJournalCategory = journalFilterBtn.getAttribute('data-journal-filter') || 'all';
      render();
      return;
    }

    // 6. Open Gallery Detail Lightbox
    const galleryTrigger = target.closest('[data-open-gallery]');
    if (galleryTrigger) {
      activeArticleId = null;
      activeGalleryId = galleryTrigger.getAttribute('data-open-gallery');
      updateLightboxView();
      return;
    }

    // 7. Open Article reader modal
    const articleTrigger = target.closest('[data-open-article]');
    if (articleTrigger) {
      activeGalleryId = null;
      activeArticleId = articleTrigger.getAttribute('data-open-article');
      updateModalView();
      return;
    }

    // 8. Close article modal
    if (target.closest('[data-modal-close]')) {
      closeModal();
      return;
    }

    // 9. Gallery Lightbox controls
    if (target.closest('[data-lightbox-close]')) {
      closeLightbox();
      return;
    }

    if (target.closest('[data-lightbox-prev]')) {
      stepLightbox(-1);
      return;
    }

    if (target.closest('[data-lightbox-next]')) {
      stepLightbox(1);
      return;
    }

    // 10. Copy to clipboard
    const copyBtn = target.closest('[data-copy-text]');
    if (copyBtn) {
      const textToCopy = copyBtn.getAttribute('data-copy-text') || '';
      const customToast = copyBtn.getAttribute('data-copy-toast');
      copyToClipboard(textToCopy).then((ok) => {
        if (ok) {
          showToast(customToast || `${UI_COPY[activeLocale].copied}: ${textToCopy}`);
        }
      });
    }
  }

  function handleKeydown(event) {
    if (activeGalleryId) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      }
      return;
    }

    if (activeArticleId) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeModal();
      }
    }
  }

  render();
  containerEl.addEventListener('click', handleClick);
  window.addEventListener('keydown', handleKeydown, true);

  return {
    unmount() {
      unmounted = true;
      if (toastTimer) window.clearTimeout(toastTimer);
      delete document.documentElement.dataset.lightboxOpen;
      containerEl.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleKeydown, true);
      containerEl.innerHTML = '';
    },
  };
}
