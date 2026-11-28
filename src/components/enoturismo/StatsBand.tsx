import { useEffect, useState } from 'react';
import { enoturismoStats } from '@/data/experience';
import { useReveal } from '@/hooks/useReveal';
import styles from './StatsBand.module.css';

const DURATION = 1600;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Counts from 0 up to `value` once visible; with reduced motion it shows the value at once. */
function CountUp({ value, start }: { value: number; start: boolean }) {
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

  return <>{shown}</>;
}

/** Bordeaux band with the big numbers (founding year, years of history, wines). */
function StatsBand() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section ref={ref} className={styles.band} aria-label="Bodega Florio en números">
      <dl className={styles.list}>
        {enoturismoStats.map(({ value, label }) => (
          <div key={label} className={styles.item}>
            <dt className={styles.label}>{label}</dt>
            <dd className={styles.value}>
              {/* Screen readers get the final value; the animated digits are decorative. */}
              <span className="visually-hidden">{value}</span>
              <span aria-hidden="true">
                <CountUp value={value} start={visible} />
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default StatsBand;
