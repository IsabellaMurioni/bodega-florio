import { Link, Navigate, useLocation, useParams } from 'react-router';
import BottlePlaceholder from '@/components/ui/BottlePlaceholder';
import Button from '@/components/ui/Button';
import Eyebrow from '@/components/ui/Eyebrow';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import { wineCategories } from '@/data/wineCategories';
import { getBuyLink, getRelatedWines, getWineBySlug, getWineRedirect } from '@/services/wines';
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
 * then the catalog sheet (Descripción, Aromas, Sabores, Maridaje) beside a sticky bottle, the buy
 * band and other wines. Wines without a catalog sheet (Industriales) show their description only.
 */
function VinoDetalle() {
  const { slug } = useParams();
  const location = useLocation();
  const redirect = getWineRedirect(slug);
  if (redirect) return <Navigate to={`/vinos/${redirect}`} replace state={location.state} />;
  const wine = getWineBySlug(slug);
  if (!wine) return <NotFound />;

  const from = (location.state as WineDetailState | null)?.from;
  const backTo = from?.startsWith('?') ? `/vinos${from}` : '/vinos';
  const ficha = wine.ficha;
  const blocks = ficha
    ? [
        { label: 'Descripción', text: ficha.descripcion },
        { label: 'Aromas', text: ficha.aromas },
        { label: 'Sabores', text: ficha.sabores },
        { label: 'Maridaje', text: ficha.maridaje },
      ].filter((block): block is { label: string; text: string } => Boolean(block.text))
    : [];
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
          <Eyebrow as="p">{lineLabel(wine)}</Eyebrow>
        </div>
      </header>

      {blocks.length > 0 ? (
        <section className={styles.sheet} aria-label="Ficha del vino">
          <div className={styles.sheetBottle} aria-hidden="true">
            <BottlePlaceholder label={wine.name} height={480} color={BOTTLE_COLOR} />
          </div>
          <dl className={styles.blocks}>
            {blocks.map((block) => (
              <Reveal key={block.label} className={styles.block}>
                <dt>{block.label}</dt>
                <dd>{block.text}</dd>
              </Reveal>
            ))}
          </dl>
        </section>
      ) : (
        <section className={styles.about} aria-label="Descripción">
          <Reveal>
            <p className={styles.description}>{wine.description}</p>
          </Reveal>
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
