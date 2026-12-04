import { useEffect, useState } from 'react';
import { enoturismoStats } from '@/data/experience';
import { useReveal } from '@/hooks/useReveal';
import styles from './StatsBand.module.css';

const DURATION = 1600;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Counts from 0 up to `value` once visible; with reduced motion it shows the value at once. */
const format = (n: number, grouped?: boolean) => (grouped ? n.toLocaleString('es-AR') : String(n));

function CountUp({ value, start, grouped }: { value: number; start: boolean; grouped?: boolean }) {
  const [reduceMotion] = useState(() => prefersReducedMotion());
  const [shown, setShown] = useState(() => (reduceMotion ? value : 0));

  useEffect(() => {
    if (!start || reduceMotion) return;
    let frame = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / DURATION);
      setShown(Math.round(value * (1 - (1 - t) ** 3))); // ease-out cubic
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value, reduceMotion]);

  return <>{format(shown, grouped)}</>;
}

/** Bordeaux band with the big numbers (founding year, years of history, yearly visitors). */
function StatsBand() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section ref={ref} className={styles.band} aria-label="Bodega Florio en números">
      <dl className={styles.list}>
        {enoturismoStats.map(({ value, label, prefix, suffix, grouped }) => (
          <div key={label} className={styles.item}>
            <dt className={styles.label}>{label}</dt>
            <dd className={styles.value}>
              {/* Screen readers get the final value; the animated digits are decorative. */}
              <span className="visually-hidden">
                {prefix}
                {format(value, grouped)}
                {suffix}
              </span>
              <span aria-hidden="true">
                {prefix}
                <CountUp value={value} start={visible} grouped={grouped} />
                {suffix}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default StatsBand;
