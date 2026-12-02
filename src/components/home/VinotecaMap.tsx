import { useEffect, useRef } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import styles from './VinotecaMap.module.css';

/**
 * The journey's curve: from the Maipú peak (300,204) to the top of the vinoteca's parapet
 * (980,178). The CSS bottle formula uses the same four points, so keep them in sync.
 */
const ROUTE = 'M300 204 C 470 -20, 810 -10, 980 178';

/** Vineyard rows in perspective, converging toward a point on the horizon. */
const ROWS = Array.from({ length: 7 }, (_, i) => ({
  x1: 30 + i * 50,
  x2: 110 + i * 34,
}));

/** Scalloped edge of the shop's awning. */
const SCALLOPS = `M890 258 ${Array.from({ length: 9 }, () => 'q10 9 20 0').join(' ')}`;

/** Vertical stripes of the awning. */
const STRIPES = Array.from(
  { length: 9 },
  (_, i) => `M${900 + i * 20} 233 L${899 + i * 20} 257`,
).join(' ');

/** Bottles behind the shop window: x and height. */
const BOTTLES = [
  { x: 912, h: 30 },
  { x: 928, h: 34 },
  { x: 944, h: 28 },
  { x: 960, h: 34 },
  { x: 976, h: 30 },
];

/** Fine waves of the Riachuelo under the shop: three staggered rows. */
const WAVES = [
  { x: 850, y: 360, n: 14 },
  { x: 870, y: 378, n: 12 },
  { x: 896, y: 396, n: 9 },
]
  .map(({ x, y, n }) => `M${x} ${y} ${Array.from({ length: n }, () => 'q10 -5 20 0').join(' ')}`)
  .join(' ');

const STARS = [
  [470, 70],
  [610, 34],
  [720, 96],
  [1120, 60],
  [120, 90],
];

/**
 * Fine-line journey from Maipú (Mendoza) to La Boca (Buenos Aires), gold and white on bordeaux:
 * layered Andes ridges with a little snow and vineyard rows at their foot, and the Vinoteca
 * Florio storefront. While the map passes through the viewport (--p from useScrollProgress),
 * the gold route draws itself with a small bottle riding its head (its position is the route's
 * Bézier curve evaluated in CSS). The line is complete, the bottle standing on the shop's roof
 * and the pin with the distance over it, by the time the whole map is in view.
 * Decorative: the SVG is hidden from assistive tech and a short text says what it shows.
 */
function VinotecaMap({ distance }: { distance: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollProgress(ref, 'pass');

  // --p-full: the --p at which the whole map has just come into view (its bottom reaches the
  // viewport's bottom), i.e. height / (viewport + height). It depends on the map's size, so it
  // is measured on resize; the CSS times the journey against it.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const h = el.offsetHeight;
      el.style.setProperty('--p-full', (h / (window.innerHeight + h)).toFixed(4));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <div ref={ref} className={styles.map}>
      <p className="visually-hidden">
        Ilustración: el recorrido de Florio desde Maipú, Mendoza, hasta la vinoteca en La Boca,
        Buenos Aires, {distance}.
      </p>
      <svg viewBox="0 0 1200 440" className={styles.svg} aria-hidden="true" focusable="false">
        {STARS.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} className={styles.star} cx={cx} cy={cy} r="1.4" />
        ))}

        {/* Dotted guide of the whole journey, so the route has somewhere to go. */}
        <path className={styles.guide} d={ROUTE} />

        {/* ---- Mendoza: two ridges with sharp peaks and concave slopes. The near ridge is
            filled with the band's bordeaux, so it hides the far one where they overlap. */}
        <path
          className={styles.ridgeFar}
          d="M0 300 Q32 252 62 232 Q98 230 120 218 Q138 198 152 186 Q190 212 222 202 Q248 184 272 172 Q302 196 332 202 Q368 206 392 222 Q418 262 440 300"
        />
        <path
          className={styles.ridgeNear}
          d="M0 340 Q64 300 122 248 Q142 242 162 236 Q192 200 214 168 Q238 206 258 226 Q282 214 300 204 Q318 232 334 248 Q348 256 362 262 Q392 298 430 340 Z"
        />
        {/* Snow on the two highest peaks. */}
        <path
          className={styles.snow}
          d="M200 188 L214 168 L228 190 M205 182 L211 188 L217 181 L223 187 M291 214 L300 204 L309 216"
        />

        {/* Horizon and vineyard rows in perspective. */}
        <path className={styles.ground} d="M0 340 H440" />
        {ROWS.map(({ x1, x2 }) => (
          <g key={x1}>
            <path className={styles.row} d={`M${x1} 420 L${x2} 346`} />
            {[0.18, 0.42, 0.66, 0.88].map((f) => (
              <circle
                key={f}
                className={styles.vine}
                cx={x1 + (x2 - x1) * f}
                cy={420 - 74 * f}
                r={2.6 - f * 1.4}
              />
            ))}
          </g>
        ))}

        {/* The plain between the two ends. */}
        <path className={styles.plain} d="M450 340 H850" />

        {/* ---- La Boca: the Vinoteca Florio storefront. */}
        <path className={styles.ground} d="M850 340 H1130" />
        {/* Façade, cornice and parapet. */}
        <path className={styles.line} d="M884 340 V188 H1076 V340" />
        <path className={styles.line} d="M874 188 H1086 M880 188 V178 H1080 V188" />
        {/* Sign. */}
        <rect className={styles.line} x="906" y="198" width="148" height="26" />
        <text className={styles.sign} x="980" y="217" textAnchor="middle">
          FLORIO
        </text>
        {/* Striped awning with a scalloped edge. */}
        <path className={styles.line} d="M884 232 H1076 L1070 258 H890 Z" />
        <path className={styles.stripes} d={STRIPES} />
        <path className={styles.line} d={SCALLOPS} />
        {/* Shop window with a shelf of bottles. */}
        <rect className={styles.line} x="900" y="272" width="94" height="60" />
        <path className={styles.thin} d="M904 318 H990" />
        {BOTTLES.map(({ x, h }) => (
          <path
            key={x}
            className={styles.bottleLine}
            d={`M${x - 4} 318 V${318 - h + 12} q0 -5 3 -7 V${318 - h} h2 V${318 - h + 5} q3 2 3 7 V318`}
          />
        ))}
        {/* Door with a glass panel and a knob. */}
        <rect className={styles.line} x="1012" y="266" width="50" height="74" />
        <rect className={styles.thin} x="1020" y="274" width="34" height="30" />
        <circle className={styles.knob} cx="1054" cy="312" r="2.4" />
        {/* Wall lamp. */}
        <path className={styles.thin} d="M1004 262 h-6 v-8 M994 254 h8 l-2 6 h-4 z" />

        {/* The Riachuelo under the shop: a few fine waves. */}
        <path className={styles.wave} d={WAVES} />

        {/* A small compass rose. */}
        <circle cx="640" cy="388" r="16" className={styles.thin} />
        <path className={styles.snow} d="M640 370 L645 388 L640 406 L635 388 Z" />

        {/* ---- The journey: the route draws in, then the pin lands over the standing bottle. */}
        <path className={styles.route} pathLength={1} d={ROUTE} />
        <circle className={styles.start} cx="300" cy="204" r="4.5" />
        <g className={styles.pin}>
          <path
            className={styles.pinShape}
            d="M980 140 c -12 -16 -19 -25 -19 -35 a 19 19 0 0 1 38 0 c 0 10 -7 19 -19 35 z"
          />
          <circle cx="980" cy="105" r="6" className={styles.pinDot} />
        </g>

        {/* The bottle riding the route's head (translated along the curve in CSS); base at y 0. */}
        <g className={styles.bottle}>
          <path d="M-5 0 h10 v-17 q0 -6 -3 -8 v-8 h-4 v8 q-3 2 -3 8 z" />
          <rect x="-3.5" y="-14" width="7" height="6" className={styles.label} />
        </g>
      </svg>

      <span className={`${styles.place} ${styles.from}`}>
        Maipú<small>Mendoza</small>
      </span>
      <span className={`${styles.place} ${styles.to}`}>
        La Boca<small>Buenos Aires</small>
      </span>
      <span className={styles.distance}>{distance}</span>
    </div>
  );
}

export default VinotecaMap;
