import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import { contactReasons } from '@/data/contact';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import type { Proposal } from '@/types';
import styles from './Proposals.module.css';

const turismo = contactReasons.find((reason) => reason.id === 'turismo');

// Proposal photos, named by proposal id (e.g. page-enoturismo/visita-dinamica.webp, 4:3). Extra
// photos named <id>-2.webp, <id>-3.webp... turn that proposal's photo into a slideshow.
const photos = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>('@/assets/images/{page-enoturismo,page-restaurante}/*.webp', {
      eager: true,
      import: 'default',
    }),
  ).map(([path, url]) => [path.split('/').pop()!.replace('.webp', ''), url]),
);

const photosOf = (id: string) =>
  [photos[id], ...[2, 3, 4, 5].map((n) => photos[`${id}-${n}`])].filter(Boolean) as string[];

const SLIDE_MS = 8000;

const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Several photos of one proposal, crossfading every 8 s (still with reduced motion). */
function Slideshow({ srcs, label }: { srcs: string[]; label: string }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setCurrent((n) => (n + 1) % srcs.length), SLIDE_MS);
    return () => clearInterval(timer);
  }, [srcs.length]);

  return (
    <div
      className={styles.slideshow}
      role="group"
      aria-roledescription="carrusel"
      aria-label={label}
    >
      {srcs.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={i === 0 ? label : ''}
          aria-hidden={i === current ? undefined : true}
          loading="lazy"
          decoding="async"
          className={i === current ? `${styles.slide} ${styles.slideOn}` : styles.slide}
        />
      ))}
      <div className={styles.dots} aria-hidden="true">
        {srcs.map((src, i) => (
          <span key={src} className={i === current ? styles.dotOn : styles.dot} />
        ))}
      </div>
    </div>
  );
}

interface ProposalsProps {
  /** Id of the section heading (also the anchor). */
  id: string;
  /** Visible title; without it, `label` names the section for screen readers. */
  heading?: string;
  label?: string;
  /** Optional line under the heading. */
  lead?: string;
  items: Proposal[];
}

/**
 * Proposals as large alternating rows: photo on one side, text, price and "Reservar" (WhatsApp)
 * on the other. Used on Enoturismo (visits) and Restaurante (menus, breakfast).
 */
function Proposals({ id, heading, label, lead, items }: ProposalsProps) {
  return (
    <section
      id={heading ? undefined : id}
      className={styles.section}
      aria-labelledby={heading ? id : undefined}
      aria-label={heading ? undefined : label}
    >
      {heading && (
        <div className={styles.head}>
          <RevealText fill as="h2" id={id} className={styles.heading} lines={[heading]} />
          {lead && <p className={styles.lead}>{lead}</p>}
        </div>
      )}

      <ol className={styles.list}>
        {items.map((item, index) => {
          const { title, category, summary, details, includes, courses, pairings, note } = item;
          return (
            <li key={item.id} className={styles.row}>
              <Reveal className={styles.media}>
                {photosOf(item.id).length > 1 ? (
                  <Slideshow srcs={photosOf(item.id)} label={title} />
                ) : (
                  <ImagePlaceholder
                    label={title}
                    ratio="4 / 3"
                    className={styles.photo}
                    src={photos[item.id]}
                  />
                )}
              </Reveal>

              <div className={styles.body}>
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {category && <p className={styles.category}>{category}</p>}
                <RevealText fill as="h3" className={styles.title} lines={[title]} />
                <Reveal className={styles.details}>
                  <p className={styles.summary}>{summary}</p>
                  {details?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {includes.length > 0 && (
                    <ul className={styles.includes}>
                      {includes.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  )}
                  {courses && (
                    <dl className={styles.courses}>
                      {courses.map(({ label, text }) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{text}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {pairings && (
                    <dl className={styles.pairings}>
                      {pairings.map(({ wine, pairing }) => (
                        <div key={wine}>
                          <dt>{wine}</dt>
                          <dd>{pairing}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {note && <p className={styles.note}>{note}</p>}
                  {(item.duration || item.price) && (
                    <p className={styles.meta}>
                      {[item.duration, item.price].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  {turismo && (
                    <Button
                      href={buildWhatsAppUrl(turismo.whatsapp, `Hola, quiero reservar: ${title}.`)}
                    >
                      Reservar
                    </Button>
                  )}
                </Reveal>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default Proposals;
