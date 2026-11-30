import { Fragment, useRef, type CSSProperties } from 'react';
import Eyebrow from '@/components/ui/Eyebrow';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import type { Sobremesa as SobremesaData } from '@/types';
import styles from './Sobremesa.module.css';

type Item = { kind: 'word'; text: string } | { kind: 'photo'; label: string; src?: string };

/** Flattens the sentence into words and photos, so each one gets its turn in the scroll fill. */
function toItems(parts: SobremesaData['parts']): Item[] {
  return parts.flatMap((part): Item[] =>
    typeof part === 'string'
      ? part
          .split(/\s+/)
          .filter(Boolean)
          .map((text) => ({ kind: 'word', text }))
      : [{ kind: 'photo', label: part.photo, src: part.src }],
  );
}

/**
 * Reservas intro ("Sobremesa"): a large Krylon sentence with small pill photos inside the line.
 * The block stays pinned while you scroll; each word goes from light grey to bordeaux in order
 * and each photo grows in on its turn (--p from useScrollProgress). Reduced motion: all filled.
 */
function Sobremesa({ eyebrow, parts, cue }: SobremesaData) {
  const pinRef = useRef<HTMLElement>(null);
  useScrollProgress(pinRef, 'pin');
  const items = toItems(parts);

  return (
    <>
      <section
        ref={pinRef}
        className={styles.pin}
        style={{ '--n': items.length } as CSSProperties}
        aria-labelledby="sobremesa-title"
      >
        <div className={styles.sticky}>
          <Eyebrow as="p" className={styles.eyebrow}>
            {eyebrow}
          </Eyebrow>
          <h1 id="sobremesa-title" className={styles.sentence}>
            {items.map((item, i) => (
              <Fragment key={i}>
                {i > 0 && ' '}
                {item.kind === 'word' ? (
                  <span className={styles.word} style={{ '--i': i } as CSSProperties}>
                    {item.text}
                  </span>
                ) : (
                  <span
                    className={styles.photo}
                    style={{ '--i': i } as CSSProperties}
                    aria-hidden="true"
                    title={item.label}
                  >
                    {item.src && <img src={item.src} alt="" decoding="async" />}
                  </span>
                )}
              </Fragment>
            ))}
          </h1>
        </div>
      </section>
      <p className={styles.cue}>
        <span>{cue}</span>
        <span className={styles.line} aria-hidden="true" />
      </p>
    </>
  );
}

export default Sobremesa;
