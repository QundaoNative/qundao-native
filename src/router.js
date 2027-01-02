import { ISLAND_META, ISLAND_ORDER } from './archipelagoScene.js';
import { showSignpost, transition } from './transition.js';

const REF_STORAGE_KEY = 'qundao-ref';
const REF_PATTERN = /^[A-Za-z0-9_-]{1,40}$/;

function stageAtLocation() {
  const path = location.pathname.replace(/\/+$/, '');
  return ISLAND_ORDER.find((id) => path === `/${id}`) ?? null;
}

function sanitizeRef(value) {
  const candidate = String(value ?? '').trim();
  return REF_PATTERN.test(candidate) ? candidate : '';
}

function captureAndGetRef(mod) {
  try {
    const fromUrl = sanitizeRef(new URLSearchParams(location.search).get('ref'));
    if (fromUrl) {
      sessionStorage.setItem(REF_STORAGE_KEY, fromUrl);
      return fromUrl;
    }
    const fromMod = sanitizeRef(mod?.getReferralCode?.());
    if (fromMod) {
      sessionStorage.setItem(REF_STORAGE_KEY, fromMod);
      return fromMod;
    }
    return sanitizeRef(sessionStorage.getItem(REF_STORAGE_KEY));
  } catch {
    return sanitizeRef(new URLSearchParams(location.search).get('ref'))
      || sanitizeRef(mod?.getReferralCode?.());
  }
}

async function loadSubpages() {
  const mod = await import('./subpages.js');
  await import('./styles/subpages.css');
  return mod;
}

function eventPoint(event) {
  if (event?.detail === 0) return; // Keyboard activation has no pointer origin.
  const x = event?.clientX ?? event?.x;
  const y = event?.clientY ?? event?.y;
  if (Number.isFinite(x) && Number.isFinite(y)) return { x, y };
}

function isLightboxOpen() {
  if (document.documentElement.dataset.lightboxOpen === 'true') return true;
  const dialog = document.querySelector(
    'dialog[open], [role="dialog"]:not([hidden]):not([aria-hidden="true"]), .lightbox.open, .qd-lightbox.is-open'
  );
  return Boolean(dialog?.getClientRects().length);
}

export function startRouter(world) {
  const root = document.getElementById('subpage-root');
  let current = null;
  let mounted;
  let returnFocus;
  let busy = false;
  let pending;

  // Capture any valid initial ?ref= right away so subsequent pushStates always retain it.
  captureAndGetRef(null);

  // Warm both chunks outside the timed sequence, including on a cold first click.
  let ready = loadSubpages().catch(() => null);

  function mount(id, mod) {
    const locale = world.getLocale();
    mod.setLocale?.(locale);
    root.hidden = false;
    root.dataset.stage = id;
    root.scrollTop = 0;

    function updateTitle(loc) {
      const meta = mod.getStageMeta?.(id, loc);
      const fallbackLabel = ISLAND_META[id]?.labels?.[loc] ?? ISLAND_META[id]?.en ?? id;
      const brand = loc === 'en' ? 'Qundao' : (loc === 'zh-CN' ? '群岛' : '群島');
      document.documentElement.lang = loc;
      document.title = meta?.seoTitle || `${meta?.name || fallbackLabel} · ${brand}`;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl && meta?.seoDescription) {
        descEl.setAttribute('content', meta.seoDescription);
      }
    }

    updateTitle(locale);
    mounted = mod.mountSubpage(root, id, {
      locale,
      onBackToMap: (event) => navigate(null, event),
      onNavigateStage: (next, origin) => navigate(next, origin),
      onLocaleChange: (loc) => {
        const synced = world.setLocale(loc, { updateDoc: false });
        mod.setLocale?.(synced);
        updateTitle(synced);
      },
    });
    world.recordVisit(id);
    root.tabIndex = -1;
    root.focus({ preventScroll: true });
  }

  function swap(id, mod, pop) {
    if (!current) {
      returnFocus = document.activeElement;
      world.scene?.pause();
      world.root.hidden = true;
    } else {
      mounted?.unmount?.();
      mounted = null;
      root.replaceChildren();
    }
    if (!pop) {
      const refCode = captureAndGetRef(mod);
      const basePath = id ? (mod?.STAGE_ROUTES?.[id] ?? `/${id}`) : '/';
      const nextUrl = refCode ? `${basePath}?ref=${encodeURIComponent(refCode)}` : basePath;
      history.pushState({ stage: id }, '', nextUrl);
    }
    current = id;
    if (id) {
      mount(id, mod);
      return root;
    }

    delete root.dataset.stage;
    root.hidden = true;
    world.root.hidden = false;
    world.applyDocumentMeta();
    world.scene?.resume();
    const target = world.root.contains(returnFocus) && !returnFocus.hidden ? returnFocus : world.home;
    target.focus({ preventScroll: true });
    return world.root;
  }

  async function navigate(id, event, pop = false, { sound = true } = {}) {
    if (id !== null && !ISLAND_ORDER.includes(id)) return;
    // Back/Forward can fire while a frame is closing. Coalesce to the latest
    // location and never overwrite that history entry with a stale push.
    if (busy) {
      if (pop || !pending?.pop) pending = { id, event, pop };
      return;
    }
    if (id === current) return;
    busy = true;
    try {
      const mod = id ? await ready : null;
      if (pending?.pop) return;
      if (id && !mod) {
        // A missing/expired chunk can still be served by the static entry.
        ready = loadSubpages().catch(() => null);
        if (!pop) {
          const refCode = captureAndGetRef(null);
          location.assign(refCode ? `/${id}?ref=${encodeURIComponent(refCode)}` : `/${id}`);
        } else {
          const refCode = captureAndGetRef(null);
          history.replaceState(null, '', refCode ? `/?ref=${encodeURIComponent(refCode)}` : '/');
          if (current) swap(null, null, true);
        }
        return;
      }
      showSignpost(null);
      const prevStage = current;
      const from = current ? root : world.root;
      const origin = current && id
        ? eventPoint(event)
        : (world.scene?.getIslandScreenPos(id || current) ?? eventPoint(event));
      await transition({
        from,
        origin,
        getOpenOrigin: !id && prevStage ? () => world.scene?.getIslandScreenPos(prevStage) : null,
        returning: !id,
        targetMeta: id ? ISLAND_META[id] : null,
        sound,
        approach: !current && id ? () => world.scene?.pulseApproach(id) : null,
        swap: () => {
          if (!pending?.pop) return swap(id, mod, pop);
          world.scene?.resetOverview();
          return from;
        },
      });
      if (id && !pending) showSignpost(ISLAND_META[id], world.getLocale());
    } finally {
      busy = false;
      if (pending) {
        const next = pending;
        pending = null;
        navigate(next.id, next.event, next.pop);
      }
    }
  }

  window.addEventListener('popstate', () => navigate(stageAtLocation(), null, true));
  // Bubble phase ensures a subpage's capture-phase lightbox Escape handler runs first.
  window.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.repeat || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    if (current && event.key === 'Escape') {
      if (isLightboxOpen()) return;
      event.preventDefault();
      navigate(null);
    } else if (!current && !event.target.isContentEditable && !event.target.closest?.('input, textarea, select')) {
      if (/^[1-4]$/.test(event.key)) {
        event.preventDefault();
        navigate(ISLAND_ORDER[Number(event.key) - 1]);
      } else if (event.key === 'Escape') {
        world.scene?.resetOverview();
      }
    }
  });

  const initial = stageAtLocation();
  if (initial) navigate(initial, null, true, { sound: false });
  return navigate;
}
