import { useEffect, useRef } from 'react';
import styles from './Cursor.module.css';

/** Elements the dot grows over, as a "you can click this" cue. */
const INTERACTIVE = 'a, button, [role="button"], label, summary, select';
/** Form fields keep the native cursor (the custom one hides). */
const FIELDS = 'input, textarea, [contenteditable="true"]';
/** Elements that pull toward the pointer (Button, round icon buttons). */
const MAGNETIC = '[data-magnetic]';
/** Max pull of a magnetic element, px. */
const PULL = 6;
/** Titles that get the hover fill: opted in one by one with `data-fill-title` (isa's list). */
const TITLES = '[data-fill-title]';
/** How long the fill takes to shrink away before its styles are dropped (matches the CSS). */
const FILL_OUT_MS = 500;

const canUse = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const parseColor = (color: string) => {
  const match = color.match(/rgba?\(([^)]+)\)/);
  if (!match) return null;
  const [r, g, b, a = 1] = match[1].split(/[\s,/]+/).map(Number);
  return { lum: 0.2126 * r + 0.7152 * g + 0.0722 * b, a, warm: r - b > 60 };
};

/** True when the first painted background under `el` is dark. */
function isOnDark(el: Element | null) {
  for (let node = el; node && node !== document.documentElement; node = node.parentElement) {
    const bg = parseColor(getComputedStyle(node).backgroundColor);
    if (!bg || bg.a < 0.5) continue;
    return bg.lum < 140;
  }
  return false;
}

/** The elements inside a title that hold its text directly (RevealText lines, word spans...). */
function textHolders(title: Element) {
  return [title, ...title.querySelectorAll('*')].filter((el) =>
    [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent?.trim()),
  ) as HTMLElement[];
}

/**
 * R11 cursor layer (desktop with a mouse only; off with reduced motion), one rAF loop on
 * transforms, no React re-renders:
 * - A small dot that follows the pointer exactly, bordeaux on light backgrounds and white on dark
 *   ones, a bit bigger over links and buttons, with a soft warm glow trailing it.
 *   `data-cursor="hide"` hides it (the wine slider has its own cursor); form fields keep the
 *   native cursor.
 * - Magnetic pull of `[data-magnetic]` elements (up to 6px toward the pointer).
 * - Title fill: over a `[data-fill-title]` title, a small soft spot follows the pointer inside
 *   the letters and tints them gold (adapted from duten.com; the look is in styles/titleFill.css).
 */
function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canUse()) return;
    const dot = dotRef.current!;
    const glow = glowRef.current!;
    const root = document.documentElement;
    root.classList.add(styles.active);

    let x = -300;
    let y = -300;
    let gx = x;
    let gy = y;
    // The fill spot's own position, easing toward the pointer for a liquid follow.
    let sx = x;
    let sy = y;
    let frame = 0;
    let lastTone = 0;
    let magnet: HTMLElement | null = null;
    let title: Element | null = null;
    let holders: HTMLElement[] = [];
    const fading = new Map<HTMLElement, number>();

    // Glide back with WAAPI, so the element's own CSS transitions are left untouched.
    const releaseMagnet = () => {
      if (magnet && magnet.style.translate) {
        const from = magnet.style.translate;
        magnet.style.translate = '';
        magnet.animate([{ translate: from }, { translate: '0px 0px' }], {
          duration: 350,
          easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)',
        });
      }
      magnet = null;
    };

    // Point the fill spot of each text holder at (sx, sy), in its own coordinates.
    const aimFill = () => {
      for (const el of holders) {
        const box = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${sx - box.left}px`);
        el.style.setProperty('--my', `${sy - box.top}px`);
      }
    };

    const enterTitle = (next: Element) => {
      title = next;
      holders = textHolders(next);
      // Bordeaux titles fill gold, white titles light gold, gold titles (Nuestros vinos) white.
      const ink = parseColor(getComputedStyle(next).color);
      const light = (ink?.lum ?? 0) > 160;
      const fill =
        light && ink?.warm
          ? 'var(--color-white)'
          : light
            ? 'var(--fill-light)'
            : 'var(--fill-dark)';
      for (const el of holders) {
        clearTimeout(fading.get(el));
        fading.delete(el);
        el.style.setProperty('--fill-color', fill);
      }
      sx = x;
      sy = y;
      aimFill();
      // Next frame, so the spot starts where the pointer is and only its size animates in.
      const entering = holders;
      requestAnimationFrame(() => {
        for (const el of entering) if (entering === holders) el.dataset.fill = 'on';
      });
    };

    const leaveTitle = () => {
      for (const el of holders) {
        el.dataset.fill = 'off';
        fading.set(
          el,
          window.setTimeout(() => {
            delete el.dataset.fill;
            fading.delete(el);
          }, FILL_OUT_MS),
        );
      }
      title = null;
      holders = [];
    };

    const tick = () => {
      // The glow and the fill spot ease toward the pointer; the dot is exact.
      gx += (x - gx) * 0.14;
      gy += (y - gy) * 0.14;
      sx += (x - sx) * 0.12;
      sy += (y - sy) * 0.12;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      if (title) aimFill();
      const moving =
        Math.abs(x - gx) + Math.abs(y - gy) > 0.1 ||
        (title !== null && Math.abs(x - sx) + Math.abs(y - sy) > 0.1);
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(tick);

      const target = event.target as Element;
      const hint = target.closest<HTMLElement>('[data-cursor]')?.dataset.cursor;
      let state = 'default';
      if (hint === 'hide' || target.closest(FIELDS)) state = 'hidden';
      else if (target.closest(INTERACTIVE)) state = 'link';
      root.dataset.cursorState = state;

      // Color follows the background, checked at most every 120ms. Over a link or button,
      // read the background around it.
      const now = performance.now();
      if (now - lastTone > 120) {
        lastTone = now;
        const around = target.closest(INTERACTIVE)?.parentElement ?? target;
        root.dataset.cursorTone = isOnDark(around) ? 'light' : 'dark';
      }

      // Magnetic pull toward the pointer, proportional to the offset from the center.
      const next = target.closest<HTMLElement>(MAGNETIC);
      if (next !== magnet) releaseMagnet();
      magnet = next;
      if (magnet) {
        const box = magnet.getBoundingClientRect();
        const dx = ((x - (box.left + box.width / 2)) / (box.width / 2)) * PULL;
        const dy = ((y - (box.top + box.height / 2)) / (box.height / 2)) * PULL;
        magnet.style.translate = `${Math.max(-PULL, Math.min(PULL, dx))}px ${Math.max(-PULL, Math.min(PULL, dy))}px`;
      }

      // Title fill.
      const nextTitle = target.closest(TITLES);
      if (nextTitle !== title) {
        if (title) leaveTitle();
        if (nextTitle) enterTitle(nextTitle);
      }
    };

    const onLeave = () => {
      root.dataset.cursorState = 'out';
      releaseMagnet();
      if (title) leaveTitle();
    };
    // Scrolling moves the title under a still pointer: keep the spot under it.
    const onScroll = () => {
      if (title && !frame) aimFill();
    };
    const onDown = () => root.setAttribute('data-cursor-down', '');
    const onUp = () => root.removeAttribute('data-cursor-down');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(frame);
      releaseMagnet();
      if (title) leaveTitle();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      root.classList.remove(styles.active);
      delete root.dataset.cursorState;
      delete root.dataset.cursorTone;
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className={styles.glow} aria-hidden="true">
        <span className={styles.glowShape} />
      </div>
      <div ref={dotRef} className={styles.dot} aria-hidden="true">
        <span className={styles.dotShape} />
      </div>
    </>
  );
}

export default Cursor;
