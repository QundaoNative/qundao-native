import { initArchipelagoScene, ISLAND_META, ISLAND_ORDER } from './archipelagoScene.js';

const VISITS = 'qundao-visited-stages';

function readVisits() {
  try {
    const saved = JSON.parse(localStorage.getItem(VISITS));
    if (Array.isArray(saved)) return new Set(ISLAND_ORDER.filter((id) => saved.includes(id)));
  } catch {
    // A private or damaged store should never disable navigation.
  }
  return new Set();
}

export function createOverworld(onSelectIsland) {
  const root = document.getElementById('overworld');
  const pinLayer = document.getElementById('island-pins');
  const dock = root.querySelector('.archipelago-dock');
  const bubble = document.getElementById('sail-bubble');
  const log = document.getElementById('exploration-log');
  const home = document.getElementById('brand-home');
  const pins = { dlc: pinLayer.querySelector('.dlc-pin') };
  const visited = readVisits();

  for (const id of ISLAND_ORDER) {
    const { no, label, sub } = ISLAND_META[id];
    const link = document.createElement('a');
    link.href = `/${id}`;
    link.dataset.island = id;
    link.title = `${label} · ${sub}`;
    link.className = 'dock-btn';
    link.innerHTML = `<b>${no}</b> <span>${label}</span>`;
    dock.append(link);

    const pin = link.cloneNode();
    pin.className = 'island-pin';
    pin.hidden = true;
    pin.innerHTML = `<b>${no}</b> <span>${label}<small>/${id}</small></span>`;
    pinLayer.append(pin);
    pins[id] = pin;
  }

  root.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-island]');
    if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onSelectIsland(link.dataset.island, event);
  });

  function updateLog() {
    log.textContent = `LOG · 已探索 ${visited.size}/5 岛`;
    for (const link of root.querySelectorAll('a[data-island]')) {
      const id = link.dataset.island;
      const seen = visited.has(id);
      link.classList.toggle('visited', seen);
      link.setAttribute('aria-label', `${ISLAND_META[id].no} ${link.title}${seen ? '，已探索' : ''}`);
    }
  }

  function recordVisit(id) {
    if (visited.has(id)) return;
    for (const key of readVisits()) visited.add(key);
    visited.add(id);
    updateLog();
    try {
      localStorage.setItem(VISITS, JSON.stringify([...visited]));
    } catch {
      // The in-memory log still works for this session.
    }
  }
  updateLog();

  function onPinsUpdate(points) {
    const edge = innerWidth <= 600 ? 49 : 66;
    for (const [id, point] of Object.entries(points)) {
      const pin = pins[id];
      pin.hidden = !point.visible || point.x < 0 || point.x > innerWidth || point.y < 48 || point.y > innerHeight;
      if (pin.hidden) continue;
      const x = Math.min(innerWidth - edge, Math.max(edge, point.x));
      pin.style.transform = `translate3d(${x.toFixed(1)}px,${point.y.toFixed(1)}px,0) translate(-50%,-100%)`;
      pin.classList.toggle('hovered', Boolean(point.hovered));
    }
  }

  function onBubbleUpdate(point) {
    if (!point?.visible) {
      bubble.hidden = true;
      return;
    }
    if (bubble.dataset.id !== point.id) {
      bubble.dataset.id = point.id;
      bubble.textContent = point.text;
      if (point.isMain) {
        const enter = document.createElement('button');
        enter.type = 'button';
        enter.textContent = '按 E / Enter 或点击进入关卡';
        enter.onclick = (event) => onSelectIsland(point.id, event);
        bubble.append(enter);
      }
    }
    bubble.hidden = false;
    const x = Math.min(innerWidth - 115, Math.max(115, point.x));
    const y = Math.min(innerHeight - 100, Math.max(160, point.y - 10));
    bubble.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%)`;
  }

  let scene;
  try {
    scene = initArchipelagoScene(root.querySelector('canvas'), {
      onSelectIsland, onPinsUpdate, onBubbleUpdate,
    });
  } catch (error) {
    // Preserve all five real links on devices without WebGL.
    console.warn('3D 地图不可用', error);
    root.classList.add('no-webgl');
    root.querySelector('.sailing-hint').textContent = '选择下方岛屿进入关卡';
  }

  home.addEventListener('click', () => scene?.resetOverview());
  const moods = root.querySelectorAll('.mood-switcher button');
  for (const button of moods) {
    button.addEventListener('click', () => {
      root.dataset.mood = button.dataset.mood;
      scene?.setMood(button.dataset.mood);
      for (const option of moods) option.setAttribute('aria-pressed', String(button === option));
    });
  }

  return { root, scene, home, recordVisit };
}
