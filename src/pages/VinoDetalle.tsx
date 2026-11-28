import { Link, useLocation, useParams } from 'react-router';
import BottlePlaceholder from '@/components/ui/BottlePlaceholder';
import Button from '@/components/ui/Button';
import Eyebrow from '@/components/ui/Eyebrow';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import { wineCategories } from '@/data/wineCategories';
import { getBuyLink, getRelatedWines, getWineBySlug } from '@/services/wines';
import type { Wine } from '@/types';
import NotFound from './NotFound';
import styles from './VinoDetalle.module.css';

const BOTTLE_COLOR = '#240303';

const lineLabel = (wine: Wine) =>
  wineCategories.find((category) => category.id === wine.category)?.label ?? '';

/** Listing links pass their query (?linea=, ?vista=) in the location state so "back" keeps it. */
export interface WineDetailState {
  from?: string;
}

function BuyButton({ wine }: { wine: Wine }) {
  const buy = getBuyLink(wine);
  return buy.to ? (
    <Button variant="white" to={buy.to}>
      Consultar
    </Button>
  ) : (
    <Button variant="white" href={buy.href ?? ''}>
      Comprar
    </Button>
  );
}

/**
 * Wine detail page (/vinos/:slug, slug = wine id). Hero with the giant name behind the bottle,
 * description and tasting notes, technical sheet, buy band and other wines. Optional fields are
 * only rendered when the winery has confirmed them.
 */
function VinoDetalle() {
  const { slug } = useParams();
  const location = useLocation();
  const wine = getWineBySlug(slug);
  if (!wine) return <NotFound />;

  const from = (location.state as WineDetailState | null)?.from;
  const backTo = from?.startsWith('?') ? `/vinos${from}` : '/vinos';
  const label = lineLabel(wine);
  const meta = [wine.alcohol, wine.vintage].filter(Boolean);
  const notes = wine.tastingNotes;
  const noteColumns = [
    { name: 'Vista', text: notes?.vista },
    { name: 'Nariz', text: notes?.nariz },
    { name: 'Boca', text: notes?.boca },
  ].filter((note): note is { name: string; text: string } => Boolean(note.text));
  const sheetRows = [
    wine.varietal && { label: 'Varietal', value: wine.varietal },
    wine.servingTemp && { label: 'Temperatura de servicio', value: wine.servingTemp },
    wine.pairing && { label: 'Maridaje', value: wine.pairing },
    ...(wine.tech ?? []),
  ].filter((row): row is { label: string; value: string } => Boolean(row));
  const related = getRelatedWines(wine);

  return (
    // key: moving between wines remounts the page so the reveals replay.
    <article key={wine.id} className={styles.page}>
      <title>{`${wine.name} | Bodega Florio`}</title>

      <header className={styles.hero}>
        <Link to={backTo} className={styles.back}>
          ← Todos los vinos
        </Link>
        {/* The giant name is the page heading, drawn behind the bottle. */}
        <RevealText as="h1" className={styles.title} lines={[wine.name]} />
        <BottlePlaceholder
          label={wine.name}
          height={560}
          color={BOTTLE_COLOR}
          className={styles.heroBottle}
        />
        <div className={styles.heroInfo}>
          <Eyebrow as="p">{label}</Eyebrow>
          {meta.length > 0 && (
            <ul className={styles.meta}>
              {meta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <section className={styles.about} aria-label="Descripción">
        <Reveal>
          <p className={styles.description}>{wine.description}</p>
        </Reveal>
        {noteColumns.length > 0 && (
          <div className={styles.notes}>
            {noteColumns.map(({ name, text }, i) => (
              <Reveal key={name} delay={i * 120} className={styles.note}>
                <Eyebrow as="p">{name}</Eyebrow>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {sheetRows.length > 0 && (
        <section className={styles.sheet} aria-labelledby="ficha-tecnica">
          <div className={styles.sheetBottle}>
            <BottlePlaceholder label={wine.name} height={480} color={BOTTLE_COLOR} />
          </div>
          <div className={styles.sheetData}>
            <RevealText
              as="h2"
              id="ficha-tecnica"
              className={styles.sectionTitle}
              lines={['Ficha técnica']}
            />
            <dl className={styles.rows}>
              {sheetRows.map((row) => (
                <Reveal key={row.label} className={styles.row}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className={styles.buy} aria-label="Comprar">
        <RevealText as="p" className={styles.buyName} lines={[wine.name]} />
        <Reveal className={styles.buyAction}>
          <BuyButton wine={wine} />
        </Reveal>
      </section>

      {related.length > 0 && (
        <section className={styles.related} aria-labelledby="otros-vinos">
          <RevealText
            as="h2"
            id="otros-vinos"
            className={styles.sectionTitle}
            lines={['Otros vinos']}
          />
          <ul className={styles.relatedList}>
            {related.map((other, i) => (
              <li key={other.id}>
                <Reveal delay={i * 80}>
                  <Link to={`/vinos/${other.id}`} state={{ from }} className={styles.card}>
                    <BottlePlaceholder
                      label={other.name}
                      height={220}
                      color={BOTTLE_COLOR}
                      className={styles.cardBottle}
                    />
                    <span className={styles.cardName}>{other.name}</span>
                    <span className={styles.cardLine}>{lineLabel(other)}</span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

export default VinoDetalle;
