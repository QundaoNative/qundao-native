import {
  SITE_META,
  STAGE_ORDER,
  STAGE_ROUTES,
  STAGES,
  UPCOMING_STAGE_DLC,
  UI_COPY,
  MANIFESTO_DATA,
  FIELD_NOTES_DATA,
  PROGRAMS_DATA,
  OPEN_SOURCE_DATA,
  JOIN_DATA,
} from './data/siteData.js';

export { STAGE_ORDER, STAGE_ROUTES };

const LOCALE_STORAGE_KEY = 'qundao-locale';
const VISITED_STORAGE_KEY = 'qundao-visited-stages';
const REF_STORAGE_KEY = 'qundao-ref';

let currentLocaleCache = 'zh';

function isBrowser() {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

function normalizeLocale(loc) {
  return loc === 'en' ? 'en' : 'zh';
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
  return field[locale] ?? field.zh ?? field.en ?? '';
}

export function getLocale() {
  if (!isBrowser()) return currentLocaleCache;
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'zh' || saved === 'en') {
      currentLocaleCache = saved;
      return saved;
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
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = normalized === 'en' ? 'en' : 'zh-CN';
  }
  return normalized;
}

export function getStageMeta(stageKey, locale = 'zh') {
  const key = normalizeStageKey(stageKey);
  const loc = normalizeLocale(locale);
  const stage = STAGES[key];
  return {
    key: stage.key,
    no: stage.no,
    route: stage.route,
    name: t(stage.name, loc),
    en: stage.en,
    subtitle: t(stage.subtitle, loc),
    railLabel: t(stage.railLabel, loc),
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

function buildAttendRemark(locale, refCode) {
  const base = t(JOIN_DATA.layers.attend.defaultRemark, locale);
  return refCode ? `${base} [ref:${refCode}]` : base;
}

function buildSpeakerRemark(locale, privacyId, refCode) {
  const opt =
    JOIN_DATA.layers.cocreate.privacyOptions.find((item) => item.id === privacyId) ||
    JOIN_DATA.layers.cocreate.privacyOptions[0];
  const base = t(opt.remark, locale);
  return refCode ? `${base} [ref:${refCode}]` : base;
}

function renderManifestoStage(locale) {
  const copy = UI_COPY[locale];
  const data = MANIFESTO_DATA;

  const signalsHtml = data.signals
    .map((sig) => {
      const displayVal = locale === 'en' && sig.valueEn ? sig.valueEn : sig.value;
      return `
        <article class="qd-signal-cell">
          <div class="qd-signal-value">${escapeHtml(displayVal)}</div>
          <div class="qd-signal-label">${escapeHtml(t(sig.label, locale))}</div>
          <p class="qd-signal-note">${escapeHtml(t(sig.note, locale))}</p>
        </article>
      `;
    })
    .join('');

  const pillarsHtml = data.pillars
    .map(
      (pillar) => `
        <article class="qd-card qd-pillar-card">
          <div class="qd-mono-tag">${escapeHtml(pillar.no)}</div>
          <h3 class="qd-card-title">${escapeHtml(t(pillar.title, locale))} <span class="qd-title-en">${escapeHtml(pillar.enTag)}</span></h3>
          <p class="qd-card-text">${escapeHtml(t(pillar.desc, locale))}</p>
        </article>
      `
    )
    .join('');

  const creatorsHtml = data.creators
    .map((creator) => {
      const avatarClass = creator.cropBeigeEdge ? 'qd-avatar-img qd-avatar-jun' : 'qd-avatar-img';
      const highlightsHtml = creator.highlights
        .map((hl) => `<span class="qd-chip">${escapeHtml(t(hl, locale))}</span>`)
        .join('');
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
        <article class="qd-card qd-creator-card">
          <div class="qd-creator-head">
            <div class="qd-avatar-frame">
              <img class="${avatarClass}" src="${escapeHtml(creator.avatar)}" alt="${escapeHtml(t(creator.name, locale))}" loading="lazy" />
            </div>
            <div class="qd-creator-meta">
              <span class="qd-mono-pill">${escapeHtml(t(creator.badge, locale))}</span>
              <h3 class="qd-card-title">${escapeHtml(t(creator.name, locale))}</h3>
              <div class="qd-creator-role">${escapeHtml(t(creator.role, locale))}</div>
            </div>
          </div>
          <p class="qd-card-text">${escapeHtml(t(creator.bio, locale))}</p>
          <div class="qd-chip-row">${highlightsHtml}</div>
          <div class="qd-creator-links">${linksHtml}</div>
        </article>
      `;
    })
    .join('');

  return `
    <section class="qd-stage-hero">
      <div class="qd-eyebrow">${escapeHtml(t(data.eyebrow, locale))}</div>
      <h1 class="qd-h1">${escapeHtml(t(data.title, locale))}</h1>
      <p class="qd-lead">${escapeHtml(t(data.lead, locale))}</p>
      <div class="qd-slogan-bar">
        <span class="qd-slogan-dot" aria-hidden="true"></span>
        <span class="qd-slogan-text">${escapeHtml(SITE_META.slogan)}</span>
        <span class="qd-slogan-loc">${escapeHtml(t(SITE_META.location, locale))}</span>
      </div>
    </section>

    <section class="qd-manifesto-quote-box" aria-label="Manifesto">
      <blockquote class="qd-blockquote">「${escapeHtml(t(data.quote, locale))}」</blockquote>
      <p class="qd-quote-sub">${escapeHtml(t(data.quoteSub, locale))}</p>
    </section>

    <section class="qd-section" aria-label="Live Community Signals">
      <div class="qd-signal-grid">
        ${signalsHtml}
      </div>
    </section>

    <section class="qd-section">
      <div class="qd-section-head">
        <span class="qd-mono-tag">01.2 · TEMPERAMENT</span>
        <h2 class="qd-h2">${escapeHtml(t(data.pillarsHeading, locale))}</h2>
      </div>
      <div class="qd-grid-3">
        ${pillarsHtml}
      </div>
    </section>

    <section class="qd-section">
      <div class="qd-section-head">
        <span class="qd-mono-tag">01.3 · CO-CREATORS &amp; NODES</span>
        <h2 class="qd-h2">${escapeHtml(t(data.creatorsHeading, locale))}</h2>
        <p class="qd-section-lead">${escapeHtml(t(data.creatorsLead, locale))}</p>
      </div>
      <div class="qd-grid-3">
        ${creatorsHtml}
      </div>
      <div class="qd-callout-bar">
        <p>${escapeHtml(t(data.ecosystemOpenNote, locale))}</p>
        <a class="qd-btn qd-btn-secondary" href="/join" data-stage-link="join">${escapeHtml(copy.goJoinPartner)}</a>
      </div>
    </section>
  `;
}

function renderFieldNotesStage(locale, activeFilter = 'all') {
  const data = FIELD_NOTES_DATA;
  const photoMap = new Map(data.photos.map((p) => [p.id, p]));

  const counts = {
    all: data.editions.length,
    'open-mic': data.editions.filter((e) => e.category === 'open-mic').length,
    workshop: data.editions.filter((e) => e.category === 'workshop').length,
    christmas: data.editions.filter((e) => e.category === 'christmas').length,
  };

  const filterChipsHtml = data.filters
    .map((f) => {
      const isActive = activeFilter === f.id;
      return `
        <button
          type="button"
          class="qd-filter-chip${isActive ? ' is-active' : ''}"
          data-filter="${escapeHtml(f.id)}"
          aria-pressed="${isActive ? 'true' : 'false'}"
        >
          <span>${escapeHtml(t(f.label, locale))}</span>
          <span class="qd-filter-count">(${counts[f.id] ?? 0})</span>
        </button>
      `;
    })
    .join('');

  const editionsHtml = data.editions
    .map((ed) => {
      const photo = ed.photoId ? photoMap.get(ed.photoId) : null;
      const isHidden = activeFilter !== 'all' && ed.category !== activeFilter;
      const toneClass =
        ed.tone === 'dark-insert'
          ? 'qd-edition-dark'
          : ed.tone === 'warm-festive'
            ? 'qd-edition-festive'
            : 'qd-edition-paper';
      const spanClass = ed.featured ? 'qd-edition-wide' : '';

      const tagsHtml = ed.tags
        .map((tg) => `<span class="qd-chip">${escapeHtml(t(tg, locale))}</span>`)
        .join('');

      const photoHtml = photo
        ? `
          <button
            type="button"
            class="qd-photo-trigger"
            data-lightbox-id="${escapeHtml(photo.id)}"
            aria-label="${escapeHtml(t(photo.caption, locale))}"
          >
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(t(photo.caption, locale))}" loading="lazy" />
            <span class="qd-photo-badge">${escapeHtml(photo.vol)} · ${escapeHtml(t(photo.tag, locale))}</span>
          </button>
        `
        : '';

      const linksHtml = [ed.artifactLink, ed.link]
        .filter(Boolean)
        .map(
          (lnk) => `
            <a class="qd-inline-link" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(t(lnk.label, locale))}
            </a>
          `
        )
        .join('');

      return `
        <article
          class="qd-card qd-edition-card ${toneClass} ${spanClass}"
          data-category="${escapeHtml(ed.category)}"
          ${isHidden ? 'hidden' : ''}
        >
          ${photoHtml}
          <div class="qd-edition-body">
            <div class="qd-edition-meta">
              <span class="qd-vol-badge">${escapeHtml(ed.vol)}</span>
              <span class="qd-mono-muted">${escapeHtml(ed.date)} · ${escapeHtml(t(ed.weekday, locale))}</span>
              <span class="qd-mono-muted">${escapeHtml(t(ed.location, locale))}</span>
            </div>
            <h3 class="qd-edition-title">${escapeHtml(t(ed.title, locale))}</h3>
            <p class="qd-card-text">${escapeHtml(t(ed.summary, locale))}</p>
            <div class="qd-edition-footer">
              <div class="qd-chip-row">
                <span class="qd-chip qd-chip-accent">${escapeHtml(t(ed.attendance, locale))}</span>
                ${tagsHtml}
              </div>
              ${linksHtml ? `<div class="qd-edition-links">${linksHtml}</div>` : ''}
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  const spread = data.vol04Spread;
  const legendHtml = spread.privacyLegend
    .map(
      (item) => `
        <div class="qd-privacy-legend-item">
          <span class="qd-privacy-badge qd-privacy-${escapeHtml(item.tier)}">${escapeHtml(t(item.label, locale))}</span>
          <span class="qd-privacy-legend-desc">${escapeHtml(t(item.desc, locale))}</span>
        </div>
      `
    )
    .join('');

  const speakersHtml = spread.speakers
    .map(
      (sp) => `
        <article class="qd-speaker-card">
          <div class="qd-speaker-top">
            <span class="qd-speaker-no">${escapeHtml(sp.no)}</span>
            <span class="qd-privacy-badge qd-privacy-${escapeHtml(sp.privacyLevel)}">${escapeHtml(sp.privacyLevel)}</span>
          </div>
          <h4 class="qd-speaker-name">${escapeHtml(t(sp.displayName, locale))}</h4>
          <div class="qd-speaker-industry">${escapeHtml(sp.industry)}</div>
          <div class="qd-speaker-topic">${escapeHtml(t(sp.topic, locale))}</div>
          <p class="qd-speaker-takeaway">“${escapeHtml(t(sp.takeaway, locale))}”</p>
        </article>
      `
    )
    .join('');

  const galleryStripHtml = data.photos
    .map(
      (photo) => `
        <button
          type="button"
          class="qd-gallery-thumb"
          data-lightbox-id="${escapeHtml(photo.id)}"
          aria-label="${escapeHtml(t(photo.caption, locale))}"
        >
          <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(t(photo.caption, locale))}" loading="lazy" />
          <span class="qd-gallery-thumb-meta">
            <strong>${escapeHtml(photo.vol)}</strong>
            <span>${escapeHtml(t(photo.tag, locale))}</span>
          </span>
        </button>
      `
    )
    .join('');

  return `
    <section class="qd-stage-hero">
      <div class="qd-eyebrow">${escapeHtml(t(data.eyebrow, locale))}</div>
      <h1 class="qd-h1">${escapeHtml(t(data.title, locale))}</h1>
      <p class="qd-lead">${escapeHtml(t(data.lead, locale))}</p>
    </section>

    <section class="qd-section" aria-label="Field Notes Gallery">
      <div class="qd-filter-bar" role="group" aria-label="Filter editions">
        ${filterChipsHtml}
      </div>
      <div class="qd-magazine-grid" data-editions-grid>
        ${editionsHtml}
      </div>
    </section>

    <section class="qd-section qd-night-insert" aria-label="Vol.04 Privacy-Tiered Practitioners">
      <div class="qd-night-insert-head">
        <div class="qd-eyebrow qd-eyebrow-light">${escapeHtml(t(spread.eyebrow, locale))}</div>
        <h2 class="qd-h2 qd-h2-light">${escapeHtml(t(spread.title, locale))}</h2>
        <p class="qd-night-desc">${escapeHtml(t(spread.desc, locale))}</p>
        <div class="qd-privacy-legend">
          ${legendHtml}
        </div>
      </div>
      <div class="qd-speakers-grid">
        ${speakersHtml}
      </div>
    </section>

    <section class="qd-section" aria-label="Field Photography Contact Sheet">
      <div class="qd-section-head">
        <span class="qd-mono-tag">CONTACT SHEET · 04 REAL SCENES</span>
        <h2 class="qd-h2">${escapeHtml(locale === 'en' ? 'Causeway Bay Field Contact Sheet' : '铜锣湾现场实拍底片')}</h2>
      </div>
      <div class="qd-gallery-strip">
        ${galleryStripHtml}
      </div>
    </section>
  `;
}

function renderProgramsStage(locale) {
  const data = PROGRAMS_DATA;

  const trackAHtml = data.trackA.items
    .map((item) => {
      const chipsHtml = item.chips
        .map((c) => `<span class="qd-chip">${escapeHtml(t(c, locale))}</span>`)
        .join('');
      return `
        <article class="qd-card qd-program-card">
          <div class="qd-program-top">
            <span class="qd-mono-tag">${escapeHtml(item.no)}</span>
            <span class="qd-mono-pill qd-pill-harbour">${escapeHtml(t(item.tag, locale))}</span>
          </div>
          <h3 class="qd-card-title">${escapeHtml(t(item.name, locale))}</h3>
          <p class="qd-card-text">${escapeHtml(t(item.desc, locale))}</p>
          <div class="qd-chip-row">${chipsHtml}</div>
        </article>
      `;
    })
    .join('');

  const trackBHtml = data.trackB.items
    .map(
      (item) => `
        <article class="qd-card qd-trackb-card">
          <div class="qd-mono-tag">${escapeHtml(item.no)}</div>
          <h3 class="qd-card-title">${escapeHtml(t(item.name, locale))}</h3>
          <p class="qd-card-text">${escapeHtml(t(item.desc, locale))}</p>
        </article>
      `
    )
    .join('');

  const faqHtml = data.faqs
    .map(
      (faq, idx) => `
        <details class="qd-faq-item"${idx === 0 ? ' open' : ''}>
          <summary class="qd-faq-summary">
            <span class="qd-faq-no">Q${idx + 1}</span>
            <span class="qd-faq-q">${escapeHtml(t(faq.q, locale))}</span>
            <span class="qd-faq-chevron" aria-hidden="true">+</span>
          </summary>
          <div class="qd-faq-body">
            <p>${escapeHtml(t(faq.a, locale))}</p>
          </div>
        </details>
      `
    )
    .join('');

  return `
    <section class="qd-stage-hero">
      <div class="qd-eyebrow">${escapeHtml(t(data.eyebrow, locale))}</div>
      <h1 class="qd-h1">${escapeHtml(t(data.title, locale))}</h1>
      <p class="qd-lead">${escapeHtml(t(data.lead, locale))}</p>
    </section>

    <section class="qd-section">
      <div class="qd-track-header qd-track-a-header">
        <span class="qd-track-badge qd-badge-coral">${escapeHtml(t(data.trackA.badge, locale))}</span>
        <h2 class="qd-h2">${escapeHtml(t(data.trackA.title, locale))}</h2>
        <p class="qd-section-lead">${escapeHtml(t(data.trackA.subtitle, locale))}</p>
      </div>
      <div class="qd-grid-2">
        ${trackAHtml}
      </div>
    </section>

    <section class="qd-section qd-track-b-wrap">
      <div class="qd-track-header">
        <span class="qd-track-badge qd-badge-dashed">${escapeHtml(t(data.trackB.badge, locale))}</span>
        <h2 class="qd-h2">${escapeHtml(t(data.trackB.title, locale))}</h2>
        <p class="qd-section-lead">${escapeHtml(t(data.trackB.subtitle, locale))}</p>
      </div>
      <div class="qd-grid-3">
        ${trackBHtml}
      </div>
    </section>

    <section class="qd-section">
      <div class="qd-section-head">
        <span class="qd-mono-tag">FAQ · ZERO BARRIER</span>
        <h2 class="qd-h2">${escapeHtml(t(data.faqHeading, locale))}</h2>
      </div>
      <div class="qd-faq-list">
        ${faqHtml}
      </div>
    </section>
  `;
}

function renderOpenSourceStage(locale) {
  const copy = UI_COPY[locale];
  const data = OPEN_SOURCE_DATA;

  const statsHtml = data.orgStats
    .map(
      (st) => `
        <div class="qd-org-stat">
          <span class="qd-org-stat-label">${escapeHtml(t(st.label, locale))}</span>
          <strong class="qd-org-stat-val">${escapeHtml(st.value)}</strong>
        </div>
      `
    )
    .join('');

  const reposHtml = data.repos
    .map((repo) => {
      const outputsHtml = repo.outputs
        .map((out) => `<span class="qd-chip qd-chip-harbour">${escapeHtml(t(out, locale))}</span>`)
        .join('');
      return `
        <article class="qd-card qd-repo-card">
          <div class="qd-repo-top">
            <span class="qd-mono-tag qd-tag-coral">${escapeHtml(repo.pin)}</span>
            <span class="qd-mono-muted">${escapeHtml(t(repo.category, locale))}</span>
          </div>
          <h3 class="qd-repo-name">QundaoNative / <span>${escapeHtml(repo.name)}</span></h3>
          <p class="qd-card-text">${escapeHtml(t(repo.desc, locale))}</p>
          <div class="qd-chip-row">${outputsHtml}</div>
          <div class="qd-repo-actions">
            <a class="qd-btn qd-btn-secondary" href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(copy.openGithub)}
            </a>
          </div>
        </article>
      `;
    })
    .join('');

  return `
    <section class="qd-stage-hero">
      <div class="qd-eyebrow">${escapeHtml(t(data.eyebrow, locale))}</div>
      <h1 class="qd-h1">${escapeHtml(t(data.title, locale))}</h1>
      <p class="qd-lead">${escapeHtml(t(data.lead, locale))}</p>
      <div class="qd-org-banner">
        <div class="qd-org-stats">${statsHtml}</div>
        <a class="qd-btn qd-btn-primary" href="${escapeHtml(SITE_META.githubOrgUrl)}" target="_blank" rel="noopener noreferrer">
          github.com/QundaoNative ↗
        </a>
      </div>
    </section>

    <section class="qd-section">
      <div class="qd-section-head">
        <span class="qd-mono-tag">PINNED TOP 06 · PUBLIC REPOSITORIES</span>
        <h2 class="qd-h2">${escapeHtml(locale === 'en' ? 'Pinned Top 6 Repositories' : 'Pinned Top 6 公开仓库矩阵')}</h2>
      </div>
      <div class="qd-grid-2">
        ${reposHtml}
      </div>
    </section>

    <section class="qd-section">
      <div class="qd-boundary-box">
        <div class="qd-mono-tag">PRIVACY &amp; OPEN BOUNDARY</div>
        <h3>${escapeHtml(t(data.boundaryNote.title, locale))}</h3>
        <p>${escapeHtml(t(data.boundaryNote.desc, locale))}</p>
      </div>
    </section>
  `;
}

function renderJoinStage(locale, refCode = '', selectedPrivacy = 'role-only') {
  const copy = UI_COPY[locale];
  const data = JOIN_DATA;
  const { attend, cocreate, partner } = data.layers;

  const attendRemark = buildAttendRemark(locale, refCode);
  const speakerRemark = buildSpeakerRemark(locale, selectedPrivacy, refCode);
  const mailtoSubject = encodeURIComponent(
    refCode ? `${t(partner.mailtoSubject, locale)} [ref:${refCode}]` : t(partner.mailtoSubject, locale)
  );
  const mailtoHref = `mailto:${partner.email}?subject=${mailtoSubject}`;

  const attendMetaHtml = attend.meta
    .map((m) => `<span class="qd-chip">${escapeHtml(t(m, locale))}</span>`)
    .join('');

  const privacyBtnsHtml = cocreate.privacyOptions
    .map((opt) => {
      const active = opt.id === selectedPrivacy;
      return `
        <button
          type="button"
          class="qd-tier-btn${active ? ' is-active' : ''}"
          data-privacy-choice="${escapeHtml(opt.id)}"
          aria-pressed="${active ? 'true' : 'false'}"
        >
          ${escapeHtml(t(opt.label, locale))}
        </button>
      `;
    })
    .join('');

  const partnerBulletsHtml = partner.bullets
    .map((b) => `<li>${escapeHtml(t(b, locale))}</li>`)
    .join('');

  return `
    <section class="qd-stage-hero">
      <div class="qd-eyebrow">${escapeHtml(t(data.eyebrow, locale))}</div>
      <h1 class="qd-h1">${escapeHtml(t(data.title, locale))}</h1>
      <p class="qd-lead">${escapeHtml(t(data.lead, locale))}</p>
      ${
        refCode
          ? `<div class="qd-ref-pill" data-ref-banner><span class="qd-ref-dot" aria-hidden="true"></span>${escapeHtml(copy.refDetected)}: <code>?ref=${escapeHtml(refCode)}</code></div>`
          : `<div class="qd-ref-pill" data-ref-banner hidden></div>`
      }
    </section>

    <section class="qd-section">
      <div class="qd-join-grid">
        <article class="qd-card qd-join-card qd-join-primary">
          <div class="qd-mono-tag qd-tag-coral">${escapeHtml(attend.no)}</div>
          <h2 class="qd-join-title">${escapeHtml(t(attend.title, locale))}</h2>
          <div class="qd-join-audience">${escapeHtml(t(attend.audience, locale))}</div>
          <p class="qd-card-text">${escapeHtml(t(attend.desc, locale))}</p>
          <div class="qd-chip-row">${attendMetaHtml}</div>

          <div class="qd-wechat-box">
            <div class="qd-wechat-row">
              <span class="qd-mono-muted">WeChat ID</span>
              <strong class="qd-wechat-id">${escapeHtml(SITE_META.wechatId)}</strong>
            </div>
            <div class="qd-wechat-remark">
              <span>${escapeHtml(locale === 'en' ? 'Suggested note:' : '建议备注：')}</span>
              <code data-attend-remark>${escapeHtml(attendRemark)}</code>
            </div>
          </div>

          <div class="qd-join-actions">
            <button
              type="button"
              class="qd-btn qd-btn-primary"
              data-copy-text="${escapeHtml(SITE_META.wechatId)}"
              data-copy-toast="${escapeHtml(
                locale === 'en'
                  ? `Copied QundaoNative · Note: ${attendRemark}`
                  : `已复制 QundaoNative · 建议备注「${attendRemark}」`
              )}"
            >
              ${escapeHtml(copy.copyWechat)}
            </button>
            <button
              type="button"
              class="qd-btn qd-btn-secondary"
              data-copy-text="${escapeHtml(attendRemark)}"
              data-copy-remark-btn
            >
              ${escapeHtml(copy.copyRemark)}
            </button>
          </div>
        </article>

        <article class="qd-card qd-join-card">
          <div class="qd-mono-tag qd-tag-harbour">${escapeHtml(cocreate.no)}</div>
          <h2 class="qd-join-title">${escapeHtml(t(cocreate.title, locale))}</h2>
          <div class="qd-join-audience">${escapeHtml(t(cocreate.audience, locale))}</div>
          <p class="qd-card-text">${escapeHtml(t(cocreate.desc, locale))}</p>

          <div class="qd-privacy-picker">
            <div class="qd-picker-label">${escapeHtml(copy.privacyTierHint)}</div>
            <div class="qd-tier-group" role="group" aria-label="Speaker privacy tier">
              ${privacyBtnsHtml}
            </div>
            <div class="qd-wechat-remark">
              <span>${escapeHtml(locale === 'en' ? 'Generated note:' : '自动生成备注：')}</span>
              <code data-speaker-remark>${escapeHtml(speakerRemark)}</code>
            </div>
          </div>

          <div class="qd-join-actions">
            <button
              type="button"
              class="qd-btn qd-btn-dark"
              data-copy-text="${escapeHtml(`${SITE_META.wechatId} (${speakerRemark})`)}"
              data-speaker-copy-btn
            >
              ${escapeHtml(copy.copySpeakerNote)}
            </button>
            <a class="qd-btn qd-btn-secondary" href="${escapeHtml(cocreate.prUrl)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(copy.submitSkillPr)}
            </a>
          </div>
        </article>

        <article class="qd-card qd-join-card">
          <div class="qd-mono-tag">${escapeHtml(partner.no)}</div>
          <h2 class="qd-join-title">${escapeHtml(t(partner.title, locale))}</h2>
          <div class="qd-join-audience">${escapeHtml(t(partner.audience, locale))}</div>
          <p class="qd-card-text">${escapeHtml(t(partner.desc, locale))}</p>
          <ul class="qd-bullet-list">
            ${partnerBulletsHtml}
          </ul>

          <div class="qd-wechat-box">
            <div class="qd-wechat-row">
              <span class="qd-mono-muted">Email</span>
              <strong class="qd-wechat-id">${escapeHtml(partner.email)}</strong>
            </div>
          </div>

          <div class="qd-join-actions">
            <a class="qd-btn qd-btn-primary" href="${escapeHtml(mailtoHref)}">
              ${escapeHtml(copy.sendEmail)}
            </a>
            <button
              type="button"
              class="qd-btn qd-btn-secondary"
              data-copy-text="${escapeHtml(partner.email)}"
            >
              ${escapeHtml(copy.copyEmail)}
            </button>
            <a class="qd-inline-link" href="/field-notes" data-stage-link="field-notes">
              ${escapeHtml(copy.viewFieldNotes)}
            </a>
          </div>
        </article>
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
    case 'programs':
      return renderProgramsStage(locale);
    case 'open-source':
      return renderOpenSourceStage(locale);
    case 'join':
      return renderJoinStage(locale, state.refCode || '', state.privacyChoice || 'role-only');
    default:
      return renderManifestoStage(locale);
  }
}

export function renderSubpageMarkup(stageKey, locale = 'zh', options = {}) {
  const key = normalizeStageKey(stageKey);
  const loc = normalizeLocale(locale);
  const copy = UI_COPY[loc];
  const meta = getStageMeta(key, loc);
  const visited = Array.isArray(options.visitedStages) ? options.visitedStages : [];

  const currentIndex = STAGE_ORDER.indexOf(key);
  const nextKey = STAGE_ORDER[(currentIndex + 1) % STAGE_ORDER.length];
  const nextMeta = getStageMeta(nextKey, loc);

  const railLinksHtml = STAGE_ORDER.map((itemKey) => {
    const item = getStageMeta(itemKey, loc);
    const isActive = itemKey === key;
    const isVisited = visited.includes(itemKey);
    return `
      <a
        class="qd-rail-link${isActive ? ' is-active' : ''}${isVisited ? ' is-visited' : ''}"
        href="${escapeHtml(item.route)}"
        data-stage-link="${escapeHtml(itemKey)}"
        ${isActive ? 'aria-current="page"' : ''}
      >
        <span class="qd-rail-no">${escapeHtml(item.no)}</span>
        <span class="qd-rail-label">${escapeHtml(item.railLabel)}</span>
        <span class="qd-rail-dot" aria-hidden="true"></span>
      </a>
    `;
  }).join('');

  const mainHtml = renderStageContent(key, loc, options);

  return `
    <div class="qd-subpage" data-stage="${escapeHtml(key)}" data-locale="${escapeHtml(loc)}">
      <header class="qd-topbar">
        <div class="qd-topbar-left">
          <button type="button" class="qd-back-btn" data-back-to-map>
            <span aria-hidden="true">←</span>
            <span>${escapeHtml(copy.backToMap)}</span>
          </button>
          <span class="qd-stage-badge">STAGE ${escapeHtml(meta.no)} · ${escapeHtml(meta.route)}</span>
        </div>
        <div class="qd-topbar-right">
          <div class="qd-locale-switch" role="group" aria-label="${escapeHtml(copy.localeLabel)}">
            <button type="button" class="qd-locale-btn${loc === 'zh' ? ' is-active' : ''}" data-set-locale="zh" aria-pressed="${loc === 'zh' ? 'true' : 'false'}">中</button>
            <button type="button" class="qd-locale-btn${loc === 'en' ? ' is-active' : ''}" data-set-locale="en" aria-pressed="${loc === 'en' ? 'true' : 'false'}">EN</button>
          </div>
        </div>
      </header>

      <div class="qd-shell">
        <aside class="qd-rail" aria-label="Archipelago stages">
          <div class="qd-rail-brand">
            <strong>${escapeHtml(t(SITE_META.brand, loc))}</strong>
            <span>${escapeHtml(t(SITE_META.subtitle, loc))}</span>
          </div>
          <div class="qd-rail-heading">${escapeHtml(copy.railHeading)}</div>
          <nav class="qd-rail-nav">
            ${railLinksHtml}
            <div class="qd-rail-dlc" aria-disabled="true" title="${escapeHtml(t(UPCOMING_STAGE_DLC.tag, loc))}">
              <span class="qd-rail-no">${escapeHtml(UPCOMING_STAGE_DLC.no)}</span>
              <span class="qd-rail-label">${escapeHtml(t(UPCOMING_STAGE_DLC.label, loc))}</span>
            </div>
          </nav>
          <div class="qd-rail-foot">
            <div>${escapeHtml(SITE_META.coordinates)}</div>
            <div>${escapeHtml(copy.railHint)}</div>
          </div>
        </aside>

        <main class="qd-main">
          ${mainHtml}

          <nav class="qd-bottom-nav" aria-label="Stage navigation">
            <button type="button" class="qd-bottom-btn qd-bottom-back" data-back-to-map>
              ← ${escapeHtml(copy.backOverview)}
            </button>
            <a class="qd-bottom-btn qd-bottom-next" href="${escapeHtml(nextMeta.route)}" data-stage-link="${escapeHtml(nextKey)}">
              <span>${escapeHtml(copy.nextIslandPrefix)}${escapeHtml(nextMeta.no)} ${escapeHtml(nextMeta.railLabel)}</span>
              <span aria-hidden="true">→</span>
            </a>
          </nav>

          <footer class="qd-footer">
            <div>
              <strong>${escapeHtml(t(SITE_META.fullTitle, loc))}</strong>
              <span>· ${escapeHtml(SITE_META.slogan)}</span>
            </div>
            <div class="qd-footer-links">
              <a href="${escapeHtml(SITE_META.githubOrgUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="mailto:${escapeHtml(SITE_META.email)}">${escapeHtml(SITE_META.email)}</a>
            </div>
          </footer>
        </main>
      </div>

      <div class="qd-toast" data-toast role="status" aria-live="polite" hidden></div>

      <div class="qd-lightbox" data-lightbox role="dialog" aria-modal="true" aria-label="Photo Preview" hidden>
        <div class="qd-lightbox-backdrop" data-lightbox-close></div>
        <div class="qd-lightbox-dialog">
          <div class="qd-lightbox-bar">
            <span class="qd-mono-tag qd-tag-light" data-lightbox-vol></span>
            <div class="qd-lightbox-controls">
              <button type="button" class="qd-lb-btn" data-lightbox-prev aria-label="${escapeHtml(copy.lightboxPrev)}">←</button>
              <button type="button" class="qd-lb-btn" data-lightbox-next aria-label="${escapeHtml(copy.lightboxNext)}">→</button>
              <button type="button" class="qd-lb-btn qd-lb-close" data-lightbox-close aria-label="${escapeHtml(copy.lightboxClose)}">${escapeHtml(copy.lightboxClose)} ✕</button>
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
  let selectedPrivacy = 'role-only';
  let activeLightboxIndex = -1;
  let toastTimer = null;
  let unmounted = false;

  const visitedStages = markStageVisited(key);
  const refCode = getReferralCode();
  const photos = FIELD_NOTES_DATA.photos;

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
    }, 2200);
  }

  function updateLightboxView() {
    const lb = containerEl.querySelector('[data-lightbox]');
    if (!lb) return;
    if (activeLightboxIndex < 0 || activeLightboxIndex >= photos.length) {
      lb.hidden = true;
      delete document.documentElement.dataset.lightboxOpen;
      return;
    }
    const photo = photos[activeLightboxIndex];
    const imgEl = lb.querySelector('[data-lightbox-img]');
    const capEl = lb.querySelector('[data-lightbox-caption]');
    const volEl = lb.querySelector('[data-lightbox-vol]');
    if (imgEl) {
      imgEl.src = photo.src;
      imgEl.alt = t(photo.caption, activeLocale);
    }
    if (capEl) {
      capEl.textContent = t(photo.caption, activeLocale);
    }
    if (volEl) {
      volEl.textContent = `${photo.vol} · ${t(photo.tag, activeLocale)} (${activeLightboxIndex + 1}/${photos.length})`;
    }
    lb.hidden = false;
    document.documentElement.dataset.lightboxOpen = 'true';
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
      refCode,
      privacyChoice: selectedPrivacy,
    });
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

    // 3. Locale switcher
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

    // 4. Field Notes category filter
    const filterBtn = target.closest('[data-filter]');
    if (filterBtn) {
      const nextFilter = filterBtn.getAttribute('data-filter') || 'all';
      activeFilter = nextFilter;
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

    // 5. Lightbox triggers & controls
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

    // 6. Privacy tier selector on /join
    const privacyBtn = target.closest('[data-privacy-choice]');
    if (privacyBtn) {
      const nextPrivacy = privacyBtn.getAttribute('data-privacy-choice') || 'role-only';
      selectedPrivacy = nextPrivacy;
      const nextRemark = buildSpeakerRemark(activeLocale, selectedPrivacy, refCode);
      containerEl.querySelectorAll('[data-privacy-choice]').forEach((btn) => {
        const active = btn.getAttribute('data-privacy-choice') === selectedPrivacy;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      const remarkEl = containerEl.querySelector('[data-speaker-remark]');
      if (remarkEl) remarkEl.textContent = nextRemark;
      const copyBtn = containerEl.querySelector('[data-speaker-copy-btn]');
      if (copyBtn) {
        copyBtn.setAttribute('data-copy-text', `${SITE_META.wechatId} (${nextRemark})`);
      }
      return;
    }

    // 7. Copy buttons on /join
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
    if (activeLightboxIndex < 0) return;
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
