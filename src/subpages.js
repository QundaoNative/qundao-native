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
  ECOSYSTEM_DATA,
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

function buildConnectRemark(locale, intentId, refCode) {
  const found =
    CONNECT_DATA.wechatChannel.intents.find((item) => item.id === intentId) ||
    CONNECT_DATA.wechatChannel.intents[0];
  return withRef(t(found.remark, locale), refCode);
}

/* ============================================================================
   ISLAND 01 RENDERER · /manifesto
   ============================================================================ */
function renderManifestoStage(locale) {
  const data = MANIFESTO_DATA;
  const lines = data.manifestoLines[locale] || data.manifestoLines['zh-HK'];

  const manifestoParagraphsHtml = lines
    .map((line, idx) => {
      const cls = idx === lines.length - 1 ? 'qd-manifesto-line is-closing' : 'qd-manifesto-line';
      return `<p class="${cls}">${escapeHtml(line)}</p>`;
    })
    .join('');

  const metricsHtml = data.metrics
    .map(
      (item) => `
        <article class="qd-metric-cell">
          <span class="qd-mono-dim">${escapeHtml(item.code)}</span>
          <strong class="qd-metric-val">${escapeHtml(item.value)}</strong>
          <span class="qd-metric-label">${escapeHtml(t(item.label, locale))}</span>
        </article>
      `
    )
    .join('');

  const areItemsHtml = data.whatWeAre.items
    .map(
      (item) => `
        <li class="qd-contrast-item">
          <span class="qd-mono-signal">${escapeHtml(item.no)}</span>
          <p>${escapeHtml(t(item.text, locale))}</p>
        </li>
      `
    )
    .join('');

  const areNotItemsHtml = data.whatWeAreNot.items
    .map(
      (item) => `
        <li class="qd-contrast-item">
          <span class="qd-mono-dim">${escapeHtml(item.no)}</span>
          <p>${escapeHtml(t(item.text, locale))}</p>
        </li>
      `
    )
    .join('');

  const principlesHtml = data.principles
    .map(
      (p, idx) => `
        <details class="qd-principle-accordion"${idx === 0 ? ' open' : ''}>
          <summary class="qd-principle-summary">
            <div class="qd-principle-head">
              <span class="qd-mono-signal">${escapeHtml(p.no)}</span>
              <h3 class="qd-principle-title">${escapeHtml(t(p.title, locale))}</h3>
            </div>
            <p class="qd-principle-teaser">${escapeHtml(t(p.summary, locale))}</p>
            <span class="qd-accordion-plus" aria-hidden="true">+</span>
          </summary>
          <div class="qd-principle-body">
            <p>${escapeHtml(t(p.detail, locale))}</p>
          </div>
        </details>
      `
    )
    .join('');

  const creatorsHtml = data.creators
    .map((creator) => {
      const imgCls = creator.cropBeigeEdge ? 'qd-portrait-img qd-portrait-jun' : 'qd-portrait-img';
      const tagsHtml = creator.tags
        .map((tg) => `<span class="qd-tag">${escapeHtml(t(tg, locale))}</span>`)
        .join('');
      const linksHtml = creator.links
        .map(
          (lnk) => `
            <a class="qd-text-link" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(t(lnk.label, locale))}
            </a>
          `
        )
        .join('');

      return `
        <article class="qd-curator-card">
          <figure class="qd-portrait-figure">
            <div class="qd-portrait-frame">
              <img class="${imgCls}" src="${escapeHtml(creator.avatar)}" alt="${escapeHtml(t(creator.name, locale))}" loading="lazy" />
            </div>
            <figcaption class="qd-fig-bar">${escapeHtml(creator.figCode)}</figcaption>
          </figure>
          <div class="qd-curator-body">
            <h3 class="qd-curator-name">${escapeHtml(t(creator.name, locale))}</h3>
            <div class="qd-curator-role">${escapeHtml(t(creator.role, locale))}</div>
            <p class="qd-body-text">${escapeHtml(t(creator.bio, locale))}</p>
            <div class="qd-tag-row">${tagsHtml}</div>
            <div class="qd-curator-links">${linksHtml}</div>
          </div>
        </article>
      `;
    })
    .join('');

  return `
    <section class="qd-hero qd-hero-manifesto">
      <div class="qd-hero-top">
        <span class="qd-eyebrow">${escapeHtml(data.eyebrow)}</span>
        <span class="qd-status-pill">
          <i class="qd-signal-dot" aria-hidden="true"></i>
          ${escapeHtml(t(data.statusLabel, locale))}
        </span>
      </div>

      <h1 class="qd-motto-display">${escapeHtml(SITE_META.motto)}</h1>
      <p class="qd-slogan-sub">${escapeHtml(SITE_META.slogan)}</p>

      <div class="qd-manifesto-statement" aria-label="Brand Manifesto">
        <div class="qd-statement-index">
          <span class="qd-mono-dim">STATEMENT · 01</span>
          <span class="qd-mono-dim">${escapeHtml(t(SITE_META.fullTitle, locale))}</span>
        </div>
        <div class="qd-statement-body">
          ${manifestoParagraphsHtml}
        </div>
      </div>

      <div class="qd-metrics-strip" aria-label="Community Signals">
        ${metricsHtml}
      </div>
    </section>

    <section class="qd-section">
      <div class="qd-section-head">
        <span class="qd-eyebrow">${escapeHtml(data.contrastEyebrow)}</span>
        <h2 class="qd-h2">${escapeHtml(t(data.contrastHeading, locale))}</h2>
      </div>

      <div class="qd-contrast-grid">
        <article class="qd-contrast-col qd-contrast-yes">
          <div class="qd-contrast-head">
            <i class="qd-signal-dot" aria-hidden="true"></i>
            <span>${escapeHtml(t(data.whatWeAre.label, locale))}</span>
          </div>
          <ul class="qd-contrast-list">${areItemsHtml}</ul>
          <div class="qd-contrast-axiom">${escapeHtml(t(data.whatWeAre.axiom, locale))}</div>
        </article>

        <article class="qd-contrast-col qd-contrast-no">
          <div class="qd-contrast-head">
            <span class="qd-contrast-dash" aria-hidden="true">—</span>
            <span>${escapeHtml(t(data.whatWeAreNot.label, locale))}</span>
          </div>
          <ul class="qd-contrast-list">${areNotItemsHtml}</ul>
          <div class="qd-contrast-axiom">${escapeHtml(t(data.whatWeAreNot.axiom, locale))}</div>
        </article>
      </div>
    </section>

    <section class="qd-section">
      <div class="qd-section-head">
        <span class="qd-eyebrow">${escapeHtml(data.principlesEyebrow)}</span>
        <h2 class="qd-h2">${escapeHtml(t(data.principlesHeading, locale))}</h2>
      </div>

      <div class="qd-principles-list">
        ${principlesHtml}
      </div>
    </section>

    <section class="qd-section">
      <div class="qd-section-head">
        <span class="qd-eyebrow">${escapeHtml(data.creatorsEyebrow)}</span>
        <h2 class="qd-h2">${escapeHtml(t(data.creatorsHeading, locale))}</h2>
        <p class="qd-section-lead">${escapeHtml(t(data.creatorsLead, locale))}</p>
      </div>

      <div class="qd-curators-grid">
        ${creatorsHtml}
      </div>
    </section>
  `;
}

/* ============================================================================
   ISLAND 02 RENDERER · /field-notes
   ============================================================================ */
function renderFieldNotesStage(locale, activeFilter = 'all') {
  const copy = UI_COPY[locale];
  const data = FIELD_NOTES_DATA;
  const photoMap = new Map(data.photos.map((p) => [p.id, p]));

  const formatsHtml = data.formats
    .map(
      (fmt) => `
        <article class="qd-format-cell">
          <span class="qd-mono-signal">${escapeHtml(fmt.code)}</span>
          <h3 class="qd-format-title">${escapeHtml(t(fmt.title, locale))}</h3>
          <p class="qd-format-desc">${escapeHtml(t(fmt.desc, locale))}</p>
        </article>
      `
    )
    .join('');

  const charterBadgesHtml = data.charter.badges
    .map((b) => `<span class="qd-tag qd-tag-strong">${escapeHtml(t(b, locale))}</span>`)
    .join('');

  const sopBlocksHtml = data.charter.sopBlocks
    .map(
      (blk) => `
        <div class="qd-sop-cell">
          <span class="qd-mono-signal">${escapeHtml(blk.no)}</span>
          <h4>${escapeHtml(t(blk.title, locale))}</h4>
          <p>${escapeHtml(t(blk.body, locale))}</p>
        </div>
      `
    )
    .join('');

  const counts = {
    all: data.editions.length,
    'open-mic': data.editions.filter((e) => e.category === 'open-mic').length,
    workshop: data.editions.filter((e) => e.category === 'workshop').length,
    special: data.editions.filter((e) => e.category === 'special').length,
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

  const editionsHtml = data.editions
    .map((ed) => {
      const photo = ed.photoId ? photoMap.get(ed.photoId) : null;
      const hidden = activeFilter !== 'all' && ed.category !== activeFilter;
      const tagsHtml = ed.tags
        .map((tg) => `<span class="qd-tag">${escapeHtml(t(tg, locale))}</span>`)
        .join('');

      const mediaHtml = photo
        ? `
          <div class="qd-fig-media">
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(t(photo.caption, locale))}" loading="lazy" />
          </div>
          <div class="qd-fig-bar">
            <span>${escapeHtml(ed.fig)}</span>
            <span>${escapeHtml(ed.date)}</span>
          </div>
        `
        : `
          <div class="qd-fig-media qd-specimen-plate">
            <div class="qd-specimen-inner">
              <span class="qd-mono-signal">${escapeHtml(ed.code)}</span>
              <strong>${escapeHtml(ed.vol)}</strong>
              <span class="qd-mono-dim">${escapeHtml(ed.specimenCode || 'ARCHIVAL RECORD')}</span>
            </div>
          </div>
          <div class="qd-fig-bar">
            <span>${escapeHtml(ed.fig)}</span>
            <span>${escapeHtml(ed.date)}</span>
          </div>
        `;

      return `
        <article
          class="qd-fn-card"
          data-category="${escapeHtml(ed.category)}"
          ${hidden ? 'hidden' : ''}
        >
          <button
            type="button"
            class="qd-fn-media-trigger"
            data-open-dossier="${escapeHtml(ed.id)}"
            aria-label="${escapeHtml(`${ed.code} ${t(ed.title, locale)}`)}"
          >
            ${mediaHtml}
          </button>

          <div class="qd-fn-body">
            <div class="qd-fn-meta">
              <span class="qd-code-badge">${escapeHtml(ed.code)}</span>
              <span class="qd-mono-dim">${escapeHtml(t(ed.categoryLabel, locale))}</span>
            </div>
            <h3 class="qd-fn-title">${escapeHtml(t(ed.title, locale))}</h3>
            <p class="qd-body-text">${escapeHtml(t(ed.summary, locale))}</p>
            <div class="qd-tag-row">
              <span class="qd-tag qd-tag-signal">${escapeHtml(t(ed.attendance, locale))}</span>
              ${tagsHtml}
            </div>
            <div class="qd-fn-foot">
              <button
                type="button"
                class="qd-btn qd-btn-outline"
                data-open-dossier="${escapeHtml(ed.id)}"
              >
                ${escapeHtml(copy.openDossier)}
              </button>
              ${
                photo
                  ? `<button type="button" class="qd-text-btn" data-lightbox-id="${escapeHtml(photo.id)}">${escapeHtml(copy.openPhoto)}</button>`
                  : ''
              }
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  const dark = data.vol04Darkroom;
  const legendHtml = dark.privacyLegend
    .map(
      (item) => `
        <div class="qd-privacy-item">
          <span class="qd-privacy-pill is-${escapeHtml(item.tier)}">${escapeHtml(t(item.label, locale))}</span>
          <span class="qd-privacy-note">${escapeHtml(t(item.desc, locale))}</span>
        </div>
      `
    )
    .join('');

  const speakersHtml = dark.speakers
    .map(
      (sp) => `
        <article class="qd-darkroom-card">
          <div class="qd-darkroom-top">
            <span class="qd-mono-signal">${escapeHtml(sp.no)}</span>
            <span class="qd-privacy-pill is-${escapeHtml(sp.privacyLevel)}">${escapeHtml(sp.privacyLevel.toUpperCase())}</span>
          </div>
          <h4 class="qd-darkroom-actor">${escapeHtml(t(sp.actor, locale))}</h4>
          <div class="qd-darkroom-domain">${escapeHtml(sp.domain)}</div>
          <div class="qd-darkroom-project">${escapeHtml(t(sp.project, locale))}</div>
          <p class="qd-darkroom-takeaway">“${escapeHtml(t(sp.takeaway, locale))}”</p>
        </article>
      `
    )
    .join('');

  const contactSheetHtml = data.photos
    .map(
      (photo) => `
        <button
          type="button"
          class="qd-contact-item"
          data-lightbox-id="${escapeHtml(photo.id)}"
          aria-label="${escapeHtml(t(photo.caption, locale))}"
        >
          <div class="qd-contact-img-wrap">
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(t(photo.caption, locale))}" loading="lazy" />
          </div>
          <div class="qd-fig-bar">
            <span>${escapeHtml(photo.fig)}</span>
            <span aria-hidden="true">↗</span>
          </div>
        </button>
      `
    )
    .join('');

  return `
    <section class="qd-hero">
      <div class="qd-hero-top">
        <span class="qd-eyebrow">${escapeHtml(data.eyebrow)}</span>
        <span class="qd-mono-dim">${escapeHtml(t(SITE_META.location, locale))}</span>
      </div>
      <h1 class="qd-h1">${escapeHtml(t(data.title, locale))}</h1>
      <p class="qd-lead">${escapeHtml(t(data.lead, locale))}</p>

      <div class="qd-formats-strip" aria-label="Field Formats">
        ${formatsHtml}
      </div>

      <div class="qd-charter-bar">
        <div class="qd-charter-main">
          <span class="qd-mono-signal">${escapeHtml(data.charter.code)}</span>
          <p>${escapeHtml(t(data.charter.summary, locale))}</p>
        </div>
        <div class="qd-charter-badges">${charterBadgesHtml}</div>
      </div>

      <details class="qd-sop-drawer">
        <summary class="qd-sop-summary">
          <span>${escapeHtml(copy.sopToggle)}</span>
          <span class="qd-accordion-plus" aria-hidden="true">+</span>
        </summary>
        <div class="qd-sop-grid">
          ${sopBlocksHtml}
        </div>
      </details>
    </section>

    <section class="qd-section" aria-label="Event Archive">
      <div class="qd-section-head qd-section-head-row">
        <div>
          <span class="qd-eyebrow">${escapeHtml(data.archiveEyebrow)}</span>
          <h2 class="qd-h2">${escapeHtml(locale === 'en' ? 'Causeway Bay Field Archive' : locale === 'zh-CN' ? '活动现场档案库' : '活動現場檔案庫')}</h2>
        </div>
        <div class="qd-filter-bar" role="group" aria-label="Filter archive">
          ${filtersHtml}
        </div>
      </div>

      <div class="qd-fn-grid" data-editions-grid>
        ${editionsHtml}
      </div>
    </section>

    <section class="qd-darkroom-band" aria-label="Vol.04 Darkroom Archive">
      <div class="qd-container">
        <div class="qd-darkroom-head">
          <span class="qd-eyebrow qd-eyebrow-light">${escapeHtml(dark.eyebrow)}</span>
          <h2 class="qd-h2 qd-h2-light">${escapeHtml(t(dark.title, locale))}</h2>
          <p class="qd-darkroom-desc">${escapeHtml(t(dark.desc, locale))}</p>
          <div class="qd-privacy-legend">${legendHtml}</div>
        </div>
        <div class="qd-darkroom-grid">
          ${speakersHtml}
        </div>
      </div>
    </section>

    <section class="qd-section" aria-label="Contact Sheet">
      <div class="qd-section-head">
        <span class="qd-eyebrow">02.4 / CONTACT SHEET · 04 VERIFIED FRAMES</span>
        <h2 class="qd-h2">${escapeHtml(locale === 'en' ? 'Field Photography Index' : locale === 'zh-CN' ? '现场影展实拍索引' : '現場影展實拍索引')}</h2>
      </div>
      <div class="qd-contact-grid">
        ${contactSheetHtml}
      </div>
    </section>
  `;
}

function renderDossierModalBody(editionId, locale) {
  const copy = UI_COPY[locale];
  const data = FIELD_NOTES_DATA;
  const ed = data.editions.find((item) => item.id === editionId);
  if (!ed) return '';

  const photo = ed.photoId ? data.photos.find((p) => p.id === ed.photoId) : null;
  const cases = ed.useVol04Speakers ? data.vol04Darkroom.speakers : ed.cases || [];

  const galleryHtml = photo
    ? `
      <figure class="qd-dossier-figure">
        <button type="button" class="qd-dossier-photo-btn" data-lightbox-id="${escapeHtml(photo.id)}">
          <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(t(photo.caption, locale))}" />
        </button>
        <figcaption class="qd-fig-bar">
          <span>${escapeHtml(photo.fig)}</span>
          <span>${escapeHtml(t(photo.caption, locale))}</span>
        </figcaption>
      </figure>
    `
    : '';

  const casesRowsHtml = cases
    .map(
      (c) => `
        <tr>
          <td class="qd-td-mono">${escapeHtml(c.no)}</td>
          <td>
            <strong>${escapeHtml(t(c.actor, locale))}</strong>
            <div class="qd-td-sub">${escapeHtml(c.domain)}</div>
          </td>
          <td><span class="qd-privacy-pill is-${escapeHtml(c.privacyLevel)}">${escapeHtml(c.privacyLevel)}</span></td>
          <td>
            <div class="qd-td-project">${escapeHtml(t(c.project, locale))}</div>
            <div class="qd-td-takeaway">${escapeHtml(t(c.takeaway, locale))}</div>
          </td>
        </tr>
      `
    )
    .join('');

  const artifactBtnHtml = ed.artifactLink
    ? `
      <div class="qd-dossier-actions">
        <a class="qd-btn qd-btn-primary" href="${escapeHtml(ed.artifactLink.url)}" target="_blank" rel="noopener noreferrer">
          ${escapeHtml(t(ed.artifactLink.label, locale))}
        </a>
      </div>
    `
    : '';

  return `
    <div class="qd-modal-header">
      <div class="qd-modal-meta">
        <span class="qd-code-badge">${escapeHtml(ed.code)}</span>
        <span class="qd-mono-dim">${escapeHtml(ed.date)} · ${escapeHtml(t(ed.location, locale))} · ${escapeHtml(t(ed.attendance, locale))}</span>
      </div>
      <button type="button" class="qd-modal-close" data-modal-close aria-label="${escapeHtml(copy.close)}">
        <span>${escapeHtml(copy.modalCloseHint)}</span>
        <span aria-hidden="true">✕</span>
      </button>
    </div>

    <div class="qd-modal-scroll">
      <div class="qd-dossier-intro">
        <span class="qd-mono-signal">${escapeHtml(t(ed.categoryLabel, locale))}</span>
        <h2 class="qd-dossier-title">${escapeHtml(t(ed.title, locale))}</h2>
        <p class="qd-lead">${escapeHtml(t(ed.summary, locale))}</p>
      </div>

      ${galleryHtml}

      <div class="qd-dossier-block">
        <span class="qd-eyebrow">FIELD RECAP</span>
        <p class="qd-body-text">${escapeHtml(t(ed.recap, locale))}</p>
      </div>

      ${
        cases.length > 0
          ? `
        <div class="qd-dossier-block">
          <span class="qd-eyebrow">${escapeHtml(locale === 'en' ? 'VERIFIED PARTICIPANT CASES' : locale === 'zh-CN' ? '现场真实实战案例' : '現場真實實戰案例')}</span>
          <div class="qd-table-wrap">
            <table class="qd-dossier-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>${escapeHtml(locale === 'en' ? 'Practitioner' : locale === 'zh-CN' ? '实践者 / 角色' : '實踐者 / 角色')}</th>
                  <th>${escapeHtml(locale === 'en' ? 'Tier' : locale === 'zh-CN' ? '隐私级别' : '隱私級別')}</th>
                  <th>${escapeHtml(locale === 'en' ? 'Case & Key Takeaway' : locale === 'zh-CN' ? '实战项目与方法论' : '實戰項目與方法論')}</th>
                </tr>
              </thead>
              <tbody>
                ${casesRowsHtml}
              </tbody>
            </table>
          </div>
        </div>
      `
          : ''
      }

      ${artifactBtnHtml}
    </div>
  `;
}

/* ============================================================================
   ISLAND 03 RENDERER · /journal (Magazine Editorial Blog)
   ============================================================================ */
function renderJournalStage(locale, activeCategory = 'all') {
  const copy = UI_COPY[locale];
  const feature = JOURNAL_ISSUES.find((i) => i.featured) || JOURNAL_ISSUES[0];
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

  const featureCat = catMap.get(feature.category);

  const featureHtml = feature
    ? `
      <article class="qd-feature-spread">
        <button
          type="button"
          class="qd-feature-media"
          data-open-article="${escapeHtml(feature.id)}"
          aria-label="${escapeHtml(t(feature.title, locale))}"
        >
          <div class="qd-fig-media">
            <img src="${escapeHtml(feature.cover.src)}" alt="${escapeHtml(t(feature.cover.alt, locale))}" />
          </div>
          <div class="qd-fig-bar">
            <span>${escapeHtml(feature.cover.fig)}</span>
            <span>${escapeHtml(feature.issueNo)}</span>
          </div>
        </button>

        <div class="qd-feature-content">
          <div class="qd-feature-meta">
            <span class="qd-code-badge">FEATURE STORY</span>
            <span class="qd-mono-signal">${escapeHtml(featureCat ? t(featureCat.label, locale) : '')}</span>
            <span class="qd-mono-dim">${escapeHtml(feature.date)} · ${escapeHtml(t(feature.readTime, locale))}</span>
          </div>
          <h2 class="qd-feature-title">${escapeHtml(t(feature.title, locale))}</h2>
          <p class="qd-feature-sub">${escapeHtml(t(feature.subtitle, locale))}</p>
          <p class="qd-body-text">${escapeHtml(t(feature.excerpt, locale))}</p>
          <div class="qd-feature-actions">
            <button type="button" class="qd-btn qd-btn-primary" data-open-article="${escapeHtml(feature.id)}">
              ${escapeHtml(copy.readArticle)}
            </button>
            <a class="qd-btn qd-btn-outline" href="/field-notes" data-stage-link="field-notes">
              ${escapeHtml(copy.viewFieldNotes)}
            </a>
          </div>
        </div>
      </article>
    `
    : '';

  const listHtml =
    visibleIssues.length > 0
      ? visibleIssues
          .map((issue) => {
            const cat = catMap.get(issue.category);
            return `
              <article class="qd-journal-row">
                <div class="qd-journal-row-meta">
                  <span class="qd-mono-signal">${escapeHtml(issue.issueNo)}</span>
                  <span class="qd-mono-dim">${escapeHtml(issue.date)}</span>
                  <span class="qd-tag">${escapeHtml(cat ? t(cat.label, locale) : '')}</span>
                </div>
                <div class="qd-journal-row-main">
                  <h3>${escapeHtml(t(issue.title, locale))}</h3>
                  <p>${escapeHtml(t(issue.excerpt, locale))}</p>
                </div>
                <div class="qd-journal-row-action">
                  <span class="qd-mono-dim">${escapeHtml(t(issue.readTime, locale))}</span>
                  <button type="button" class="qd-btn qd-btn-outline" data-open-article="${escapeHtml(issue.id)}">
                    ${escapeHtml(copy.readArticle)}
                  </button>
                </div>
              </article>
            `;
          })
          .join('')
      : `
        <article class="qd-empty-desk">
          <span class="qd-mono-signal">${escapeHtml(t(JOURNAL_META.emptyCategory.code, locale))}</span>
          <h3>${escapeHtml(t(JOURNAL_META.emptyCategory.title, locale))}</h3>
          <p>${escapeHtml(t(JOURNAL_META.emptyCategory.desc, locale))}</p>
          <div class="qd-empty-actions">
            <button type="button" class="qd-btn qd-btn-outline" data-journal-filter="all">
              ${escapeHtml(locale === 'en' ? 'View All Issues' : locale === 'zh-CN' ? '查看全部手记' : '查看全部手記')}
            </button>
            <a class="qd-btn qd-btn-primary" href="/connect" data-stage-link="connect">
              ${escapeHtml(copy.goConnect)}
            </a>
          </div>
        </article>
      `;

  return `
    <section class="qd-hero">
      <div class="qd-hero-top">
        <span class="qd-eyebrow">${escapeHtml(JOURNAL_META.eyebrow)}</span>
        <span class="qd-mono-dim">MAGAZINE ARCHIVE · ISSUE 00</span>
      </div>
      <h1 class="qd-h1">${escapeHtml(t(JOURNAL_META.title, locale))}</h1>
      <p class="qd-lead">${escapeHtml(t(JOURNAL_META.lead, locale))}</p>

      <div class="qd-notice-strip">
        <span class="qd-mono-signal">
          <i class="qd-signal-dot" aria-hidden="true"></i>
          ${escapeHtml(JOURNAL_META.architectureNotice.code)}
        </span>
        <p>${escapeHtml(t(JOURNAL_META.architectureNotice.text, locale))}</p>
      </div>
    </section>

    <section class="qd-section" aria-label="Feature Story">
      ${featureHtml}
    </section>

    <section class="qd-section" aria-label="Editorial Index">
      <div class="qd-section-head qd-section-head-row">
        <div>
          <span class="qd-eyebrow">03.1 / EDITORIAL DESKS</span>
          <h2 class="qd-h2">${escapeHtml(t(JOURNAL_META.indexHeading, locale))}</h2>
        </div>
        <div class="qd-filter-bar" role="group" aria-label="Filter journal categories">
          ${filterBarHtml}
        </div>
      </div>

      <div class="qd-journal-list">
        ${listHtml}
      </div>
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

        <figure class="qd-article-figure qd-article-cover">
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
            ${escapeHtml(copy.backToJournal)}
          </button>
        </footer>
      </article>
    </div>
  `;
}

/* ============================================================================
   ISLAND 04 RENDERER · /ecosystem
   ============================================================================ */
function renderEcosystemStage(locale, refCode = '') {
  const data = ECOSYSTEM_DATA;

  const dimensionsHtml = data.dimensions
    .map(
      (dim) => `
        <article class="qd-eco-card">
          <div class="qd-eco-top">
            <span class="qd-mono-signal">${escapeHtml(dim.no)}</span>
            <span class="qd-mono-dim">${escapeHtml(t(dim.status, locale))}</span>
          </div>
          <h3 class="qd-eco-title">${escapeHtml(t(dim.title, locale))}</h3>
          <p class="qd-body-text">${escapeHtml(t(dim.desc, locale))}</p>
          <div class="qd-eco-slot">
            <span class="qd-slot-cross" aria-hidden="true">+</span>
            <span>${escapeHtml(dim.slotLabel)}</span>
          </div>
        </article>
      `
    )
    .join('');

  const axesHtml = data.matchingAxes
    .map(
      (ax) => `
        <div class="qd-axis-cell">
          <span class="qd-mono-signal">${escapeHtml(ax.code)}</span>
          <strong>${escapeHtml(t(ax.label, locale))}</strong>
          <p>${escapeHtml(t(ax.note, locale))}</p>
        </div>
      `
    )
    .join('');

  const matchingRemark = withRef(t(data.matchingCta.remarkBase, locale), refCode);
  const emailSubject = encodeURIComponent(
    withRef(t(data.matchingCta.emailSubject, locale), refCode)
  );
  const mailtoHref = `mailto:${SITE_META.email}?subject=${emailSubject}`;

  return `
    <section class="qd-hero">
      <div class="qd-hero-top">
        <span class="qd-eyebrow">${escapeHtml(data.eyebrow)}</span>
        <span class="qd-mono-dim">CO-BUILD NETWORK · STANDBY</span>
      </div>
      <h1 class="qd-h1">${escapeHtml(t(data.title, locale))}</h1>
      <p class="qd-lead">${escapeHtml(t(data.lead, locale))}</p>
    </section>

    <section class="qd-section" aria-label="No Logo Without a Story">
      <div class="qd-nologo-banner">
        <span class="qd-eyebrow">${escapeHtml(data.noLogoEyebrow)}</span>
        <h2 class="qd-h2">${escapeHtml(t(data.noLogoHeading, locale))}</h2>
        <p class="qd-nologo-statement">${escapeHtml(t(data.noLogoStatement, locale))}</p>
        <div class="qd-nologo-note">
          <i class="qd-signal-dot" aria-hidden="true"></i>
          <span>${escapeHtml(t(data.noLogoSubnote, locale))}</span>
        </div>
      </div>

      <div class="qd-eco-grid">
        ${dimensionsHtml}
      </div>
    </section>

    <section class="qd-section" aria-label="AI Resonance Matching Preview">
      <article class="qd-matching-lab">
        <div class="qd-matching-head">
          <div class="qd-matching-badge">
            <i class="qd-signal-dot" aria-hidden="true"></i>
            <span>${escapeHtml(data.matchingBadge)}</span>
          </div>
          <span class="qd-mono-dim">LAB PREVIEW · 04 DIMENSIONS</span>
        </div>

        <div class="qd-matching-body">
          <div class="qd-matching-copy">
            <span class="qd-eyebrow">${escapeHtml(data.matchingEyebrow)}</span>
            <h2 class="qd-h2">${escapeHtml(t(data.matchingTitle, locale))}</h2>
            <p class="qd-body-text">${escapeHtml(t(data.matchingDesc, locale))}</p>
            <div class="qd-matching-actions">
              <button
                type="button"
                class="qd-btn qd-btn-primary"
                data-copy-text="${escapeHtml(`${SITE_META.wechatId} (${matchingRemark})`)}"
                data-copy-toast="${escapeHtml(
                  locale === 'en'
                    ? `Copied WeChat & Note: ${SITE_META.wechatId} (${matchingRemark})`
                    : locale === 'zh-CN'
                      ? `已复制微信与备注：${SITE_META.wechatId}（${matchingRemark}）`
                      : `已複製微信與備註：${SITE_META.wechatId}（${matchingRemark}）`
                )}"
              >
                ${escapeHtml(t(data.matchingCta.wechatBtn, locale))}
              </button>
              <a class="qd-btn qd-btn-outline" href="${escapeHtml(mailtoHref)}">
                ${escapeHtml(t(data.matchingCta.emailBtn, locale))}
              </a>
            </div>
            <div class="qd-remark-preview">
              <span class="qd-mono-dim">${escapeHtml(locale === 'en' ? 'WeChat Note:' : locale === 'zh-CN' ? '建议备注：' : '建議備註：')}</span>
              <code>${escapeHtml(`${SITE_META.wechatId} · ${matchingRemark}`)}</code>
            </div>
          </div>

          <div class="qd-axes-grid">
            ${axesHtml}
          </div>
        </div>
      </article>
    </section>

    <section class="qd-section" aria-label="Open Source Entry">
      <div class="qd-oss-bar">
        <div class="qd-oss-copy">
          <span class="qd-eyebrow">${escapeHtml(data.openSourceBar.eyebrow)}</span>
          <h3>${escapeHtml(t(data.openSourceBar.title, locale))}</h3>
          <p>${escapeHtml(t(data.openSourceBar.desc, locale))}</p>
        </div>
        <a
          class="qd-btn qd-btn-outline"
          href="${escapeHtml(SITE_META.githubOrgUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${escapeHtml(data.openSourceBar.cta)}
        </a>
      </div>
    </section>
  `;
}

/* ============================================================================
   ISLAND 05 RENDERER · /connect
   ============================================================================ */
function renderConnectStage(locale, refCode = '', selectedIntent = 'attend') {
  const copy = UI_COPY[locale];
  const data = CONNECT_DATA;
  const remark = buildConnectRemark(locale, selectedIntent, refCode);
  const mailtoSubject = encodeURIComponent(
    withRef(t(data.emailChannel.mailtoSubject, locale), refCode)
  );
  const mailtoHref = `mailto:${data.emailChannel.email}?subject=${mailtoSubject}`;

  const channelsHtml = data.channels
    .map((ch) => {
      let actionHtml = '';
      if (ch.actionType === 'link') {
        actionHtml = `
          <a class="qd-btn qd-btn-outline" href="${escapeHtml(ch.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(t(ch.actionLabel, locale))}
          </a>
        `;
      } else if (ch.actionType === 'link-and-copy') {
        actionHtml = `
          <div class="qd-channel-actions">
            <a class="qd-btn qd-btn-outline" href="${escapeHtml(ch.url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(t(ch.actionLabel, locale))}
            </a>
            <button type="button" class="qd-text-btn" data-copy-text="${escapeHtml(ch.handleCopy)}">
              ${escapeHtml(t(ch.copyLabel, locale))}
            </button>
          </div>
        `;
      } else if (ch.actionType === 'stage') {
        actionHtml = `
          <a class="qd-btn qd-btn-outline" href="${escapeHtml(STAGE_ROUTES[ch.stageTarget])}" data-stage-link="${escapeHtml(ch.stageTarget)}">
            ${escapeHtml(t(ch.actionLabel, locale))}
          </a>
        `;
      }

      return `
        <article class="qd-channel-card">
          <span class="qd-mono-signal">${escapeHtml(ch.no)}</span>
          <h3 class="qd-channel-title">${escapeHtml(t(ch.title, locale))}</h3>
          <div class="qd-channel-handle">${escapeHtml(t(ch.handle, locale))}</div>
          <p class="qd-body-text">${escapeHtml(t(ch.desc, locale))}</p>
          <div class="qd-channel-foot">${actionHtml}</div>
        </article>
      `;
    })
    .join('');

  const intentsHtml = data.wechatChannel.intents
    .map((intent) => {
      const active = intent.id === selectedIntent;
      return `
        <button
          type="button"
          class="qd-intent-btn${active ? ' is-active' : ''}"
          data-connect-intent="${escapeHtml(intent.id)}"
          aria-pressed="${active ? 'true' : 'false'}"
        >
          ${escapeHtml(t(intent.label, locale))}
        </button>
      `;
    })
    .join('');

  return `
    <section class="qd-hero">
      <div class="qd-hero-top">
        <span class="qd-eyebrow">${escapeHtml(data.eyebrow)}</span>
        <span class="qd-mono-dim">${escapeHtml(SITE_META.coordinates)}</span>
      </div>
      <h1 class="qd-h1">${escapeHtml(t(data.title, locale))}</h1>
      <p class="qd-lead">${escapeHtml(t(data.lead, locale))}</p>
      ${
        refCode
          ? `<div class="qd-ref-strip" data-ref-banner><i class="qd-signal-dot" aria-hidden="true"></i><span>${escapeHtml(copy.refDetected)}</span><code>?ref=${escapeHtml(refCode)}</code></div>`
          : `<div class="qd-ref-strip" data-ref-banner hidden></div>`
      }
    </section>

    <section class="qd-section" aria-label="Official Social Matrix">
      <div class="qd-section-head">
        <span class="qd-eyebrow">${escapeHtml(data.matrixEyebrow)}</span>
        <h2 class="qd-h2">${escapeHtml(locale === 'en' ? 'Official Channels' : locale === 'zh-CN' ? '官方入口矩阵' : '官方入口矩陣')}</h2>
      </div>
      <div class="qd-channels-grid">
        ${channelsHtml}
      </div>
    </section>

    <section class="qd-section" aria-label="Direct Contact">
      <div class="qd-section-head">
        <span class="qd-eyebrow">${escapeHtml(data.directEyebrow)}</span>
        <h2 class="qd-h2">${escapeHtml(locale === 'en' ? 'Registration & Direct Contact' : locale === 'zh-CN' ? '报名与直接联络' : '報名與直接聯絡')}</h2>
      </div>

      <div class="qd-contact-dual">
        <article class="qd-contact-panel qd-contact-primary">
          <span class="qd-mono-signal">${escapeHtml(data.wechatChannel.code)}</span>
          <h3 class="qd-contact-title">${escapeHtml(t(data.wechatChannel.title, locale))}</h3>
          <p class="qd-body-text">${escapeHtml(t(data.wechatChannel.desc, locale))}</p>

          <div class="qd-intent-group" role="group" aria-label="Contact intent">
            ${intentsHtml}
          </div>

          <div class="qd-credential-box">
            <div class="qd-credential-row">
              <span class="qd-mono-dim">WECHAT ID</span>
              <strong>${escapeHtml(SITE_META.wechatId)}</strong>
            </div>
            <div class="qd-credential-row">
              <span class="qd-mono-dim">${escapeHtml(locale === 'en' ? 'NOTE' : locale === 'zh-CN' ? '建议备注' : '建議備註')}</span>
              <code data-connect-remark>${escapeHtml(remark)}</code>
            </div>
          </div>

          <div class="qd-contact-actions">
            <button
              type="button"
              class="qd-btn qd-btn-primary"
              data-copy-text="${escapeHtml(SITE_META.wechatId)}"
              data-copy-toast="${escapeHtml(
                locale === 'en'
                  ? `Copied ${SITE_META.wechatId} · Note: ${remark}`
                  : locale === 'zh-CN'
                    ? `已复制微信 ${SITE_META.wechatId} · 建议备注「${remark}」`
                    : `已複製微信 ${SITE_META.wechatId} · 建議備註「${remark}」`
              )}"
              data-connect-wechat-btn
            >
              ${escapeHtml(copy.copyWechat)}
            </button>
            <button
              type="button"
              class="qd-btn qd-btn-outline"
              data-copy-text="${escapeHtml(remark)}"
              data-connect-remark-btn
            >
              ${escapeHtml(copy.copyRemark)}
            </button>
          </div>
        </article>

        <article class="qd-contact-panel">
          <span class="qd-mono-dim">${escapeHtml(data.emailChannel.code)}</span>
          <h3 class="qd-contact-title">${escapeHtml(t(data.emailChannel.title, locale))}</h3>
          <p class="qd-body-text">${escapeHtml(t(data.emailChannel.desc, locale))}</p>

          <div class="qd-credential-box">
            <div class="qd-credential-row">
              <span class="qd-mono-dim">EMAIL</span>
              <strong>${escapeHtml(data.emailChannel.email)}</strong>
            </div>
          </div>

          <div class="qd-contact-actions">
            <a class="qd-btn qd-btn-primary" href="${escapeHtml(mailtoHref)}">
              ${escapeHtml(copy.sendEmail)}
            </a>
            <button
              type="button"
              class="qd-btn qd-btn-outline"
              data-copy-text="${escapeHtml(data.emailChannel.email)}"
            >
              ${escapeHtml(copy.copyEmail)}
            </button>
          </div>
        </article>
      </div>
    </section>

    <section class="qd-closing-stage" aria-label="Brand Closing Statement">
      <div class="qd-container">
        <span class="qd-eyebrow qd-eyebrow-light">${escapeHtml(data.closingStage.eyebrow)}</span>
        <p class="qd-closing-motto">${escapeHtml(data.closingStage.motto)}</p>
        <p class="qd-closing-slogan">${escapeHtml(data.closingStage.slogan)}</p>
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
    case 'ecosystem':
      return renderEcosystemStage(locale, state.refCode || '');
    case 'connect':
      return renderConnectStage(locale, state.refCode || '', state.connectIntent || 'attend');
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
        <div class="qd-main-inner">
          ${mainHtml}
        </div>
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

      <div class="qd-modal" data-content-modal role="dialog" aria-modal="true" aria-label="Detail Reader" hidden>
        <div class="qd-modal-backdrop" data-modal-close></div>
        <div class="qd-modal-sheet" data-modal-content></div>
      </div>

      <div class="qd-lightbox" data-lightbox role="dialog" aria-modal="true" aria-label="Photo Preview" hidden>
        <div class="qd-lightbox-backdrop" data-lightbox-close></div>
        <div class="qd-lightbox-dialog">
          <div class="qd-lightbox-bar">
            <span class="qd-mono-light" data-lightbox-fig></span>
            <div class="qd-lightbox-controls">
              <button type="button" class="qd-lb-btn" data-lightbox-prev aria-label="${escapeHtml(copy.prev)}">←</button>
              <button type="button" class="qd-lb-btn" data-lightbox-next aria-label="${escapeHtml(copy.next)}">→</button>
              <button type="button" class="qd-lb-btn qd-lb-close" data-lightbox-close aria-label="${escapeHtml(copy.close)}">${escapeHtml(copy.close)} ✕</button>
            </div>
          </div>
          <figure class="qd-lightbox-figure">
            <img alt="" data-lightbox-img />
            <figcaption data-lightbox-caption></figcaption>
          </figure>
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
  let selectedConnectIntent = 'attend';
  let activeDossierId = null;
  let activeArticleId = null;
  let activeLightboxIndex = -1;
  let toastTimer = null;
  let unmounted = false;

  const visitedStages = markStageVisited(key);
  const refCode = getReferralCode();
  const photos = FIELD_NOTES_DATA.photos;

  function syncDialogFlag() {
    if (activeLightboxIndex >= 0 || activeDossierId || activeArticleId) {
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

    if (activeDossierId) {
      sheet.innerHTML = renderDossierModalBody(activeDossierId, activeLocale);
      modal.hidden = false;
    } else if (activeArticleId) {
      sheet.innerHTML = renderArticleModalBody(activeArticleId, activeLocale);
      modal.hidden = false;
    } else {
      modal.hidden = true;
      sheet.innerHTML = '';
    }
    syncDialogFlag();
  }

  function closeModal() {
    activeDossierId = null;
    activeArticleId = null;
    updateModalView();
  }

  function updateLightboxView() {
    const lb = containerEl.querySelector('[data-lightbox]');
    if (!lb) return;
    if (activeLightboxIndex < 0 || activeLightboxIndex >= photos.length) {
      lb.hidden = true;
      syncDialogFlag();
      return;
    }
    const photo = photos[activeLightboxIndex];
    const imgEl = lb.querySelector('[data-lightbox-img]');
    const capEl = lb.querySelector('[data-lightbox-caption]');
    const figEl = lb.querySelector('[data-lightbox-fig]');
    if (imgEl) {
      imgEl.src = photo.src;
      imgEl.alt = t(photo.caption, activeLocale);
    }
    if (capEl) {
      capEl.textContent = t(photo.caption, activeLocale);
    }
    if (figEl) {
      figEl.textContent = `${photo.fig} · (${activeLightboxIndex + 1}/${photos.length})`;
    }
    lb.hidden = false;
    syncDialogFlag();
  }

  function closeLightbox() {
    activeLightboxIndex = -1;
    updateLightboxView();
  }

  function render() {
    if (unmounted) return;
    containerEl.innerHTML = renderSubpageMarkup(key, activeLocale, {
      visitedStages,
      filter: activeFilter,
      journalCategory: activeJournalCategory,
      refCode,
      connectIntent: selectedConnectIntent,
    });
    if (activeDossierId || activeArticleId) {
      updateModalView();
    }
    if (activeLightboxIndex >= 0) {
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

    // 4. Field Notes filter
    const filterBtn = target.closest('[data-filter]');
    if (filterBtn) {
      activeFilter = filterBtn.getAttribute('data-filter') || 'all';
      containerEl.querySelectorAll('[data-filter]').forEach((btn) => {
        const active = btn.getAttribute('data-filter') === activeFilter;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      containerEl.querySelectorAll('[data-editions-grid] [data-category]').forEach((card) => {
        const cat = card.getAttribute('data-category');
        card.hidden = activeFilter !== 'all' && cat !== activeFilter;
      });
      return;
    }

    // 5. Journal category filter
    const journalFilterBtn = target.closest('[data-journal-filter]');
    if (journalFilterBtn) {
      activeJournalCategory = journalFilterBtn.getAttribute('data-journal-filter') || 'all';
      render();
      return;
    }

    // 6. Open Field Note Dossier modal
    const dossierTrigger = target.closest('[data-open-dossier]');
    if (dossierTrigger) {
      activeArticleId = null;
      activeDossierId = dossierTrigger.getAttribute('data-open-dossier');
      updateModalView();
      return;
    }

    // 7. Open Journal Article reader modal
    const articleTrigger = target.closest('[data-open-article]');
    if (articleTrigger) {
      activeDossierId = null;
      activeArticleId = articleTrigger.getAttribute('data-open-article');
      updateModalView();
      return;
    }

    // 8. Close content modal
    if (target.closest('[data-modal-close]')) {
      closeModal();
      return;
    }

    // 9. Lightbox triggers & controls
    const lbTrigger = target.closest('[data-lightbox-id]');
    if (lbTrigger) {
      const photoId = lbTrigger.getAttribute('data-lightbox-id');
      const idx = photos.findIndex((p) => p.id === photoId);
      if (idx >= 0) {
        activeLightboxIndex = idx;
        updateLightboxView();
      }
      return;
    }

    if (target.closest('[data-lightbox-close]')) {
      closeLightbox();
      return;
    }

    if (target.closest('[data-lightbox-prev]')) {
      activeLightboxIndex = (activeLightboxIndex - 1 + photos.length) % photos.length;
      updateLightboxView();
      return;
    }

    if (target.closest('[data-lightbox-next]')) {
      activeLightboxIndex = (activeLightboxIndex + 1) % photos.length;
      updateLightboxView();
      return;
    }

    // 10. Connect intent selector
    const intentBtn = target.closest('[data-connect-intent]');
    if (intentBtn) {
      selectedConnectIntent = intentBtn.getAttribute('data-connect-intent') || 'attend';
      const nextRemark = buildConnectRemark(activeLocale, selectedConnectIntent, refCode);
      containerEl.querySelectorAll('[data-connect-intent]').forEach((btn) => {
        const active = btn.getAttribute('data-connect-intent') === selectedConnectIntent;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      const remarkEl = containerEl.querySelector('[data-connect-remark]');
      if (remarkEl) remarkEl.textContent = nextRemark;
      const remarkBtn = containerEl.querySelector('[data-connect-remark-btn]');
      if (remarkBtn) remarkBtn.setAttribute('data-copy-text', nextRemark);
      const wechatBtn = containerEl.querySelector('[data-connect-wechat-btn]');
      if (wechatBtn) {
        const toastMsg =
          activeLocale === 'en'
            ? `Copied ${SITE_META.wechatId} · Note: ${nextRemark}`
            : activeLocale === 'zh-CN'
              ? `已复制微信 ${SITE_META.wechatId} · 建议备注「${nextRemark}」`
              : `已複製微信 ${SITE_META.wechatId} · 建議備註「${nextRemark}」`;
        wechatBtn.setAttribute('data-copy-toast', toastMsg);
      }
      return;
    }

    // 11. Copy to clipboard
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
    if (activeLightboxIndex >= 0) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        activeLightboxIndex = (activeLightboxIndex - 1 + photos.length) % photos.length;
        updateLightboxView();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        activeLightboxIndex = (activeLightboxIndex + 1) % photos.length;
        updateLightboxView();
      }
      return;
    }

    if (activeDossierId || activeArticleId) {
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
