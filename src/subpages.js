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
import {
  EVENTS_CALENDAR_META,
  LUMA_CHECKOUT_SCRIPT_ID,
  LUMA_CHECKOUT_SCRIPT_SRC,
  UPCOMING_EVENTS,
} from './data/upcomingEvents.js';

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
   ISLAND 01 RENDERER · /manifesto (Linear /readme Dark Open Letter · PR-006 v6)
   ============================================================================ */
function renderRichSegments(segments) {
  return segments
    .map((seg) =>
      seg.hi
        ? `<strong class="qd-lm-hi">${escapeHtml(seg.text)}</strong>`
        : escapeHtml(seg.text)
    )
    .join('');
}

function renderManifestoStage(locale) {
  const data = MANIFESTO_DATA;
  const mottoLinesHtml = data.mottoLines
    .map((line) => `<span class="qd-lm-motto-line">${escapeHtml(line)}</span>`)
    .join('');

  const manifestoParas = data.manifestoParagraphs[locale] || data.manifestoParagraphs['zh-HK'];
  const manifestoHtml = manifestoParas
    .map((segments, idx) => {
      const cls = idx === manifestoParas.length - 1 ? 'qd-lm-p is-closing' : 'qd-lm-p';
      return `<p class="${cls}">${renderRichSegments(segments)}</p>`;
    })
    .join('');

  const ruleParas = data.quietRulesParagraphs[locale] || data.quietRulesParagraphs['zh-HK'];
  const rulesHtml = ruleParas
    .map((segments) => `<p class="qd-lm-p">${renderRichSegments(segments)}</p>`)
    .join('');

  const signaturesHtml = data.signatures
    .map((sig) => {
      const imgCls = sig.cropBeigeEdge ? 'qd-lm-avatar-img qd-portrait-jun' : 'qd-lm-avatar-img';
      const linkHtml = sig.link
        ? `<a class="qd-lm-sig-link" href="${escapeHtml(sig.link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t(sig.link.label, locale))}</a>`
        : '';

      return `
        <li class="qd-lm-sig">
          <div class="qd-lm-avatar">
            <img class="${imgCls}" src="${escapeHtml(sig.avatar)}" alt="${escapeHtml(t(sig.name, locale))}" loading="lazy" />
          </div>
          <div class="qd-lm-sig-copy">
            <div class="qd-lm-sig-head">
              <strong class="qd-lm-sig-name">${escapeHtml(t(sig.name, locale))}</strong>
              ${linkHtml}
            </div>
            <p class="qd-lm-sig-bio">${escapeHtml(t(sig.bio, locale))}</p>
          </div>
        </li>
      `;
    })
    .join('');

  return `
    <div class="qd-lm-canvas">
      <div class="qd-lm-grid">
        <aside class="qd-lm-rail" aria-label="Qundao Campfire Crest">
          <div class="qd-lm-totem-wrap">
            <div class="qd-lm-aura" aria-hidden="true"></div>
            <div class="qd-lm-chart-grid" aria-hidden="true"></div>
            <img
              class="qd-lm-crest"
              src="/images/qundao-logo-h.svg"
              alt="${escapeHtml(t(SITE_META.fullTitle, locale))}"
              width="240"
              height="240"
              loading="eager"
            />
          </div>
          <span class="qd-lm-coord">${escapeHtml(data.coordinates)}</span>
        </aside>

        <article class="qd-lm-letter" aria-label="Open Letter Manifesto">
          <header class="qd-lm-opening">
            <h1 class="qd-lm-title">${mottoLinesHtml}</h1>
            <p class="qd-lm-sub">${escapeHtml(SITE_META.slogan)}</p>
          </header>

          <section class="qd-lm-section" aria-label="Manifesto">
            ${manifestoHtml}
          </section>

          <hr class="qd-lm-rule" />

          <section class="qd-lm-section" aria-label="${escapeHtml(t(data.quietRulesHeading, locale))}">
            <h2 class="qd-lm-h2">${escapeHtml(t(data.quietRulesHeading, locale))}</h2>
            ${rulesHtml}
          </section>

          <hr class="qd-lm-rule" />

          <footer class="qd-lm-colophon" aria-label="Colophon">
            <p class="qd-lm-colophon-lead">${escapeHtml(t(data.colophonLead, locale))}</p>
            <ul class="qd-lm-sigs">
              ${signaturesHtml}
            </ul>
          </footer>
        </article>
      </div>
    </div>
  `;
}

/* ============================================================================
   ISLAND 02 RENDERER · /field-notes (Upcoming Events Calendar + Past Wall 2+3)
   ============================================================================ */
function renderUpcomingCalendarSection(locale) {
  if (!Array.isArray(UPCOMING_EVENTS) || UPCOMING_EVENTS.length === 0) {
    return '';
  }

  const meta = EVENTS_CALENDAR_META;
  const labels = meta.labels;
  const countFn = meta.countLabel[locale] || meta.countLabel['zh-HK'];
  const countText = typeof countFn === 'function' ? countFn(UPCOMING_EVENTS.length) : String(UPCOMING_EVENTS.length);

  const cardsHtml = UPCOMING_EVENTS.map((ev) => {
    const agendaHtml = (ev.agenda || [])
      .map(
        (slot) =>
          `<span class="qd-cal-slot"><code>${escapeHtml(slot.time)}</code><span>${escapeHtml(t(slot.label, locale))}</span></span>`
      )
      .join('');

    const speakersHtml = (ev.speakers || [])
      .map((sp, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        return `
          <li class="qd-cal-speaker">
            <span class="qd-cal-speaker-no">${escapeHtml(num)}</span>
            <span class="qd-cal-speaker-text"><strong>${escapeHtml(t(sp.name, locale))}</strong><span class="qd-cal-sep" aria-hidden="true">｜</span><span>${escapeHtml(t(sp.topic, locale))}</span></span>
          </li>
        `;
      })
      .join('');

    const priceText = t(ev.price, locale);
    const capacityText = t(ev.capacityDisplay, locale);
    const admissionText = [priceText, capacityText].filter(Boolean).join(' · ');

    return `
      <article id="upcoming-${escapeHtml(ev.id)}" class="qd-cal-card" data-event-id="${escapeHtml(ev.id)}">
        <div class="qd-cal-poster">
          <img
            src="${escapeHtml(ev.cover?.src || '')}"
            alt="${escapeHtml(t(ev.cover?.alt, locale) || t(ev.title, locale))}"
            width="1080"
            height="1080"
            loading="eager"
          />
        </div>

        <div class="qd-cal-body">
          <div class="qd-cal-kicker">
            <span class="qd-cal-track">
              <i class="qd-signal-dot" aria-hidden="true"></i>
              <span>${escapeHtml(ev.vol)} · ${escapeHtml(t(ev.trackLabel, locale))}</span>
            </span>
            <time class="qd-cal-date-chip" datetime="${escapeHtml(ev.startIso || ev.date)}">${escapeHtml(t(ev.dateDisplay, locale))}</time>
          </div>

          <h3 class="qd-cal-title">${escapeHtml(t(ev.title, locale))}</h3>

          <dl class="qd-cal-facts">
            <div class="qd-cal-fact">
              <dt>${escapeHtml(t(labels.dateTime, locale))}</dt>
              <dd>${escapeHtml(t(ev.timeDisplay, locale))}</dd>
            </div>
            <div class="qd-cal-fact">
              <dt>${escapeHtml(t(labels.venue, locale))}</dt>
              <dd>${escapeHtml(t(ev.venue, locale))}</dd>
            </div>
            <div class="qd-cal-fact">
              <dt>${escapeHtml(t(labels.admission, locale))}</dt>
              <dd class="qd-cal-admission">${escapeHtml(admissionText)}</dd>
            </div>
            ${
              agendaHtml
                ? `<div class="qd-cal-fact">
              <dt>${escapeHtml(t(labels.agenda, locale))}</dt>
              <dd class="qd-cal-agenda">${agendaHtml}</dd>
            </div>`
                : ''
            }
          </dl>

          ${
            speakersHtml
              ? `<div class="qd-cal-speakers">
            <div class="qd-cal-speakers-head">${escapeHtml(t(labels.speakers, locale))}</div>
            <ul class="qd-cal-speaker-list">
              ${speakersHtml}
            </ul>
          </div>`
              : ''
          }

          <div class="qd-cal-foot">
            <div class="qd-cal-actions">
              <a
                href="${escapeHtml(ev.lumaUrl)}"
                class="luma-checkout--button qd-cal-cta"
                data-luma-action="checkout"
                data-luma-event-id="${escapeHtml(ev.lumaEventId)}"
              >${escapeHtml(t(labels.registerCta, locale))}</a>
              <a
                class="qd-btn qd-btn-outline qd-cal-ext"
                href="${escapeHtml(ev.lumaUrl)}"
                target="_blank"
                rel="noopener noreferrer"
              >${escapeHtml(t(labels.viewOnLuma, locale))}</a>
            </div>
            ${ev.registrationNote ? `<p class="qd-cal-note">${escapeHtml(t(ev.registrationNote, locale))}</p>` : ''}
          </div>
        </div>
      </article>
    `;
  }).join('');

  return `
    <section id="events-calendar" class="qd-band qd-cal-band" aria-labelledby="events-calendar-heading">
      <div class="qd-band-head qd-cal-head">
        <div class="qd-cal-head-title">
          <i class="qd-signal-dot" aria-hidden="true"></i>
          <h2 id="events-calendar-heading" class="qd-h2">${escapeHtml(t(meta.title, locale))}</h2>
        </div>
        <span class="qd-mono-signal">${escapeHtml(countText)}</span>
      </div>
      <div class="qd-cal-list">
        ${cardsHtml}
      </div>
    </section>
  `;
}

function renderFieldNotesStage(locale, activeFilter = 'all') {
  const data = FIELD_NOTES_DATA;
  const hasUpcoming = Array.isArray(UPCOMING_EVENTS) && UPCOMING_EVENTS.length > 0;
  const upcomingHtml = renderUpcomingCalendarSection(locale);

  const counts = {
    all: data.editions.length,
    workshop: data.editions.filter((e) => e.track === 'workshop').length,
    'ai-night-club': data.editions.filter((e) => e.track === 'ai-night-club').length,
  };

  const filtersHtml = data.filters
    .map((f) => {
      const active = activeFilter === f.id;
      return `
        <button
          type="button"
          class="qd-j-tab${active ? ' is-active' : ''}"
          data-filter="${escapeHtml(f.id)}"
          aria-pressed="${active ? 'true' : 'false'}"
        >
          <span>${escapeHtml(t(f.label, locale))}</span>
          <span class="qd-j-tab-num">${counts[f.id] ?? 0}</span>
        </button>
      `;
    })
    .join('');

  const visibleEditions =
    activeFilter === 'all'
      ? data.editions
      : data.editions.filter((ed) => ed.track === activeFilter);

  const layoutMode =
    activeFilter === 'all'
      ? 'exhibit'
      : visibleEditions.length === 2
        ? 'pair'
        : 'trio';

  const cardsHtml = visibleEditions
    .map((ed, idx) => {
      const recap = JOURNAL_ISSUES.find((issue) => issue.editionId === ed.id);
      const isWorkshop = ed.track === 'workshop';
      const slotCls =
        layoutMode === 'exhibit'
          ? idx === 0
            ? ' is-lead'
            : idx === 1
              ? ' is-secondary'
              : ' is-triptych'
          : layoutMode === 'pair'
            ? ' is-pair'
            : ' is-triptych';

      return `
        <article id="${escapeHtml(ed.id)}" class="qd-ex-item${slotCls}" data-track="${escapeHtml(ed.track)}">
          <button
            type="button"
            class="qd-ex-trigger"
            data-open-gallery="${escapeHtml(ed.id)}"
            aria-label="${escapeHtml(`${ed.vol} ${t(ed.title, locale)}`)}"
          >
            <div class="qd-ex-media">
              <img
                src="${escapeHtml(ed.photo)}"
                alt="${escapeHtml(`${ed.vol} ${t(ed.title, locale)}`)}"
                loading="${idx < 2 ? 'eager' : 'lazy'}"
              />
              <span class="qd-ex-scrim" aria-hidden="true"></span>
              <span class="qd-ex-fig">${escapeHtml(ed.fig || ed.vol)}</span>
              <span class="qd-ex-zoom" aria-hidden="true">↗</span>
            </div>

            <div class="qd-ex-caption">
              <div class="qd-ex-meta">
                <span class="qd-ex-track${isWorkshop ? ' is-workshop' : ''}">
                  <i class="qd-ex-dot" aria-hidden="true"></i>
                  <span>${escapeHtml(ed.vol)} · ${escapeHtml(t(ed.trackLabel, locale))}</span>
                </span>
                <span class="qd-ex-date"><time datetime="${escapeHtml(ed.date.replaceAll('.', '-'))}">${escapeHtml(ed.date)}</time> · ${escapeHtml(t(ed.location, locale))} · ${escapeHtml(t(ed.attendance, locale))}</span>
              </div>
              <h2 class="qd-ex-title">${escapeHtml(t(ed.title, locale))}</h2>
              <p class="qd-ex-summary">${escapeHtml(t(ed.summary, locale))}</p>
            </div>
          </button>${recap ? `
          <a class="qd-ex-recap" href="${escapeHtml(journalArticlePath(recap.id))}">${escapeHtml(t(recap.title, locale))} →</a>` : ''}
        </article>
      `;
    })
    .join('');

  const topRightHtml = hasUpcoming
    ? `
      <nav class="qd-cal-jump-nav" aria-label="${escapeHtml(t(EVENTS_CALENDAR_META.navAnchorLabel, locale))}">
        <a class="qd-j-tab is-active" href="#events-calendar">
          <i class="qd-signal-dot" aria-hidden="true"></i>
          <span>${escapeHtml(t(EVENTS_CALENDAR_META.navAnchorLabel, locale))}</span>
          <span class="qd-j-tab-num">${UPCOMING_EVENTS.length}</span>
        </a>
        <a class="qd-j-tab" href="#past-archive">
          <span>${escapeHtml(t(EVENTS_CALENDAR_META.pastAnchorLabel, locale))}</span>
          <span class="qd-j-tab-num">${counts.all}</span>
        </a>
      </nav>
    `
    : `
      <div class="qd-j-tabs" role="group" aria-label="Filter events">
        ${filtersHtml}
      </div>
    `;

  const archiveHeadHtml = hasUpcoming
    ? `
      <div class="qd-band-head qd-ex-archive-head">
        <div class="qd-ex-archive-copy">
          <h2 class="qd-h2">${escapeHtml(t(EVENTS_CALENDAR_META.pastArchiveTitle, locale))}</h2>
          <span class="qd-mono-dim">${escapeHtml(t(data.subtitle, locale))}</span>
        </div>
        <div class="qd-j-tabs" role="group" aria-label="Filter events">
          ${filtersHtml}
        </div>
      </div>
    `
    : '';

  return `
    <section class="qd-j-header qd-ex-header">
      <div class="qd-j-header-row">
        <div class="qd-j-header-copy">
          <span class="qd-eyebrow">${escapeHtml(data.eyebrow)}</span>
          <div class="qd-ex-title-line">
            <h1 class="qd-j-h1">${escapeHtml(t(data.title, locale))}</h1>
            <span class="qd-mono-dim">${escapeHtml(t(data.subtitle, locale))}</span>
          </div>
        </div>
        ${topRightHtml}
      </div>
    </section>

    ${upcomingHtml}

    <section id="past-archive" class="qd-band qd-band-last qd-ex-wrap" aria-label="Curated Field Photography">
      ${archiveHeadHtml}
      <div class="qd-ex-grid" data-gallery-grid data-layout="${escapeHtml(layoutMode)}">
        ${cardsHtml}
      </div>
      ${renderJoinLink(locale)}
    </section>
  `;
}

/* ============================================================================
   ISLAND 03 RENDERER · /journal (Claude / Anthropic Editorial Article System)
   ============================================================================ */
function renderEditorialGeometricSvg(altText) {
  return `
    <svg
      class="qd-j-geo-svg"
      viewBox="0 0 640 400"
      role="img"
      aria-label="${escapeHtml(altText)}"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="640" height="400" fill="#F3F1EA" />
      <g stroke="#DFDCD1" stroke-width="1">
        <line x1="0" y1="100" x2="640" y2="100" />
        <line x1="0" y1="200" x2="640" y2="200" />
        <line x1="0" y1="300" x2="640" y2="300" />
        <line x1="160" y1="0" x2="160" y2="400" />
        <line x1="320" y1="0" x2="320" y2="400" />
        <line x1="480" y1="0" x2="480" y2="400" />
      </g>
      <path d="M 88 264 A 72 72 0 0 1 232 264 Z" fill="#1A1A18" />
      <rect x="88" y="128" width="68" height="68" fill="#E3E0D5" stroke="#1A1A18" stroke-width="1.5" />
      <circle cx="122" cy="162" r="10" fill="#1A1A18" />
      <line x1="156" y1="162" x2="262" y2="162" stroke="#1A1A18" stroke-width="1.5" stroke-dasharray="4 4" />
      <circle cx="320" cy="200" r="78" fill="#FAF9F6" stroke="#1A1A18" stroke-width="1.5" />
      <circle cx="320" cy="200" r="46" fill="#E85D3F" />
      <circle cx="320" cy="200" r="14" fill="#FAF9F6" />
      <line x1="398" y1="200" x2="452" y2="200" stroke="#1A1A18" stroke-width="1.5" />
      <polygon points="452,195 462,200 452,205" fill="#1A1A18" />
      <rect x="472" y="126" width="84" height="36" fill="#1A1A18" />
      <rect x="472" y="176" width="84" height="36" fill="#D5D1C5" stroke="#1A1A18" stroke-width="1.5" />
      <rect x="472" y="226" width="54" height="36" fill="#FAF9F6" stroke="#1A1A18" stroke-width="1.5" />
      <circle cx="542" cy="244" r="10" fill="#E85D3F" />
      <text x="32" y="42" fill="#6F6E68" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing="1.6">PLAYBOOK · 01 → 03</text>
      <text x="454" y="366" fill="#6F6E68" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">120 MIN · WORKFLOW</text>
    </svg>
  `;
}

function renderArticleCover(cover, locale, isHero = false) {
  const altText = t(cover?.alt, locale);
  if (cover?.type === 'geometric') {
    return renderEditorialGeometricSvg(altText);
  }
  const posStyle = cover?.position ? ` style="object-position: ${escapeHtml(cover.position)}"` : '';
  return `<img src="${escapeHtml(cover?.src || '')}" alt="${escapeHtml(altText)}" loading="${isHero ? 'eager' : 'lazy'}"${posStyle} />`;
}

function renderJournalStage(locale, activeCategory = 'all') {
  const copy = UI_COPY[locale];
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
        class="qd-j-tab${active ? ' is-active' : ''}"
        data-journal-filter="${escapeHtml(cat.id)}"
        aria-pressed="${active ? 'true' : 'false'}"
      >
        <span>${escapeHtml(t(cat.label, locale))}</span>
        <span class="qd-j-tab-num">${counts[cat.id] ?? 0}</span>
      </button>
    `;
  }).join('');

  const featuredIssue = JOURNAL_ISSUES.find((i) => i.featured) || JOURNAL_ISSUES[0];
  const showFeaturedHero = activeCategory === 'all' && Boolean(featuredIssue);

  const featuredCat = featuredIssue ? catMap.get(featuredIssue.category) : null;
  const featuredHeroHtml = showFeaturedHero
    ? `
      <section class="qd-j-hero-band" aria-label="Featured Article">
        <a
          class="qd-j-hero-card"
          href="${escapeHtml(journalArticlePath(featuredIssue.id))}"
          data-open-article="${escapeHtml(featuredIssue.id)}"
        >
          <div class="qd-j-hero-media">
            ${renderArticleCover(featuredIssue.cover, locale, true)}
            <span class="qd-j-media-fig">${escapeHtml(featuredIssue.cover.fig)}</span>
          </div>
          <div class="qd-j-hero-body">
            <div class="qd-j-hero-kicker">
              <i class="qd-signal-dot" aria-hidden="true"></i>
              <span class="qd-mono-signal">${escapeHtml(featuredCat ? t(featuredCat.label, locale) : '')}</span>
              <span class="qd-mono-dim">· ${escapeHtml(featuredIssue.issueNo)}</span>
            </div>
            <h2 class="qd-j-hero-title">${escapeHtml(t(featuredIssue.title, locale))}</h2>
            <p class="qd-j-hero-excerpt">${escapeHtml(t(featuredIssue.excerpt, locale))}</p>
            <div class="qd-j-hero-foot">
              <span class="qd-mono-dim">${escapeHtml(featuredIssue.date)} · ${escapeHtml(t(featuredIssue.readTime, locale))}</span>
              <span class="qd-j-read-cta">${escapeHtml(copy.readFullArticle)} <span class="qd-j-arrow" aria-hidden="true">→</span></span>
            </div>
          </div>
        </a>
      </section>
    `
    : '';

  const gridIssues = (showFeaturedHero
    ? JOURNAL_ISSUES.filter((issue) => issue.id !== featuredIssue.id)
    : JOURNAL_ISSUES.filter((issue) => issue.category === activeCategory)
  ).slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

  const gridCols = gridIssues.length === 1 ? '1' : gridIssues.length === 3 ? '3' : '2';

  const cardsHtml = gridIssues
    .map((issue) => {
      const cat = catMap.get(issue.category);
      const badgeText = issue.statusBadge ? t(issue.statusBadge, locale) : '';
      const statusHtml = badgeText
        ? `<span class="qd-j-status-pill">${escapeHtml(badgeText)}</span>`
        : '';
      return `
        <article class="qd-j-card">
          <a
            class="qd-j-card-trigger"
            href="${escapeHtml(journalArticlePath(issue.id))}"
            data-open-article="${escapeHtml(issue.id)}"
          >
            <div class="qd-j-card-media">
              ${renderArticleCover(issue.cover, locale, false)}
              ${statusHtml}
            </div>
            <div class="qd-j-card-body">
              <div class="qd-j-card-meta">
                <span class="qd-j-card-cat">${escapeHtml(cat ? t(cat.label, locale) : '')}</span>
                <time class="qd-j-card-date">${escapeHtml(issue.date)}</time>
              </div>
              <h3 class="qd-j-card-title">${escapeHtml(t(issue.title, locale))}</h3>
              <p class="qd-j-card-excerpt">${escapeHtml(t(issue.excerpt, locale))}</p>
              <div class="qd-j-card-foot">
                <span class="qd-mono-dim">${escapeHtml(t(issue.readTime, locale))}</span>
                <span class="qd-j-card-arrow" aria-hidden="true">→</span>
              </div>
            </div>
          </a>
        </article>
      `;
    })
    .join('');

  const archiveIssues = (activeCategory === 'all'
    ? JOURNAL_ISSUES
    : JOURNAL_ISSUES.filter((issue) => issue.category === activeCategory)
  ).slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

  const archiveRowsHtml = archiveIssues
    .map((issue) => {
      const cat = catMap.get(issue.category);
      return `
        <a
          class="qd-a-row"
          href="${escapeHtml(journalArticlePath(issue.id))}"
          data-open-article="${escapeHtml(issue.id)}"
        >
          <div class="qd-a-meta">
            <time class="qd-a-date">${escapeHtml(issue.date)}</time>
            <span class="qd-a-cat">${escapeHtml(cat ? t(cat.label, locale) : '')}</span>
          </div>
          <div class="qd-a-main">
            <h3 class="qd-a-title">${escapeHtml(t(issue.title, locale))}</h3>
          </div>
          <div class="qd-a-read">
            <span>${escapeHtml(t(issue.readTime, locale))}</span>
            <span class="qd-a-arrow" aria-hidden="true">→</span>
          </div>
        </a>
      `;
    })
    .join('');

  const gridCountLabel = String(gridIssues.length).padStart(2, '0');
  const archiveCountLabel = String(archiveIssues.length).padStart(2, '0');

  return `
    <section class="qd-j-header">
      <div class="qd-j-header-row">
        <div class="qd-j-header-copy">
          <span class="qd-eyebrow">${escapeHtml(JOURNAL_META.eyebrow)}</span>
          <h1 class="qd-j-h1">${escapeHtml(t(JOURNAL_META.title, locale))}</h1>
          <p class="qd-j-sub">${escapeHtml(t(JOURNAL_META.subtitle, locale))}</p>
          ${renderJoinLink(locale)}
        </div>
        <div class="qd-j-tabs" role="group" aria-label="Filter articles">
          ${filterBarHtml}
        </div>
      </div>
    </section>

    ${featuredHeroHtml}

    <section class="qd-band qd-j-grid-band" aria-label="Editorial Grid">
      <div class="qd-band-head">
        <h2 class="qd-h2">${escapeHtml(t(JOURNAL_META.gridHeading, locale))}</h2>
        <span class="qd-mono-dim">${escapeHtml(gridCountLabel)} · ARTICLES</span>
      </div>
      <div class="qd-j-grid" data-cols="${escapeHtml(gridCols)}">
        ${cardsHtml}
      </div>
    </section>

    <section class="qd-band qd-band-last qd-j-archive-band" aria-label="Chronological Archive">
      <div class="qd-band-head">
        <h2 class="qd-h2">${escapeHtml(t(JOURNAL_META.archiveHeading, locale))}</h2>
        <span class="qd-mono-dim">${escapeHtml(archiveCountLabel)} · INDEX</span>
      </div>
      <div class="qd-a-list">
        ${archiveRowsHtml}
      </div>
    </section>
  `;
}

function renderFullArticleReader(articleId, locale, { standalone = false } = {}) {
  const copy = UI_COPY[locale];
  const issue = JOURNAL_ISSUES.find((item) => item.id === articleId);
  if (!issue) return '';

  const cat = JOURNAL_CATEGORIES.find((c) => c.id === issue.category);

  const localeBtnsHtml = LOCALE_ORDER.map((code) => {
    const isActive = code === locale;
    return `
      <button
        type="button"
        class="qd-locale-btn${isActive ? ' is-active' : ''}"
        data-set-locale="${escapeHtml(code)}"
        aria-pressed="${isActive ? 'true' : 'false'}"
      >${escapeHtml(LOCALE_LABELS[code])}</button>
    `;
  }).join('<span class="qd-locale-sep" aria-hidden="true">|</span>');

  const readerBadgeText = issue.statusBadge ? t(issue.statusBadge, locale) : '';
  const statusHtml = readerBadgeText
    ? `<span class="qd-reader-status">${escapeHtml(readerBadgeText)}</span>`
    : '';

  const blocksHtml = issue.blocks
    .map((blk) => {
      if (blk.type === 'heading') {
        return `<h2 class="qd-reader-h2">${escapeHtml(t(blk.text, locale))}</h2>`;
      }
      if (blk.type === 'figure') {
        const figCls = blk.orientation === 'portrait' ? 'qd-reader-inline-fig is-portrait' : 'qd-reader-inline-fig';
        const posStyle = blk.position ? ` style="object-position: ${escapeHtml(blk.position)}"` : '';
        return `
          <figure class="${figCls}">
            <img src="${escapeHtml(blk.src)}" alt="${escapeHtml(t(blk.caption, locale))}" loading="lazy"${posStyle} />
            <figcaption class="qd-fig-bar">
              <span>${escapeHtml(blk.fig)}</span>
              <span>${escapeHtml(t(blk.caption, locale))}</span>
            </figcaption>
          </figure>
        `;
      }
      if (blk.type === 'quote') {
        return `
          <blockquote class="qd-reader-quote">
            <p>${escapeHtml(t(blk.text, locale))}</p>
            <cite>— ${escapeHtml(t(blk.cite, locale))}</cite>
          </blockquote>
        `;
      }
      if (blk.type === 'callout') {
        return `
          <aside class="qd-reader-callout">
            <span class="qd-mono-signal">${escapeHtml(t(blk.label, locale))}</span>
            <p>${escapeHtml(t(blk.text, locale))}</p>
          </aside>
        `;
      }
      return `<p class="qd-reader-p">${escapeHtml(t(blk.text, locale))}</p>`;
    })
    .join('');

  const relatedArticles = JOURNAL_ISSUES.filter((item) => item.id !== issue.id).slice(0, 2);
  const relatedHtml = relatedArticles
    .map((rel) => {
      const relCat = JOURNAL_CATEGORIES.find((c) => c.id === rel.category);
      return `
        <a
          class="qd-related-card"
          href="${escapeHtml(journalArticlePath(rel.id))}"
          data-open-article="${escapeHtml(rel.id)}"
        >
          <div class="qd-related-meta">
            <span class="qd-j-card-cat">${escapeHtml(relCat ? t(relCat.label, locale) : '')}</span>
            <span class="qd-mono-dim">${escapeHtml(rel.date)} · ${escapeHtml(t(rel.readTime, locale))}</span>
          </div>
          <strong class="qd-related-title">${escapeHtml(t(rel.title, locale))}</strong>
          <span class="qd-related-more">${escapeHtml(copy.readFullArticle)} →</span>
        </a>
      `;
    })
    .join('');

  const backAction = standalone ? 'href="/journal"' : 'href="/journal" data-modal-close';
  const stageRoute = STAGE_ROUTES[issue.relatedStage];
  const relatedRoute = issue.editionId ? `${stageRoute}#${issue.editionId}` : stageRoute;
  return `
    <header class="qd-reader-topbar">
      <div class="qd-reader-topbar-inner">
        <a class="qd-reader-back" ${backAction}>
          <span aria-hidden="true">←</span>
          <span>${escapeHtml(copy.backToArticles)}</span>
        </a>
        <span class="qd-reader-crumb">${escapeHtml(JOURNAL_META.eyebrow)} · ${escapeHtml(issue.issueNo)}</span>
        <div class="qd-reader-topbar-right">
          <div class="qd-locale-switch" role="group" aria-label="${escapeHtml(copy.localeLabel)}">
            ${localeBtnsHtml}
          </div>
          ${standalone ? '' : `<button type="button" class="qd-modal-close" data-modal-close aria-label="${escapeHtml(copy.close)}">
            <span>${escapeHtml(copy.modalCloseHint)}</span>
            <span aria-hidden="true">✕</span>
          </button>`}
        </div>
      </div>
    </header>

    <${standalone ? 'main' : 'div'} class="qd-reader-scroll" data-reader-scroll>
      <article class="qd-reader-article">
        <header class="qd-reader-head">
          <div class="qd-reader-meta-row">
            <span class="qd-reader-cat">${escapeHtml(cat ? t(cat.label, locale) : '')}</span>
            <time class="qd-mono-dim" datetime="${escapeHtml(issue.date.replaceAll('.', '-'))}">${escapeHtml(issue.date)}</time>
            <span class="qd-mono-dim">·</span>
            <span class="qd-mono-dim">${escapeHtml(t(issue.readTime, locale))}</span>
            ${statusHtml}
          </div>
          <h1 class="qd-reader-title">${escapeHtml(t(issue.title, locale))}</h1>
          <p class="qd-reader-lead">${escapeHtml(t(issue.subtitle, locale))}</p>
          <div class="qd-reader-byline">${escapeHtml(t(issue.author, locale))}</div>
        </header>

        <figure class="qd-reader-cover">
          <div class="qd-reader-cover-frame">
            ${renderArticleCover(issue.cover, locale, true)}
          </div>
          <figcaption class="qd-fig-bar">
            <span>${escapeHtml(issue.cover.fig)}</span>
            <span>${escapeHtml(issue.date)}</span>
          </figcaption>
        </figure>

        <div class="qd-reader-body">
          ${blocksHtml}
        </div>

        <footer class="qd-reader-footer">
          <div class="qd-reader-actions">
            <a class="qd-btn qd-btn-outline" ${backAction}>
              ← ${escapeHtml(copy.backToArticles)}
            </a>
            <a
              class="qd-btn qd-btn-primary"
              href="${escapeHtml(relatedRoute)}"${issue.editionId ? '' : ` data-stage-link="${escapeHtml(issue.relatedStage)}"`}
            >
              ${escapeHtml(t(issue.relatedLabel, locale))}
            </a>
            ${renderJoinLink(locale)}
          </div>

          <section class="qd-reader-related" aria-label="Related Articles">
            <div class="qd-band-head">
              <h2 class="qd-h2">${escapeHtml(copy.relatedArticles)}</h2>
              <span class="qd-mono-dim">NEXT READ</span>
            </div>
            <div class="qd-related-grid">
              ${relatedHtml}
            </div>
          </section>
        </footer>
      </article>
    </${standalone ? 'main' : 'div'}>
  `;
}

export function journalArticlePath(id) {
  return `${STAGE_ROUTES.journal}/${id}`;
}

export function getJournalArticleMeta(id, locale = 'zh-HK') {
  const issue = JOURNAL_ISSUES.find((item) => item.id === id);
  if (!issue) return null;
  const loc = normalizeLocale(locale);
  return {
    route: journalArticlePath(id),
    seoTitle: `${t(issue.title, loc)}｜${SITE_META.brand[loc]}`,
    seoDescription: t(issue.subtitle, loc),
    ogImage: issue.cover.type === 'photo' ? `${SITE_META.baseUrl}${issue.cover.src}` : STAGES.journal.seo.ogImage,
  };
}

export function renderJournalArticle(id, locale = 'zh-HK') {
  return renderFullArticleReader(id, normalizeLocale(locale), { standalone: true });
}

function renderJoinLink(locale) {
  const wechat = CONNECT_DATA.qrCards.find((card) => card.id === 'wechat');
  return `<a class="qd-btn qd-btn-outline qd-join-link" href="${STAGE_ROUTES.connect}#${wechat.id}">${escapeHtml(t(wechat.title, locale))}</a>`;
}

/* ============================================================================
   ISLAND 04 RENDERER · /connect (Single-Screen Minimalist Contact + Real QR)
   ============================================================================ */
function renderQrGraphic(card, locale) {
  if (card.qrType === 'image' && card.qrSrc) {
    return `
      <div class="qd-qr-box is-real-qr">
        <img
          class="qd-qr-img"
          src="${escapeHtml(card.qrSrc)}"
          alt="${escapeHtml(t(card.qrAlt, locale))}"
          loading="eager"
        />
      </div>
    `;
  }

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
              aria-label="${escapeHtml(t(card.title, locale))} QR"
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
    <div class="qd-qr-box is-pending" aria-label="${escapeHtml(`${card.pendingTag} ${t(card.pendingLabel, locale)}`)}">
      <div class="qd-qr-pending-inner">
        <span class="qd-qr-pending-tag">${escapeHtml(card.pendingTag)}</span>
        <span class="qd-qr-pending-dash" aria-hidden="true"></span>
        <span class="qd-qr-pending-label">${escapeHtml(t(card.pendingLabel, locale))}</span>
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
            class="qd-btn qd-btn-primary qd-btn-sm qd-btn-full"
            data-copy-text="${escapeHtml(card.copyValue)}"
            data-copy-toast="${escapeHtml(wechatToast)}"
          >
            ${escapeHtml(t(card.actionLabel, locale))}
          </button>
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
      } else {
        actionHtml = `
          <span class="qd-qr-pending-pill">${escapeHtml(t(card.actionLabel, locale))}</span>
        `;
      }

      const cardClasses = [
        'qd-qr-card',
        card.featured ? 'is-featured' : '',
        card.actionType === 'pending' ? 'is-pending-card' : '',
      ]
        .filter(Boolean)
        .join(' ');

      return `
        <article id="${escapeHtml(card.id)}" class="${cardClasses}">
          <div class="qd-qr-head">
            <span class="${card.actionType === 'pending' ? 'qd-mono-dim' : 'qd-mono-signal'}">${escapeHtml(card.no)}</span>
            <h3>${escapeHtml(t(card.title, locale))}</h3>
          </div>
          ${renderQrGraphic(card, locale)}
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
            <a class="qd-back-btn" href="/" data-back-to-map>
              <span aria-hidden="true">←</span>
              <img class="qd-brand-crest" src="/images/qundao-logo-h.svg" alt="" width="20" height="20" aria-hidden="true" />
              <span class="qd-back-full">${escapeHtml(copy.backToMap)}</span>
              <span class="qd-back-short">${escapeHtml(copy.backShort)}</span>
            </a>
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
          <a class="qd-pager-map" href="/" data-back-to-map>
            <span>${escapeHtml(copy.backToMap)}</span>
          </a>
          <a class="qd-pager-link is-next" href="${escapeHtml(nextMeta.route)}" data-stage-link="${escapeHtml(nextKey)}">
            <span class="qd-mono-dim">${escapeHtml(copy.nextIsland)} →</span>
            <strong>${escapeHtml(nextMeta.no)} · ${escapeHtml(nextMeta.name)}</strong>
          </a>
        </div>
      </nav>

      <footer class="qd-footer">
        <div class="qd-container qd-footer-inner">
          <div class="qd-footer-brand">
            <img class="qd-footer-crest" src="/images/qundao-logo-h.svg" alt="" width="24" height="24" aria-hidden="true" />
            <strong>${escapeHtml(t(SITE_META.fullTitle, loc))}</strong>
            <span>${escapeHtml(SITE_META.slogan)}</span>
          </div>
          <div class="qd-footer-meta">
            <span>${escapeHtml(SITE_META.coordinates)}</span>
            <a href="mailto:${escapeHtml(SITE_META.email)}">${escapeHtml(SITE_META.email)}</a>
          </div>
        </div>
      </footer>

      <div class="qd-toast" data-toast role="status" aria-live="polite" hidden></div>

      <div class="qd-reader-view" data-content-modal role="dialog" aria-modal="true" aria-label="Article Reader" hidden>
        <div class="qd-reader-shell" data-modal-content></div>
      </div>

      <div class="qd-lightbox" data-lightbox role="dialog" aria-modal="true" aria-label="Gallery Detail" hidden>
        <div class="qd-lightbox-backdrop" data-lightbox-close></div>
        <div class="qd-lightbox-dialog">
          <div class="qd-lightbox-bar">
            <span class="qd-mono-light" data-lightbox-meta></span>
            <div class="qd-lightbox-controls">
              <span class="qd-lb-counter" data-lightbox-counter hidden></span>
              <button type="button" class="qd-lb-btn" data-lightbox-photo-prev aria-label="${escapeHtml(copy.prev)}">←</button>
              <button type="button" class="qd-lb-btn" data-lightbox-photo-next aria-label="${escapeHtml(copy.next)}">→</button>
              <button type="button" class="qd-lb-btn qd-lb-close" data-lightbox-close aria-label="${escapeHtml(copy.close)}">${escapeHtml(copy.close)} ✕</button>
            </div>
          </div>
          <div class="qd-lightbox-body">
            <div class="qd-lightbox-stage">
              <div class="qd-lightbox-media" data-lightbox-swipe-area>
                <button type="button" class="qd-lb-stage-arrow is-prev" data-lightbox-photo-prev aria-label="${escapeHtml(copy.prev)}">←</button>
                <img alt="" data-lightbox-img />
                <button type="button" class="qd-lb-stage-arrow is-next" data-lightbox-photo-next aria-label="${escapeHtml(copy.next)}">→</button>
              </div>
              <div class="qd-lb-photo-bar">
                <span class="qd-lb-photo-index" data-lightbox-photo-index></span>
                <span class="qd-lb-photo-caption" data-lightbox-photo-caption></span>
              </div>
              <div class="qd-lb-filmstrip" data-lightbox-filmstrip role="listbox" aria-label="Event photos" hidden></div>
            </div>
            <div class="qd-lightbox-info">
              <div class="qd-lightbox-top">
                <span class="qd-lb-fig" data-lightbox-fig></span>
                <span class="qd-g-badge" data-lightbox-badge></span>
              </div>
              <h3 class="qd-lightbox-title" data-lightbox-title></h3>
              <div class="qd-mono-light-dim" data-lightbox-attendance></div>
              <p class="qd-lightbox-desc" data-lightbox-desc></p>
              <a class="qd-lb-link" data-lightbox-link target="_blank" rel="noopener noreferrer" hidden></a>
              <div class="qd-lb-edition-foot">
                <div class="qd-lb-edition-nav">
                  <button type="button" class="qd-lb-ed-btn" data-lightbox-edition-prev>
                    <span class="qd-lb-ed-dir">← ${escapeHtml(copy.prevEdition)}</span>
                    <strong class="qd-lb-ed-vol" data-lightbox-prev-vol></strong>
                  </button>
                  <button type="button" class="qd-lb-ed-btn is-next" data-lightbox-edition-next>
                    <span class="qd-lb-ed-dir">${escapeHtml(copy.nextEdition)} →</span>
                    <strong class="qd-lb-ed-vol" data-lightbox-next-vol></strong>
                  </button>
                </div>
                <div class="qd-lightbox-keys" data-lightbox-keys></div>
              </div>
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
  let activePhotoIndex = 0;
  let touchStartX = null;
  let touchStartY = null;
  let toastTimer = null;
  let unmounted = false;

  const visitedStages = markStageVisited(key);
  const refCode = getReferralCode();

  function readArticleFromUrl() {
    if (!isBrowser() || key !== 'journal') return null;
    try {
      const slug = new URLSearchParams(window.location.search).get('article');
      if (slug && JOURNAL_ISSUES.some((item) => item.id === slug)) {
        return slug;
      }
    } catch {
      // ignore URL errors
    }
    return null;
  }

  function syncArticleUrl(articleId, { replace = false } = {}) {
    if (!isBrowser() || key !== 'journal') return;
    try {
      const url = new URL(window.location.href);
      if (articleId) {
        url.searchParams.set('article', articleId);
      } else {
        url.searchParams.delete('article');
      }
      const nextHref = url.pathname + url.search + url.hash;
      const curHref = window.location.pathname + window.location.search + window.location.hash;
      if (nextHref !== curHref) {
        if (replace) {
          window.history.replaceState(window.history.state, '', nextHref);
        } else {
          window.history.pushState({ stage: key, article: articleId || null }, '', nextHref);
        }
      }
    } catch {
      // ignore history errors
    }
  }

  if (key === 'journal') {
    activeArticleId = readArticleFromUrl();
  }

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
    if (isBrowser()) {
      document.body.style.overflow = activeArticleId ? 'hidden' : '';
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
      sheet.innerHTML = renderFullArticleReader(activeArticleId, activeLocale);
      modal.hidden = false;
      const scrollEl = sheet.querySelector('[data-reader-scroll]');
      if (scrollEl) scrollEl.scrollTop = 0;
    } else {
      modal.hidden = true;
      sheet.innerHTML = '';
    }
    syncDialogFlag();
  }

  function openArticle(articleId, { syncUrl = true } = {}) {
    if (!JOURNAL_ISSUES.some((item) => item.id === articleId)) return;
    activeGalleryId = null;
    activeArticleId = articleId;
    if (syncUrl) syncArticleUrl(articleId);
    updateModalView();
  }

  function closeModal({ syncUrl = true } = {}) {
    activeArticleId = null;
    if (syncUrl) syncArticleUrl(null);
    updateModalView();
  }

  function getEditionPhotos(ed) {
    if (Array.isArray(ed.photos) && ed.photos.length > 0) {
      return ed.photos;
    }
    return [{ src: ed.photo, caption: ed.title }];
  }

  function updateLightboxView() {
    const lb = containerEl.querySelector('[data-lightbox]');
    if (!lb) return;
    const pool = getVisibleEditions();
    const idx = pool.findIndex((ed) => ed.id === activeGalleryId);
    if (idx < 0) {
      lb.hidden = true;
      activeGalleryId = null;
      activePhotoIndex = 0;
      syncDialogFlag();
      return;
    }

    const ed = pool[idx];
    const photos = getEditionPhotos(ed);
    const totalPhotos = photos.length;
    const isMultiPhoto = totalPhotos > 1;
    if (activePhotoIndex < 0 || activePhotoIndex >= totalPhotos) {
      activePhotoIndex = 0;
    }
    const activePhoto = photos[activePhotoIndex];
    const photoCounterStr = `PHOTO ${String(activePhotoIndex + 1).padStart(2, '0')} / ${String(totalPhotos).padStart(2, '0')}`;
    const copy = UI_COPY[activeLocale];

    const metaEl = lb.querySelector('[data-lightbox-meta]');
    const counterEl = lb.querySelector('[data-lightbox-counter]');
    const imgEl = lb.querySelector('[data-lightbox-img]');
    const photoIdxEl = lb.querySelector('[data-lightbox-photo-index]');
    const photoCaptionEl = lb.querySelector('[data-lightbox-photo-caption]');
    const filmstripEl = lb.querySelector('[data-lightbox-filmstrip]');
    const figEl = lb.querySelector('[data-lightbox-fig]');
    const badgeEl = lb.querySelector('[data-lightbox-badge]');
    const attEl = lb.querySelector('[data-lightbox-attendance]');
    const titleEl = lb.querySelector('[data-lightbox-title]');
    const descEl = lb.querySelector('[data-lightbox-desc]');
    const linkEl = lb.querySelector('[data-lightbox-link]');
    const keysEl = lb.querySelector('[data-lightbox-keys]');
    const prevVolEl = lb.querySelector('[data-lightbox-prev-vol]');
    const nextVolEl = lb.querySelector('[data-lightbox-next-vol]');
    const prevEdBtn = lb.querySelector('[data-lightbox-edition-prev]');
    const nextEdBtn = lb.querySelector('[data-lightbox-edition-next]');

    if (metaEl) {
      metaEl.textContent = `${ed.vol} · ${ed.date} · ${t(ed.location, activeLocale)}`;
    }
    if (counterEl) {
      counterEl.textContent = photoCounterStr;
      counterEl.hidden = !isMultiPhoto;
    }

    lb.querySelectorAll('[data-lightbox-photo-prev], [data-lightbox-photo-next]').forEach((btn) => {
      btn.hidden = !isMultiPhoto;
    });

    if (imgEl) {
      imgEl.src = activePhoto.src;
      imgEl.alt = `${ed.vol} · ${t(activePhoto.caption, activeLocale) || t(ed.title, activeLocale)}`;
    }
    if (photoIdxEl) {
      photoIdxEl.textContent = photoCounterStr;
    }
    if (photoCaptionEl) {
      photoCaptionEl.textContent = t(activePhoto.caption, activeLocale) || t(ed.title, activeLocale);
    }

    if (filmstripEl) {
      if (isMultiPhoto) {
        filmstripEl.innerHTML = photos
          .map((item, i) => {
            const active = i === activePhotoIndex;
            const num = String(i + 1).padStart(2, '0');
            return `
              <button
                type="button"
                class="qd-lb-thumb${active ? ' is-active' : ''}"
                data-lightbox-thumb="${i}"
                role="option"
                aria-selected="${active ? 'true' : 'false'}"
                aria-label="${escapeHtml(`${ed.vol} ${num} / ${String(totalPhotos).padStart(2, '0')}`)}"
              >
                <img src="${escapeHtml(item.src)}" alt="" loading="lazy" />
                <span class="qd-lb-thumb-no">${num}</span>
              </button>
            `;
          })
          .join('');
        filmstripEl.hidden = false;
        const activeThumb = filmstripEl.querySelector('.qd-lb-thumb.is-active');
        if (activeThumb && typeof activeThumb.scrollIntoView === 'function') {
          activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      } else {
        filmstripEl.innerHTML = '';
        filmstripEl.hidden = true;
      }
    }

    if (figEl) {
      figEl.textContent = ed.fig || ed.vol;
    }
    if (badgeEl) {
      badgeEl.textContent = `${ed.vol} · ${t(ed.trackLabel, activeLocale)}`;
      badgeEl.classList.toggle('is-workshop', ed.track === 'workshop');
    }
    if (attEl) {
      attEl.textContent = `${ed.date} · ${t(ed.location, activeLocale)} · ${t(ed.attendance, activeLocale)}`;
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

    const prevEdition = pool[(idx - 1 + pool.length) % pool.length];
    const nextEdition = pool[(idx + 1) % pool.length];
    if (prevVolEl && prevEdition) prevVolEl.textContent = prevEdition.vol;
    if (nextVolEl && nextEdition) nextVolEl.textContent = nextEdition.vol;
    if (prevEdBtn) prevEdBtn.hidden = pool.length <= 1;
    if (nextEdBtn) nextEdBtn.hidden = pool.length <= 1;

    if (keysEl) {
      keysEl.textContent = isMultiPhoto ? copy.keysMulti : copy.keysSingle;
    }

    lb.hidden = false;
    syncDialogFlag();
  }

  function stepLightboxPhoto(delta) {
    const pool = getVisibleEditions();
    const ed = pool.find((item) => item.id === activeGalleryId);
    if (!ed) return;
    const photos = getEditionPhotos(ed);
    if (photos.length <= 1) return;
    activePhotoIndex = (activePhotoIndex + delta + photos.length) % photos.length;
    updateLightboxView();
  }

  function stepLightboxEdition(delta) {
    const pool = getVisibleEditions();
    if (pool.length <= 1) return;
    const currentIdx = pool.findIndex((ed) => ed.id === activeGalleryId);
    const nextIdx = (currentIdx + delta + pool.length) % pool.length;
    activeGalleryId = pool[nextIdx].id;
    activePhotoIndex = 0;
    updateLightboxView();
  }

  function closeLightbox() {
    activeGalleryId = null;
    activePhotoIndex = 0;
    updateLightboxView();
  }

  function ensureLumaCheckout() {
    if (!isBrowser() || key !== 'field-notes' || UPCOMING_EVENTS.length === 0) return;
    if (window.luma && typeof window.luma.initCheckout === 'function') {
      window.luma.initCheckout();
      return;
    }
    const initWhenReady = () => {
      if (!unmounted && window.luma && typeof window.luma.initCheckout === 'function') {
        window.luma.initCheckout();
      }
    };
    const existing = document.getElementById(LUMA_CHECKOUT_SCRIPT_ID);
    if (existing) {
      existing.addEventListener('load', initWhenReady, { once: true });
      return;
    }
    const script = document.createElement('script');
    script.id = LUMA_CHECKOUT_SCRIPT_ID;
    script.src = LUMA_CHECKOUT_SCRIPT_SRC;
    script.addEventListener('load', initWhenReady, { once: true });
    document.body.appendChild(script);
  }

  function render() {
    if (unmounted) return;
    containerEl.innerHTML = renderSubpageMarkup(key, activeLocale, {
      visitedStages,
      filter: activeFilter,
      journalCategory: activeJournalCategory,
      refCode,
    });
    ensureLumaCheckout();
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
    if (target.closest('a[href]') && (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;

    // 1. Back to map
    const backBtn = target.closest('[data-back-to-map]');
    if (backBtn) {
      event.preventDefault();
      closeLightbox();
      closeModal({ syncUrl: false });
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
        closeModal({ syncUrl: false });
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

    // 4. Field Notes exhibition track filter (dynamically switches 2+3 / 6:6 / 4:4:4 layout)
    const filterBtn = target.closest('[data-filter]');
    if (filterBtn) {
      const nextFilter = filterBtn.getAttribute('data-filter') || 'all';
      if (nextFilter !== activeFilter) {
        activeFilter = nextFilter;
        render();
      }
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
      activePhotoIndex = 0;
      updateLightboxView();
      return;
    }

    // 7. Open Full-Screen Article reader
    const articleTrigger = target.closest('[data-open-article]');
    if (articleTrigger) {
      event.preventDefault();
      const nextArticleId = articleTrigger.getAttribute('data-open-article');
      if (nextArticleId) openArticle(nextArticleId);
      return;
    }

    // 8. Close article reader
    if (target.closest('[data-modal-close]')) {
      event.preventDefault();
      closeModal();
      return;
    }

    // 9. Gallery Lightbox controls (multi-photo + filmstrip + cross-edition)
    if (target.closest('[data-lightbox-close]')) {
      closeLightbox();
      return;
    }

    const thumbBtn = target.closest('[data-lightbox-thumb]');
    if (thumbBtn) {
      const idx = Number.parseInt(thumbBtn.getAttribute('data-lightbox-thumb') || '0', 10);
      if (Number.isFinite(idx)) {
        activePhotoIndex = idx;
        updateLightboxView();
      }
      return;
    }

    if (target.closest('[data-lightbox-photo-prev]')) {
      stepLightboxPhoto(-1);
      return;
    }

    if (target.closest('[data-lightbox-photo-next]')) {
      stepLightboxPhoto(1);
      return;
    }

    if (target.closest('[data-lightbox-edition-prev]')) {
      stepLightboxEdition(-1);
      return;
    }

    if (target.closest('[data-lightbox-edition-next]')) {
      stepLightboxEdition(1);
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
        stepLightboxPhoto(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightboxPhoto(1);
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

  function handleTouchStart(event) {
    if (!activeGalleryId) return;
    const target = event.target;
    if (!(target instanceof Element) || !target.closest('[data-lightbox-swipe-area]')) return;
    const touch = event.touches?.[0];
    if (!touch) return;
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
  }

  function handleTouchEnd(event) {
    if (!activeGalleryId || touchStartX == null || touchStartY == null) return;
    const touch = event.changedTouches?.[0];
    const startX = touchStartX;
    const startY = touchStartY;
    touchStartX = null;
    touchStartY = null;
    if (!touch) return;
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      stepLightboxPhoto(dx < 0 ? 1 : -1);
    }
  }

  function handlePopstate() {
    if (key !== 'journal') return;
    const fromUrl = readArticleFromUrl();
    if (fromUrl !== activeArticleId) {
      activeArticleId = fromUrl;
      updateModalView();
    }
  }

  render();
  containerEl.addEventListener('click', handleClick);
  containerEl.addEventListener('touchstart', handleTouchStart, { passive: true });
  containerEl.addEventListener('touchend', handleTouchEnd, { passive: true });
  window.addEventListener('keydown', handleKeydown, true);
  window.addEventListener('popstate', handlePopstate);

  return {
    unmount() {
      unmounted = true;
      if (toastTimer) window.clearTimeout(toastTimer);
      delete document.documentElement.dataset.lightboxOpen;
      if (isBrowser()) document.body.style.overflow = '';
      containerEl.removeEventListener('click', handleClick);
      containerEl.removeEventListener('touchstart', handleTouchStart);
      containerEl.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeydown, true);
      window.removeEventListener('popstate', handlePopstate);
      containerEl.innerHTML = '';
    },
  };
}
