const ENTER = { close: 145, reveal: 225, end: 390 };
const EXIT = { close: 110, reveal: 145, end: 280 };

let discoveryAudioCtx = null;

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

function playDiscoveryChime(returning) {
  if (prefersReducedMotion()) return;
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!discoveryAudioCtx) discoveryAudioCtx = new AC();
    if (discoveryAudioCtx.state === 'suspended') discoveryAudioCtx.resume().catch(() => {});
    const now = discoveryAudioCtx.currentTime;

    // Gentle Zelda-inspired crystalline discovery chime:
    // Entering an island: bright ascending 3-note triad (E5 -> G#5 -> B5)
    // Returning to map: soft resolving 2-note interval (B5 -> E5)
    const notes = returning ? [987.77, 659.25] : [659.25, 830.61, 987.77];
    const step = returning ? 0.044 : 0.046;
    const peak = returning ? 0.026 : 0.032;

    notes.forEach((freq, idx) => {
      const t0 = now + idx * step;
      const dur = idx === notes.length - 1 ? 0.16 : 0.085;

      const osc = discoveryAudioCtx.createOscillator();
      const harmonic = discoveryAudioCtx.createOscillator();
      const gain = discoveryAudioCtx.createGain();
      const hGain = discoveryAudioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(peak, t0 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      hGain.gain.setValueAtTime(0.0001, t0);
      hGain.gain.linearRampToValueAtTime(peak * 0.22, t0 + 0.008);
      hGain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * 0.65);

      osc.connect(gain);
      harmonic.connect(hGain);
      gain.connect(discoveryAudioCtx.destination);
      hGain.connect(discoveryAudioCtx.destination);

      osc.start(t0);
      harmonic.start(t0);
      osc.stop(t0 + dur + 0.02);
      harmonic.stop(t0 + dur + 0.02);
    });
  } catch {
    // Silently ignore Web Audio restrictions.
  }
}

function clampOrigin(origin) {
  const x = Math.max(0, Math.min(innerWidth, origin?.x ?? innerWidth / 2));
  const y = Math.max(0, Math.min(innerHeight, origin?.y ?? innerHeight / 2));
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 2;
  return { x, y, radius };
}

function irisFrames(origin) {
  const { x, y, radius } = clampOrigin(origin);
  const circle = (scale) => `circle(${radius * scale}px at ${x}px ${y}px)`;
  // Fast sweep into 3 crisp cave-iris steps at the rim.
  return [
    { clipPath: circle(1), easing: 'cubic-bezier(.35,0,.74,.6)' },
    { clipPath: circle(0.24), offset: 0.66, easing: 'steps(3, end)' },
    { clipPath: circle(0) },
  ];
}

function createCompassOverlay(origin, timing, targetMeta, returning) {
  const layer = document.createElement('div');
  layer.className = 'iris-compass-overlay';
  const { x, y } = clampOrigin(origin);
  const cx = Math.max(92, Math.min(innerWidth - 92, x));
  const cy = Math.max(92, Math.min(innerHeight - 92, y));
  layer.style.setProperty('--iris-x', `${x.toFixed(1)}px`);
  layer.style.setProperty('--iris-y', `${y.toFixed(1)}px`);
  layer.style.setProperty('--compass-x', `${cx.toFixed(1)}px`);
  layer.style.setProperty('--compass-y', `${cy.toFixed(1)}px`);

  const coordLabel = !returning && targetMeta?.no
    ? `22.28°N · ENTERING ${targetMeta.no}`
    : '22.28°N · ARCHIPELAGO';

  layer.innerHTML = `
    <div class="iris-compass-ring" aria-hidden="true">
      <svg class="iris-compass-svg" viewBox="0 0 148 148" width="148" height="148" fill="none">
        <circle cx="74" cy="74" r="66" stroke="#D4A853" stroke-width="1" stroke-opacity="0.55" stroke-dasharray="2 5" />
        <circle cx="74" cy="74" r="54" stroke="#D4A853" stroke-width="0.9" stroke-opacity="0.82" />
        <line x1="74" y1="2" x2="74" y2="18" stroke="#D4A853" stroke-width="1.2" />
        <line x1="74" y1="130" x2="74" y2="146" stroke="#D4A853" stroke-width="1.2" />
        <line x1="2" y1="74" x2="18" y2="74" stroke="#D4A853" stroke-width="1.2" />
        <line x1="130" y1="74" x2="146" y2="74" stroke="#D4A853" stroke-width="1.2" />
        <path d="M74 22L81.5 66.5L126 74L81.5 81.5L74 126L66.5 81.5L22 74L66.5 66.5Z" stroke="#D4A853" stroke-width="1.25" fill="rgba(212,168,83,0.10)" />
        <path d="M74 44L78.5 69.5L104 74L78.5 78.5L74 104L69.5 78.5L44 74L69.5 69.5Z" fill="#D4A853" fill-opacity="0.92" />
        <polygon points="74,64 84,74 74,84 64,74" fill="#E85D3F" />
        <circle cx="74" cy="74" r="3" fill="#0D0D0D" />
      </svg>
      <span class="iris-compass-coord">${coordLabel}</span>
    </div>
  `;

  document.body.append(layer);

  const ringSvg = layer.querySelector('.iris-compass-svg');
  const ringWrap = layer.querySelector('.iris-compass-ring');
  const rampOffset = 0.22;
  const holdOffset = Math.min(0.76, (timing.reveal + 24) / timing.end);

  const layerAnim = layer.animate(
    [
      { opacity: 0 },
      { opacity: 1, offset: rampOffset },
      { opacity: 1, offset: holdOffset },
      { opacity: 0 },
    ],
    { duration: timing.end, easing: 'linear', fill: 'forwards' }
  );

  const wrapAnim = ringWrap?.animate(
    [
      { transform: 'translate(-50%, -50%) scale(0.78)' },
      { transform: 'translate(-50%, -50%) scale(1.0)', offset: 0.42 },
      { transform: 'translate(-50%, -50%) scale(1.02)', offset: holdOffset },
      { transform: 'translate(-50%, -50%) scale(1.08)' },
    ],
    { duration: timing.end, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
  );

  const svgAnim = ringSvg?.animate(
    [
      { transform: 'rotate(-20deg)' },
      { transform: 'rotate(0deg)', offset: 0.44 },
      { transform: 'rotate(6deg)', offset: holdOffset },
      { transform: 'rotate(16deg)' },
    ],
    { duration: timing.end, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
  );

  return () => {
    layerAnim.cancel();
    wrapAnim?.cancel();
    svgAnim?.cancel();
    layer.remove();
  };
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, Math.max(0, ms)));
}

export async function transition({
  from,
  origin,
  getOpenOrigin,
  returning,
  targetMeta,
  approach,
  swap,
  sound = true,
}) {
  if (prefersReducedMotion() || !from.animate) {
    const to = swap();
    if (to.animate) {
      await Promise.race([
        to.animate([{ opacity: 0 }, { opacity: 1 }], 80).finished.catch(() => {}),
        wait(100),
      ]);
    }
    return;
  }

  const timing = returning ? EXIT : ENTER;
  const { close, reveal, end } = timing;
  const closeFrames = irisFrames(origin);
  const start = performance.now();
  const cleanupCompass = createCompassOverlay(origin, timing, targetMeta, Boolean(returning));

  try {
    if (sound) playDiscoveryChime(Boolean(returning));
    approach?.();

    // Phase 1 (0 -> close): Iris-In toward target island screen origin.
    const closing = from.animate(closeFrames, { duration: close, fill: 'forwards' });
    await Promise.race([closing.finished.catch(() => {}), wait(close + 16)]);

    // Phase 2 (close -> reveal): Hold darkroom charcoal (#0D0D0D) with Zelda Compass Star Ring while swapping DOM & pausing/resuming WebGL.
    const to = swap();
    const openFrames = getOpenOrigin ? irisFrames(getOpenOrigin() ?? origin) : closeFrames;
    const remainingHold = Math.max(0, start + reveal - performance.now());
    const openDuration = end - reveal;

    // Phase 3 (reveal -> end): Reverse Iris-Out revealing the ready view.
    const opening = to.animate(openFrames, {
      direction: 'reverse',
      delay: remainingHold,
      duration: openDuration,
      fill: 'both',
    });
    closing.cancel();
    await Promise.race([
      opening.finished.catch(() => {}),
      wait(remainingHold + openDuration + 24),
    ]);
    opening.cancel();
  } finally {
    cleanupCompass();
  }
}

let hideSign;

const STAGE_EN_TITLES = {
  manifesto: 'MANIFESTO',
  'field-notes': 'FIELD NOTES',
  journal: 'ARTICLES',
  connect: 'CONNECT',
};

const STAGE_LOCALE_TITLES = {
  manifesto: { 'zh-HK': '品牌宣言', 'zh-CN': '品牌宣言', en: 'MANIFESTO' },
  'field-notes': { 'zh-HK': '活動現場', 'zh-CN': '活动现场', en: 'FIELD NOTES' },
  journal: { 'zh-HK': '深度手記', 'zh-CN': '深度手记', en: 'ARTICLES' },
  connect: { 'zh-HK': '連結合作', 'zh-CN': '连接合作', en: 'CONNECT' },
};

export function showSignpost(meta, locale = 'zh-HK') {
  const sign = document.getElementById('route-signpost');
  if (!sign) return;
  clearTimeout(hideSign);
  sign.hidden = !meta;
  if (!meta) return;

  const id = meta.id;
  const localizedTitle = STAGE_LOCALE_TITLES[id]?.[locale]
    ?? meta.labels?.[locale]
    ?? meta.labels?.['zh-HK']
    ?? meta.en;
  const enTitle = STAGE_EN_TITLES[id] || String(meta.en || '').toUpperCase();

  const labelHtml = locale === 'en'
    ? `<span class="sign-no">${meta.no}</span><span class="sign-dot">·</span><span class="sign-name">${enTitle}</span>`
    : `<span class="sign-no">${meta.no}</span><span class="sign-dot">·</span><span class="sign-name">${localizedTitle}</span><span class="sign-slash">/</span><span class="sign-en">${enTitle}</span>`;

  sign.innerHTML = `
    <span class="sign-rule is-left" aria-hidden="true"></span>
    <span class="sign-star" aria-hidden="true">✦</span>
    <span class="sign-text">${labelHtml}</span>
    <span class="sign-star" aria-hidden="true">✦</span>
    <span class="sign-rule is-right" aria-hidden="true"></span>
  `;

  sign.style.animation = 'none';
  void sign.offsetWidth;
  sign.style.animation = '';
  hideSign = setTimeout(() => { sign.hidden = true; }, 1560);
}
