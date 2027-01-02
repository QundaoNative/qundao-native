import { initArchipelagoScene, ISLAND_META, ISLAND_ORDER, ISLET_BUBBLES } from './archipelagoScene.js';

const VISITS_KEY = 'qundao-visited-stages';
const LOCALE_KEY = 'qundao-locale';
export const LOCALE_ORDER = ['zh-HK', 'zh-CN', 'en'];

const OVERWORLD_COPY = {
  'zh-HK': {
    docTitle: '群島 Qundao｜香港 AI 社群',
    mapAria: '群島大地圖',
    canvasAria: '群島 3D 互動微縮群島',
    brandName: '群島',
    brandSub: '｜香港青年社群',
    kicker: '香港青年 AI 創造者社群',
    tagline: 'Independent Minds. Connected Possibilities.',
    intro: ['群島（Qundao，簡體「群岛」）在香港銅鑼灣舉辦', '開放麥與實戰工作坊', '，讓 AI 創作者交流實際做法。'],
    homeAria: '群島｜香港青年社群，返回全景',
    moodAria: '切換群島光線',
    moods: { day: '晴晝', sunset: '維港日落', night: '暖燈夜航' },
    localeAria: '切換語言',
    pinsAria: '地圖上的關卡',
    dockAria: '快速進入關卡',
    logText: (n) => `LOG · 已探索 ${n}/${ISLAND_ORDER.length} 島`,
    visitedSuffix: '，已探索',
    sailingHintHtml: '<kbd>WASD</kbd> / 方向鍵開船 · <kbd>Space</kbd> 鳴笛 · <kbd>E</kbd> 靠岸 · 點島或按 <kbd>1-4</kbd> 進入關卡',
    noWebglHint: '選擇下方島嶼進入關卡',
    bubbleEnterBtn: '按 E / Enter 或點擊進入關卡',
  },
  'zh-CN': {
    docTitle: '群岛 Qundao｜香港 AI 社群',
    mapAria: '群岛大地图',
    canvasAria: '群岛 3D 交互微缩群岛',
    brandName: '群岛',
    brandSub: '｜香港青年社群',
    kicker: '香港青年 AI 创造者社群',
    tagline: 'Independent Minds. Connected Possibilities.',
    intro: ['群岛（Qundao，繁体「群島」）在香港铜锣湾举办', '开放麦与实战工作坊', '，让 AI 创作者交流实际做法。'],
    homeAria: '群岛｜香港青年社群，返回全景',
    moodAria: '切换群岛光线',
    moods: { day: '晴昼', sunset: '维港日落', night: '暖灯夜航' },
    localeAria: '切换语言',
    pinsAria: '地图上的关卡',
    dockAria: '快速进入关卡',
    logText: (n) => `LOG · 已探索 ${n}/${ISLAND_ORDER.length} 岛`,
    visitedSuffix: '，已探索',
    sailingHintHtml: '<kbd>WASD</kbd> / 方向键开船 · <kbd>Space</kbd> 鸣笛 · <kbd>E</kbd> 靠岸 · 点岛或按 <kbd>1-4</kbd> 进入关卡',
    noWebglHint: '选择下方岛屿进入关卡',
    bubbleEnterBtn: '按 E / Enter 或点击进入关卡',
  },
  en: {
    docTitle: 'Qundao | Hong Kong Youth Community',
    mapAria: 'Qundao Archipelago Overworld',
    canvasAria: 'Qundao 3D Interactive Miniature Archipelago',
    brandName: 'Qundao',
    brandSub: ' · Hong Kong Youth Community',
    kicker: 'Hong Kong Youth Community',
    tagline: 'Independent Minds. Connected Possibilities.',
    intro: ['In Causeway Bay, we hold ', 'open mics and hands-on workshops', ' where creators share how they use AI.'],
    homeAria: 'Qundao — Hong Kong Youth Community, reset overview',
    moodAria: 'Switch archipelago lighting',
    moods: { day: 'Day', sunset: 'Sunset', night: 'Night' },
    localeAria: 'Switch language',
    pinsAria: 'Archipelago stages',
    dockAria: 'Quick jump to stages',
    logText: (n) => `LOG · ${n}/${ISLAND_ORDER.length} EXPLORED`,
    visitedSuffix: ', explored',
    sailingHintHtml: '<kbd>WASD</kbd> / Arrows to sail · <kbd>Space</kbd> horn · <kbd>E</kbd> dock · Click island or press <kbd>1-4</kbd>',
    noWebglHint: 'Select an island below to enter',
    bubbleEnterBtn: 'Press E / Enter or click to enter',
  },
};

export function normalizeLocale(loc) {
  if (loc === 'en') return 'en';
  if (loc === 'zh-CN') return 'zh-CN';
  return 'zh-HK';
}

export function readStoredLocale() {
  try {
    const saved = localStorage.getItem(LOCALE_KEY);
    if (saved && LOCALE_ORDER.includes(saved)) return saved;
  } catch {
    // Ignore private mode / storage errors.
  }
  return 'zh-HK';
}

function persistLocale(loc) {
  try {
    localStorage.setItem(LOCALE_KEY, loc);
  } catch {
    // Ignore storage errors.
  }
}

function readVisits() {
  try {
    const saved = JSON.parse(localStorage.getItem(VISITS_KEY));
    if (Array.isArray(saved)) {
      const filtered = ISLAND_ORDER.filter((id) => saved.includes(id));
      if (filtered.length !== saved.length) {
        try {
          localStorage.setItem(VISITS_KEY, JSON.stringify(filtered));
        } catch {
          // Ignore storage write errors.
        }
      }
      return new Set(filtered);
    }
  } catch {
    // A private or damaged store should never disable navigation.
  }
  return new Set();
}

export function createOverworld(onSelectIsland) {
  const root = document.getElementById('overworld');
  const canvas = root.querySelector('canvas');
  const pinLayer = document.getElementById('island-pins');
  const dock = root.querySelector('.archipelago-dock');
  const bubble = document.getElementById('sail-bubble');
  const home = document.getElementById('brand-home');
  const brandStrong = home.querySelector('strong');
  const brandSub = home.querySelector('span');
  const moodGroup = root.querySelector('.mood-switcher');
  const moods = root.querySelectorAll('.mood-switcher button');
  const localeGroup = root.querySelector('.locale-switcher');
  const localeButtons = root.querySelectorAll('.locale-switcher button[data-locale]');
  const titleKicker = root.querySelector('.map-kicker');
  const titleH1 = root.querySelector('.map-title h1');
  const titleTagline = root.querySelector('.map-tagline');
  const introParts = root.querySelectorAll('.map-intro > *');
  const sailingHint = root.querySelector('.sailing-hint');

  const pins = {};
  const dockLinks = new Map([...dock.querySelectorAll('a[data-island]')].map((link) => [link.dataset.island, link]));
  const visited = readVisits();
  let currentLocale = readStoredLocale();
  let lastBubblePoint = null;
  let webglAvailable = true;

  for (const id of ISLAND_ORDER) {
    const { no } = ISLAND_META[id];
    const link = dockLinks.get(id);

    const pin = document.createElement('a');
    pin.href = `/${id}`;
    pin.dataset.island = id;
    pin.className = 'island-pin';
    pin.hidden = true;
    pin.innerHTML = `<span class="pin-reticle" aria-hidden="true"><i class="rc tl"></i><i class="rc tr"></i><i class="rc bl"></i><i class="rc br"></i><svg class="pin-diamond" viewBox="0 0 16 16" width="10" height="10"><path d="M8 0L10.2 5.8L16 8L10.2 10.2L8 16L5.8 10.2L0 8L5.8 5.8Z" fill="currentColor"/></svg></span><span class="pin-badge"><span class="pin-star" aria-hidden="true">✦</span><b>${no}</b></span><span class="pin-text"><em class="pin-name"></em><small>/${id}</small></span>`;
    pinLayer.append(pin);
    pins[id] = pin;

    const syncDockHover = (active) => pin.classList.toggle('dock-hovered', active);
    link.addEventListener('pointerenter', () => syncDockHover(true));
    link.addEventListener('pointerleave', () => syncDockHover(false));
    link.addEventListener('focus', () => syncDockHover(true));
    link.addEventListener('blur', () => syncDockHover(false));
  }

  root.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-island]');
    if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onSelectIsland(link.dataset.island, event);
  });

  function getBubbleCopy(id, isMain) {
    if (isMain && ISLAND_META[id]) {
      const meta = ISLAND_META[id];
      const label = meta.labels[currentLocale] ?? meta.labels['zh-HK'];
      const sub = meta.subs[currentLocale] ?? meta.subs['zh-HK'];
      return `${label} · ${sub}`;
    }
    const entry = ISLET_BUBBLES[id];
    return entry?.copy?.[currentLocale] ?? entry?.copy?.['zh-HK'] ?? '';
  }

  function renderBubbleContent(point) {
    const copy = OVERWORLD_COPY[currentLocale];
    bubble.dataset.id = point.id;
    bubble.dataset.locale = currentLocale;
    bubble.textContent = getBubbleCopy(point.id, point.isMain);
    if (point.isMain) {
      const enter = document.createElement('button');
      enter.type = 'button';
      enter.textContent = copy.bubbleEnterBtn;
      enter.onclick = (event) => onSelectIsland(point.id, event);
      bubble.append(enter);
    }
  }

  function updateLog() {
    for (const link of root.querySelectorAll('.archipelago-dock a[data-island], .island-pin')) {
      const id = link.dataset.island;
      const meta = ISLAND_META[id];
      const label = meta.labels[currentLocale] ?? meta.labels['zh-HK'];
      const sub = meta.subs[currentLocale] ?? meta.subs['zh-HK'];
      link.title = `${label} · ${sub}`;
      link.setAttribute('aria-label', `${meta.no} ${label} · ${sub}`);
    }
  }

  function applyDocumentMeta() {
    const copy = OVERWORLD_COPY[currentLocale];
    document.documentElement.lang = currentLocale;
    document.title = copy.docTitle;
  }

  function applyLocaleUI() {
    const copy = OVERWORLD_COPY[currentLocale];
    root.dataset.locale = currentLocale;
    root.setAttribute('aria-label', copy.mapAria);
    canvas?.setAttribute('aria-label', copy.canvasAria);
    home.setAttribute('aria-label', copy.homeAria);
    brandStrong.textContent = copy.brandName;
    brandSub.textContent = copy.brandSub;

    moodGroup?.setAttribute('aria-label', copy.moodAria);
    for (const button of moods) {
      const key = button.dataset.mood;
      if (copy.moods[key]) button.textContent = copy.moods[key];
    }

    localeGroup?.setAttribute('aria-label', copy.localeAria);
    for (const button of localeButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.locale === currentLocale));
    }

    if (titleKicker) titleKicker.textContent = copy.kicker;
    if (titleH1) titleH1.textContent = copy.brandName;
    if (titleTagline) titleTagline.textContent = copy.tagline;
    introParts.forEach((part, index) => { part.textContent = copy.intro[index]; });
    pinLayer.setAttribute('aria-label', copy.pinsAria);
    dock.setAttribute('aria-label', copy.dockAria);

    for (const id of ISLAND_ORDER) {
      const meta = ISLAND_META[id];
      const label = meta.labels[currentLocale] ?? meta.labels['zh-HK'];
      const dockLabel = meta.dockLabels?.[currentLocale] ?? label;
      const shortLabel = meta.shortLabels?.[currentLocale] ?? dockLabel;
      const dockLink = dockLinks.get(id);
      dockLink.querySelector('.dock-label-full').textContent = dockLabel;
      dockLink.querySelector('.dock-label-short').textContent = shortLabel;
      pins[id].querySelector('.pin-name').textContent = label;
    }

    if (sailingHint) {
      if (webglAvailable) sailingHint.innerHTML = copy.sailingHintHtml;
      else sailingHint.textContent = copy.noWebglHint;
    }

    updateLog();

    if (lastBubblePoint?.visible && !bubble.hidden) {
      renderBubbleContent(lastBubblePoint);
    }
  }

  function setLocale(loc, { updateDoc = false } = {}) {
    const normalized = normalizeLocale(loc);
    currentLocale = normalized;
    persistLocale(normalized);
    applyLocaleUI();
    if (updateDoc || !root.hidden) {
      applyDocumentMeta();
    }
    return normalized;
  }

  function getLocale() {
    return currentLocale;
  }

  function recordVisit() {
    // Exploration log badge intentionally removed per v4 minimal HUD.
  }

  function onPinsUpdate(points) {
    for (const [id, point] of Object.entries(points)) {
      const pin = pins[id];
      if (!pin) continue;
      pin.hidden = !point.visible || point.x < 0 || point.x > innerWidth || point.y < 48 || point.y > innerHeight;
      if (pin.hidden) continue;
      const half = Math.max(54, Math.ceil((pin.offsetWidth || 120) / 2) + 8);
      const x = Math.min(innerWidth - half, Math.max(half, point.x));
      pin.style.transform = `translate3d(${x.toFixed(1)}px,${point.y.toFixed(1)}px,0) translate(-50%,-100%)`;
      pin.classList.toggle('hovered', Boolean(point.hovered));
    }
  }

  function onBubbleUpdate(point) {
    lastBubblePoint = point;
    if (!point?.visible) {
      bubble.hidden = true;
      return;
    }
    if (bubble.dataset.id !== point.id || bubble.dataset.locale !== currentLocale) {
      renderBubbleContent(point);
    }
    bubble.hidden = false;
    const x = Math.min(innerWidth - 115, Math.max(115, point.x));
    const y = Math.min(innerHeight - 100, Math.max(160, point.y - 10));
    bubble.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
  }

  let scene;
  try {
    scene = initArchipelagoScene(canvas, {
      onSelectIsland,
      onPinsUpdate,
      onBubbleUpdate,
    });
  } catch (error) {
    // Preserve all four real links on devices without WebGL.
    webglAvailable = false;
    console.warn('3D 地图不可用', error);
    root.classList.add('no-webgl');
  }

  applyLocaleUI();
  applyDocumentMeta();

  home.addEventListener('click', () => scene?.resetOverview());

  for (const button of moods) {
    button.addEventListener('click', () => {
      root.dataset.mood = button.dataset.mood;
      scene?.setMood(button.dataset.mood);
      for (const option of moods) option.setAttribute('aria-pressed', String(button === option));
    });
  }

  for (const button of localeButtons) {
    button.addEventListener('click', () => {
      setLocale(button.dataset.locale, { updateDoc: true });
    });
  }

  return {
    root,
    scene,
    home,
    recordVisit,
    getLocale,
    setLocale,
    applyDocumentMeta,
  };
}
