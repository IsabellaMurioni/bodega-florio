import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { Link, useLocation } from 'react-router';
import useEmblaCarousel from 'embla-carousel-react';
import WineBottle from '@/components/ui/WineBottle';
import Button from '@/components/ui/Button';
import { wineCategories } from '@/data/wineCategories';
import { getBuyLink } from '@/services/wines';
import type { Wine } from '@/types';
import styles from './WineSlider.module.css';

const WHEEL_THRESHOLD = 40;
const WHEEL_LOCK_MS = 600;
/** "Ver ficha" link to the wine detail page (/vinos/:slug). */
const SHOW_DETAIL_LINK = true;

const lineLabel = (wine: Wine) =>
  wineCategories.find((category) => category.id === wine.category)?.label ?? '';

function EyeIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/**
 * Bottle slider: about three bottles visible, the centered one at full size, the others scaled
 * down and dimmed. Draggable, arrow keys, dots and a counter; below, the active wine's name, line
 * and "Comprar". On desktop a 60px white "eye" circle follows the pointer over the bottles.
 */
function WineSlider({ wines }: { wines: Wine[] }) {
  // Embla can only loop when the slides overflow the viewport. A line of 3 or 4 wines is shown
  // twice (copies are hidden from screen readers) so it loops like the rest, with the last wine
  // on the left of the first. A line of 2 does not loop; containScroll: false keeps every wine
  // on its own centered snap instead of collapsing a short line to the left edge.
  const n = wines.length;
  const copies = n >= 3 && n < 5 ? 2 : 1;
  const slides = Array.from({ length: copies }, () => wines).flat();
  const [emblaRef, embla] = useEmblaCarousel({
    align: 'center',
    containScroll: false,
    loop: n >= 3,
  });
  const [slideIndex, setIndex] = useState(0);
  const index = slideIndex % n;
  const cursorRef = useRef<HTMLSpanElement>(null);
  const { search } = useLocation();
  const active = wines[index] ?? wines[0];

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setIndex(embla.selectedScrollSnap());
    onSelect();
    embla.on('select', onSelect);
    embla.on('reInit', onSelect);
    return () => {
      embla.off('select', onSelect);
      embla.off('reInit', onSelect);
    };
  }, [embla]);

  // Wheel / horizontal trackpad swipe over the bottles: one step = one wine. Deltas accumulate to
  // a threshold, then input is locked for ~600ms so a single flick moves exactly one wine.
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !embla) return;
    let acc = 0;
    let lockedUntil = 0;
    let idle = 0;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const now = performance.now();
      window.clearTimeout(idle);
      idle = window.setTimeout(() => (acc = 0), 200);
      if (now < lockedUntil) return;
      acc += delta;
      if (Math.abs(acc) < WHEEL_THRESHOLD) return;
      if (acc > 0) embla.scrollNext();
      else embla.scrollPrev();
      acc = 0;
      lockedUntil = now + WHEEL_LOCK_MS;
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      stage.removeEventListener('wheel', onWheel);
      window.clearTimeout(idle);
    };
  }, [embla]);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        embla?.scrollPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        embla?.scrollNext();
      }
    },
    [embla],
  );

  // Custom cursor: moved with a transform, no re-render.
  const moveCursor = (event: PointerEvent<HTMLDivElement>) => {
    const cursor = cursorRef.current;
    if (!cursor || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    cursor.style.transform = `translate(${event.clientX - rect.left - 30}px, ${event.clientY - rect.top - 30}px)`;
    cursor.dataset.visible = 'true';
  };
  const hideCursor = () => {
    if (cursorRef.current) cursorRef.current.dataset.visible = 'false';
  };

  if (!active) return null;
  const buy = getBuyLink(active);

  return (
    <div className={styles.slider}>
      <div
        ref={stageRef}
        className={styles.stage}
        // The slider draws its own cursor; the site cursor steps aside.
        data-cursor="hide"
        // Lenis must not scroll the page while the wheel drives the slider.
        data-lenis-prevent-wheel
        onPointerMove={moveCursor}
        onPointerLeave={hideCursor}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Vinos"
      >
        <div
          ref={emblaRef}
          className={styles.viewport}
          tabIndex={0}
          onKeyDown={onKeyDown}
          aria-label="Usá las flechas para recorrer los vinos"
        >
          <div className={styles.track}>
            {slides.map((wine, i) => (
              <div
                key={`${wine.id}-${Math.floor(i / n)}`}
                className={i === slideIndex ? `${styles.slide} ${styles.current}` : styles.slide}
                role="group"
                aria-roledescription="vino"
                aria-label={`${wine.name}, ${(i % n) + 1} de ${n}`}
                aria-hidden={i >= n ? true : undefined}
                onClick={() => embla?.scrollTo(i)}
              >
                <WineBottle
                  wineId={wine.id}
                  label={wine.name}
                  height={420}
                  color="#240303"
                  className={styles.bottle}
                />
              </div>
            ))}
          </div>
        </div>
        <span ref={cursorRef} className={styles.cursor} aria-hidden="true" data-visible="false">
          <EyeIcon />
        </span>
      </div>

      <div className={styles.dots} role="group" aria-label="Elegir vino">
        {wines.map((wine, i) => (
          <button
            key={wine.id}
            type="button"
            className={i === index ? `${styles.dot} ${styles.dotActive}` : styles.dot}
            aria-label={wine.name}
            aria-current={i === index}
            // Go to this wine in the copy currently on screen.
            onClick={() => embla?.scrollTo(slideIndex - index + i)}
          />
        ))}
      </div>

      <div className={styles.info} aria-live="polite">
        <span className={styles.counter}>
          {index + 1}/{wines.length}
        </span>
        <p className={styles.name}>{active.name}</p>
        <p className={styles.line}>{lineLabel(active)}</p>
        <p key={active.id} className={styles.summary}>
          {active.summary}
        </p>
        <div className={styles.actions}>
          <Button variant="white" href={buy.href}>
            {buy.label}
          </Button>
          {SHOW_DETAIL_LINK && (
            <Link to={`/vinos/${active.id}`} state={{ from: search }} className={styles.detailLink}>
              Ver ficha
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default WineSlider;
