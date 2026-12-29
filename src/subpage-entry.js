import './styles/subpages.css';
import {
  STAGE_ORDER,
  STAGE_ROUTES,
  getLocale,
  getStageMeta,
  getReferralCode,
  mountSubpage,
} from './subpages.js';

const rootEl = document.getElementById('subpage-root');

window.addEventListener('pageshow', () => {
  document.querySelectorAll('.qd-exit-veil').forEach((el) => el.remove());
});

function resolveStageFromPath(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  const found = STAGE_ORDER.find((key) => STAGE_ROUTES[key] === clean);
  return found || null;
}

function updateDocumentHead(stageKey, locale) {
  const meta = getStageMeta(stageKey, locale);
  document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN';
  document.title = meta.seoTitle;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', meta.seoDescription);
  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) canonicalEl.setAttribute('href', `https://qundao.world${meta.route}`);
}

function navigateBackToMap(event) {
  const refCode = getReferralCode();
  const targetUrl = refCode ? `/?ref=${encodeURIComponent(refCode)}` : '/';

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const veil = document.createElement('div');
  veil.className = reduceMotion ? 'qd-exit-veil qd-exit-fade' : 'qd-exit-veil';

  if (!reduceMotion && event && typeof event.clientX === 'number' && typeof event.clientY === 'number') {
    veil.style.setProperty('--iris-x', `${event.clientX}px`);
    veil.style.setProperty('--iris-y', `${event.clientY}px`);
  }

  document.body.appendChild(veil);
  requestAnimationFrame(() => {
    veil.classList.add('is-closing');
  });

  window.setTimeout(() => {
    window.location.href = targetUrl;
  }, reduceMotion ? 90 : 220);
}

if (rootEl) {
  let currentStage =
    resolveStageFromPath(window.location.pathname) ||
    rootEl.dataset.stage ||
    document.body.dataset.stage ||
    'manifesto';

  let currentInstance = null;

  function renderStage(stageKey, { pushState = false } = {}) {
    if (currentInstance && typeof currentInstance.unmount === 'function') {
      currentInstance.unmount();
    }
    currentStage = stageKey;
    rootEl.dataset.stage = stageKey;
    document.body.dataset.stage = stageKey;

    const locale = getLocale();
    const refCode = getReferralCode();

    if (pushState) {
      const nextUrl = refCode
        ? `${STAGE_ROUTES[stageKey]}?ref=${encodeURIComponent(refCode)}`
        : STAGE_ROUTES[stageKey];
      window.history.pushState({ stage: stageKey }, '', nextUrl);
    }

    updateDocumentHead(stageKey, locale);

    currentInstance = mountSubpage(rootEl, stageKey, {
      locale,
      onBackToMap: navigateBackToMap,
      onNavigateStage: (nextStageKey) => {
        renderStage(nextStageKey, { pushState: true });
        window.scrollTo({ top: 0, behavior: 'instant' });
      },
      onLocaleChange: (nextLocale) => {
        updateDocumentHead(currentStage, nextLocale);
      },
    });
  }

  window.addEventListener('popstate', () => {
    const nextStage = resolveStageFromPath(window.location.pathname);
    if (nextStage && nextStage !== currentStage) {
      renderStage(nextStage, { pushState: false });
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (!nextStage) {
      window.location.reload();
    }
  });

  renderStage(currentStage, { pushState: false });
}
