import { useEffect, useRef } from 'react';
import styles from './Cursor.module.css';

/** Elements the ring grows over, as a "you can click this" cue. */
const INTERACTIVE = 'a, button, [role="button"], label, summary, select';
/** Form fields keep the native cursor (the custom one hides). */
const FIELDS = 'input, textarea, [contenteditable="true"]';
/** Elements that pull toward the pointer (Button, round icon buttons). */
const MAGNETIC = '[data-magnetic]';
/** Max pull of a magnetic element, px. */
const PULL = 6;

const canUse = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True when the first painted background under `el` is dark (the cursor turns white). */
function isOnDark(el: Element | null) {
  for (let node = el; node && node !== document.documentElement; node = node.parentElement) {
    const color = getComputedStyle(node).backgroundColor;
    const match = color.match(/rgba?\(([^)]+)\)/);
    if (!match) continue;
    const [r, g, b, a = 1] = match[1].split(/[\s,/]+/).map(Number);
    if (a < 0.5) continue;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140;
  }
  return false;
}

/**
 * R11-A custom cursor (desktop with a mouse only; off with reduced motion): a small dot that
 * follows the pointer exactly and a thin ring that trails it. The ring grows over links and
 * buttons (the dot fades), grows more over photos and videos, and can show a short label from a
 * `data-cursor` attribute; `data-cursor="hide"` hides it (the wine slider has its own cursor),
 * and form fields keep the native cursor. Bordeaux on light backgrounds, white on dark ones.
 * Also drives the magnetic pull of `[data-magnetic]` elements (up to 6px toward the pointer).
 * All in one rAF loop on transforms, no React re-renders.
 */
function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!canUse()) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;
    const root = document.documentElement;
    root.classList.add(styles.active);

    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let frame = 0;
    let lastTone = 0;
    let magnet: HTMLElement | null = null;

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

    const tick = () => {
      // The ring eases toward the pointer; the dot is exact.
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(tick) : 0;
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
      else if (target.closest(INTERACTIVE)) state = target.closest('img, video') ? 'media' : 'link';
      else if (hint || target.closest('img, video')) state = 'media';
      root.dataset.cursorState = state;
      label.textContent = state === 'media' && hint && hint !== 'hide' ? hint : '';

      // Color follows the background, checked at most every 120ms.
      const now = performance.now();
      if (now - lastTone > 120) {
        lastTone = now;
        // Over a link or button the ring is bigger than it, so read the background around it.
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
    };

    const onLeave = () => {
      root.dataset.cursorState = 'out';
      releaseMagnet();
    };
    const onDown = () => root.setAttribute('data-cursor-down', '');
    const onUp = () => root.removeAttribute('data-cursor-down');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(frame);
      releaseMagnet();
      window.removeEventListener('pointermove', onMove);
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
      <div ref={ringRef} className={styles.ring} aria-hidden="true">
        <span className={styles.ringShape}>
          <span ref={labelRef} className={styles.label} />
        </span>
      </div>
      <div ref={dotRef} className={styles.dot} aria-hidden="true">
        <span className={styles.dotShape} />
      </div>
    </>
  );
}

export default Cursor;
