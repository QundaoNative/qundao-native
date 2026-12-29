import './style.css';
import { initArchipelagoScene, ISLAND_META } from './archipelagoScene.js';
import { ISLAND_CONTENT, ISLAND_ORDER } from './content.js';

const canvas = document.getElementById('archipelago-canvas');
const pinsContainer = document.getElementById('island-pins');
const sailBubble = document.getElementById('sail-bubble');
const drawerBadge = document.getElementById('drawer-badge');
const drawerBody = document.getElementById('drawer-body');
const drawerClose = document.getElementById('drawer-close');
const prevBtn = document.getElementById('prev-island-btn');
const nextBtn = document.getElementById('next-island-btn');
const brandHomeBtn = document.getElementById('brand-home');
const moodButtons = Array.from(document.querySelectorAll('.mood-btn'));
const dockButtons = Array.from(document.querySelectorAll('.dock-btn'));

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

let currentIsland = 'overview';

// Create floating 3D-tracked HTML pins for the 5 islands
const pinElements = {};
ISLAND_ORDER.forEach((id) => {
  const meta = ISLAND_META[id];
  const btn = document.createElement('button');
  btn.className = 'island-pin';
  btn.type = 'button';
  btn.dataset.island = id;
  btn.innerHTML = `
    <span class="pin-emoji">${meta.emoji}</span>
    <span class="pin-copy">
      <strong>${meta.label}</strong>
      <span>${meta.sub}</span>
    </span>
  `;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    selectIsland(id);
  });
  pinsContainer.appendChild(btn);
  pinElements[id] = btn;
});

function renderIslandContent(id) {
  const data = ISLAND_CONTENT[id];
  if (!data) return;

  drawerBadge.textContent = `${data.emoji} ${data.badge}`;

  let html = `
    <h2 class="drawer-title">${data.title}</h2>
    <div class="drawer-subtitle">${data.subtitle}</div>
    <p class="drawer-lead">${data.lead}</p>
  `;

  if (id === 'hub') {
    html += `
      <div class="metrics-grid">
        ${data.metrics
          .map(
            (m) => `
          <div class="metric-card">
            <div class="metric-value">${m.value}</div>
            <div class="metric-label">${m.label}</div>
            <div class="metric-note">${m.note}</div>
          </div>`
          )
          .join('')}
      </div>
      <div class="pillars-list">
        ${data.pillars
          .map(
            (p) => `
          <div class="pillar-card">
            <div class="pillar-no">${p.no}</div>
            <h4>${p.name}</h4>
            <p>${p.text}</p>
          </div>`
          )
          .join('')}
      </div>
    `;
  } else if (id === 'why') {
    html += `
      <div class="manifesto-box">“${data.manifesto}”</div>
      <div class="values-grid">
        ${data.values
          .map(
            (v) => `
          <div class="value-card">
            <strong>${v.en}</strong>
            <span>${v.zh}</span>
            <p>${v.desc}</p>
          </div>`
          )
          .join('')}
      </div>
    `;
  } else if (id === 'programs') {
    html += `
      <div class="program-list">
        ${data.items
          .map(
            (item) => `
          <div class="program-card">
            <div class="program-top">
              <span class="program-no">${item.no}</span>
              <span class="program-status">${item.status}</span>
            </div>
            <h4>${item.name}</h4>
            <p>${item.desc}</p>
            <div class="tag-row">
              ${item.tags.map((t) => `<span class="tag-chip">${t}</span>`).join('')}
            </div>
          </div>`
          )
          .join('')}
      </div>
      ${
        data.tips?.length
          ? `<div class="program-tips-grid">
              ${data.tips
                .map(
                  (tip) => `
                <div class="program-tip-card">
                  <div class="program-tip-head">
                    <span class="program-tip-no">${tip.no}</span>
                    <h5>${tip.q}</h5>
                  </div>
                  <p>${tip.a}</p>
                </div>`
                )
                .join('')}
            </div>`
          : ''
      }
    `;
  } else if (id === 'events') {
    html += `
      ${
        data.highlights?.length
          ? `<div class="bar-highlights">
              ${data.highlights.map((h) => `<span class="bar-highlight-chip">${h}</span>`).join('')}
            </div>`
          : ''
      }
      <div class="photo-grid">
        ${data.photos
          .map(
            (ph, idx) => `
          <button class="photo-tile" type="button" data-photo-idx="${idx}" aria-label="放大查看：${ph.caption}">
            <img src="${ph.src}" alt="${ph.caption}" loading="lazy" />
            <span class="photo-cap">${ph.tag}</span>
          </button>`
          )
          .join('')}
      </div>
      <div class="timeline-list">
        ${data.timeline
          .map(
            (ev) => `
          <article class="event-card">
            <div class="event-meta">
              <span>${ev.vol} · ${ev.date}</span>
              <span>${ev.location}</span>
            </div>
            <h4>${ev.name}</h4>
            <p>${ev.desc}</p>
            ${
              ev.link
                ? `<a class="event-ext" href="${ev.link.url}" target="_blank" rel="noopener noreferrer">${ev.link.label}</a>`
                : ''
            }
          </article>`
          )
          .join('')}
      </div>
      <p class="footnote">${data.footnote}</p>
    `;
  } else if (id === 'join') {
    html += `
      <div class="wechat-card">
        <div class="wechat-info">
          <span class="wechat-label">${data.wechat.label || '客服微信 · WeChat'}</span>
          <strong class="wechat-id">${data.wechat.id}</strong>
          <span class="wechat-note">${data.wechat.note}</span>
        </div>
        <button class="copy-wx-btn" type="button" data-copy-wx="${data.wechat.id}">复制微信号</button>
      </div>
      <div class="hosts-grid">
        ${data.hosts
          .map(
            (host) => `
          <a class="host-card" href="${host.url}" target="_blank" rel="noopener noreferrer" aria-label="前往 ${host.name} 小红书主页">
            <span class="host-ext-arrow" aria-hidden="true">↗</span>
            <div class="host-top">
              <div class="host-avatar-wrap">
                <img class="host-avatar" src="${host.avatar}" alt="${host.name}" loading="lazy" />
                <span class="host-xhs-dot" aria-hidden="true">红</span>
              </div>
              <div class="host-metrics">
                <span class="host-fans-num">${host.fans}</span>
                <span class="host-fans-label">粉丝 · ${host.likes}</span>
              </div>
            </div>
            <div class="host-identity">
              <h4>${host.name}</h4>
              <span class="host-badge">${host.badge}</span>
            </div>
            <p class="host-bio">${host.bio}</p>
          </a>`
          )
          .join('')}
      </div>
    `;
  }

  drawerBody.innerHTML = html;
  drawerBody.scrollTop = 0;

  if (id === 'join') {
    const copyBtn = drawerBody.querySelector('.copy-wx-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const wxId = copyBtn.dataset.copyWx;
        try {
          await navigator.clipboard.writeText(wxId);
          copyBtn.textContent = '已复制 ✓';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyBtn.textContent = '复制微信号';
            copyBtn.classList.remove('copied');
          }, 2000);
        } catch {
          copyBtn.textContent = wxId;
        }
      });
    }
  }

  // Bind photo lightbox clicks
  if (id === 'events') {
    drawerBody.querySelectorAll('.photo-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        const idx = Number(tile.dataset.photoIdx);
        const ph = data.photos[idx];
        if (!ph) return;
        lightboxImg.src = ph.src;
        lightboxImg.alt = ph.caption;
        lightboxCaption.textContent = ph.caption;
        lightbox.classList.add('open');
      });
    });
  }
}

function updateUIState() {
  const isOpen = currentIsland !== 'overview';
  document.body.classList.toggle('island-open', isOpen);

  dockButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.island === currentIsland);
  });

  ISLAND_ORDER.forEach((id) => {
    const el = pinElements[id];
    el.classList.toggle('active', id === currentIsland);
    el.classList.toggle('dimmed', isOpen && id !== currentIsland);
  });
}

const sceneCtrl = initArchipelagoScene(canvas, {
  initialMood: 'day',
  onSelectIsland(id) {
    selectIsland(id);
  },
  onPinsUpdate(pins) {
    ISLAND_ORDER.forEach((id) => {
      const p = pins[id];
      const el = pinElements[id];
      if (!p || !el) return;
      el.style.display = p.visible ? 'inline-flex' : 'none';
      el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      el.classList.toggle('hovered', p.hovered);
    });
  },
  onBubbleUpdate(bubble) {
    if (!bubble || !bubble.visible) {
      sailBubble.classList.remove('visible');
      return;
    }
    const sub = bubble.isMain ? '<span class="bubble-sub">按 E / Enter 靠岸查看详情</span>' : '';
    const contentKey = bubble.id;
    if (sailBubble.dataset.activeId !== contentKey) {
      sailBubble.dataset.activeId = contentKey;
      sailBubble.innerHTML = `${bubble.text}${sub}`;
    }
    sailBubble.style.left = `${bubble.x.toFixed(1)}px`;
    sailBubble.style.top = `${(bubble.y - 16).toFixed(1)}px`;
    sailBubble.classList.add('visible');
  },
});

function selectIsland(id) {
  currentIsland = id;
  sceneCtrl.focusIsland(id);
  if (id !== 'overview') {
    renderIslandContent(id);
  }
  updateUIState();
}

// Navigation controls
brandHomeBtn.addEventListener('click', () => selectIsland('overview'));
drawerClose.addEventListener('click', () => selectIsland('overview'));

dockButtons.forEach((btn) => {
  btn.addEventListener('click', () => selectIsland(btn.dataset.island));
});

prevBtn.addEventListener('click', () => {
  const idx = ISLAND_ORDER.indexOf(currentIsland);
  const nextIdx = (idx - 1 + ISLAND_ORDER.length) % ISLAND_ORDER.length;
  selectIsland(ISLAND_ORDER[nextIdx]);
});

nextBtn.addEventListener('click', () => {
  const idx = ISLAND_ORDER.indexOf(currentIsland);
  const nextIdx = (idx + 1) % ISLAND_ORDER.length;
  selectIsland(ISLAND_ORDER[nextIdx]);
});

// Mood switcher
moodButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mood = btn.dataset.mood;
    document.body.dataset.mood = mood;
    sceneCtrl.setMood(mood);
    moodButtons.forEach((b) => b.classList.toggle('active', b === btn));
  });
});

// Lightbox close
function closeLightbox() {
  lightbox.classList.remove('open');
}
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Keyboard navigation
window.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('open')) {
    if (e.key === 'Escape') closeLightbox();
    return;
  }
  if (e.key === 'Escape') {
    selectIsland('overview');
  } else if (e.key >= '1' && e.key <= '5') {
    selectIsland(ISLAND_ORDER[Number(e.key) - 1]);
  } else if (e.key === 'ArrowRight' && currentIsland !== 'overview') {
    nextBtn.click();
  } else if (e.key === 'ArrowLeft' && currentIsland !== 'overview') {
    prevBtn.click();
  }
});

updateUIState();