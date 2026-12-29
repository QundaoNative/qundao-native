const ENTER = { close: 135, reveal: 185, end: 350 };
const EXIT = { close: 110, reveal: 145, end: 280 };

let caveAudioCtx = null;

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

function playCaveTone(returning) {
  if (prefersReducedMotion()) return;
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!caveAudioCtx) caveAudioCtx = new AC();
    if (caveAudioCtx.state === 'suspended') caveAudioCtx.resume().catch(() => {});
    const now = caveAudioCtx.currentTime;
    // Short Pokemon cave-step triad: descending on entry, ascending on exit.
    const notes = returning ? [392.0, 493.88, 587.33] : [587.33, 493.88, 392.0];
    const step = returning ? 0.036 : 0.04;
    const peak = returning ? 0.038 : 0.045;
    notes.forEach((freq, idx) => {
      const t0 = now + idx * step;
      const osc = caveAudioCtx.createOscillator();
      const gain = caveAudioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(peak, t0 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + step + 0.025);
      osc.connect(gain);
      gain.connect(caveAudioCtx.destination);
      osc.start(t0);
      osc.stop(t0 + step + 0.03);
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
  // Fast sweep into 3 crisp Pokemon cave-iris steps at the rim.
  return [
    { clipPath: circle(1), easing: 'cubic-bezier(.35,0,.74,.6)' },
    { clipPath: circle(0.24), offset: 0.66, easing: 'steps(3, end)' },
    { clipPath: circle(0) },
  ];
}

function createSignalFlash(origin, timing) {
  const layer = document.createElement('div');
  layer.className = 'iris-signal-flash';
  const { x, y } = clampOrigin(origin);
  layer.style.setProperty('--iris-x', `${x.toFixed(1)}px`);
  layer.style.setProperty('--iris-y', `${y.toFixed(1)}px`);
  document.body.append(layer);

  // Subtle #E85D3F hairline border flash right across the #0D0D0D dark-room cut.
  const anim = layer.animate(
    [
      { opacity: 0 },
      { opacity: 0.9, offset: Math.min(0.85, (timing.close + 8) / timing.end) },
      { opacity: 0.45, offset: Math.min(0.92, timing.reveal / timing.end) },
      { opacity: 0 },
    ],
    { duration: timing.end, easing: 'linear', fill: 'forwards' }
  );

  return () => {
    anim.cancel();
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
  const cleanupFlash = createSignalFlash(origin, timing);

  try {
    if (sound) playCaveTone(Boolean(returning));
    approach?.();

    // Phase 1 (0 -> close): Iris-In toward target island screen origin.
    const closing = from.animate(closeFrames, { duration: close, fill: 'forwards' });
    await Promise.race([closing.finished.catch(() => {}), wait(close + 16)]);

    // Phase 2 (close -> reveal): Hold darkroom charcoal (#0D0D0D) with #E85D3F rim flash while swapping DOM & pausing/resuming WebGL.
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
    cleanupFlash();
  }
}

let hideSign;

export function showSignpost(meta, locale = 'zh-HK') {
  const sign = document.getElementById('route-signpost');
  if (!sign) return;
  clearTimeout(hideSign);
  sign.hidden = !meta;
  if (!meta) return;
  const localizedLabel = meta.labels?.[locale] ?? meta.labels?.['zh-HK'] ?? meta.en;
  const enUpper = String(meta.en || '').toUpperCase();
  const hasEn = Boolean(enUpper && localizedLabel.toUpperCase().includes(enUpper));
  sign.textContent = locale === 'en'
    ? `${meta.no} / ${enUpper}`
    : (hasEn ? `${meta.no} / ${localizedLabel}` : `${meta.no} / ${enUpper} · ${localizedLabel}`);
  sign.style.animation = 'none';
  void sign.offsetWidth;
  sign.style.animation = '';
  hideSign = setTimeout(() => { sign.hidden = true; }, 1000);
}
