import { useEffect, useRef, type CSSProperties } from 'react';
import { Link, NavLink } from 'react-router';
import logoWhite from '@/assets/brand/logo-white.png';
import IconButton from '@/components/ui/IconButton';
import { TIENDA_URL } from '@/services/links';
import { lockScroll, unlockScroll } from '@/services/smoothScroll';
import chipContacto from '@/assets/images/menu/contacto.webp';
import chipEnoturismo from '@/assets/images/menu/enoturismo.webp';
import chipRestaurante from '@/assets/images/menu/restaurante.webp';
import chipVinos from '@/assets/images/menu/vinos.webp';
import styles from './SiteMenu.module.css';

export const MENU_ID = 'site-menu';

/** Main items. `chip` is the photo shown inside the word on hover (720 x 300 WebP, 2.4:1). */
const items = [
  { to: '/enoturismo', word: 'Enoturismo', chip: `url(${chipEnoturismo})` },
  { to: '/vinos', word: 'Vinos', chip: `url(${chipVinos})` },
  { to: '/restaurante', word: 'Restaurante', chip: `url(${chipRestaurante})` },
  { to: '/contacto', word: 'Contacto', chip: `url(${chipContacto})` },
];

const pad = (n: number) => String(n).padStart(2, '0');

/** Splits a word in two halves so the hover chip can open in the middle of it. */
const splitWord = (word: string) => {
  const cut = Math.ceil(word.length / 2);
  return [word.slice(0, cut), word.slice(cut)] as const;
};

function Close() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M4 4l16 16M20 4 4 20" />
    </svg>
  );
}

interface SiteMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

/**
 * Full-screen bordeaux menu. Opens with a gold, then bordeaux curtain layer; the main items enter
 * from a skew, staggered. Top bar: just the centered logo and the close button. Below, the four
 * big items (01-04), centered vertically, and "05 Tienda online" in small type.
 * Escape closes, focus is trapped inside, and page scroll is frozen.
 * Its links go through the page curtain like any other internal link.
 */
function SiteMenu({ open, onClose, pathname }: SiteMenuProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !rootRef.current) return;
      // Focus trap: cycle within the menu.
      const focusables = [
        ...rootRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      unlockScroll();
    };
  }, [open, onClose]);

  return (
    <div
      ref={rootRef}
      id={MENU_ID}
      className={open ? `${styles.menu} ${styles.open}` : styles.menu}
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      inert={!open}
      data-lenis-prevent
    >
      <span className={styles.layerGold} aria-hidden="true" />
      <span className={styles.layerBordeaux} aria-hidden="true" />

      <div className={styles.content}>
        {/* Logo | close; the empty first column keeps the logo truly centered. */}
        <div className={styles.top}>
          <span aria-hidden="true" />
          <Link to="/" className={styles.logo} aria-label="Bodega Florio, inicio" onClick={onClose}>
            <img src={logoWhite} alt="" width={410} height={140} />
          </Link>
          <div className={styles.topRight}>
            <IconButton ref={closeRef} label="Cerrar menú" variant="outline" onClick={onClose}>
              <Close />
            </IconButton>
          </div>
        </div>

        <nav className={styles.nav} aria-label="Menú principal">
          <ol className={styles.items}>
            {items.map(({ to, word, chip }, i) => {
              const [head, tail] = splitWord(word.toUpperCase());
              return (
                <li
                  key={to}
                  className={styles.item}
                  style={{ '--i': i, '--indent': i % 2 } as CSSProperties}
                >
                  <NavLink
                    to={to}
                    end
                    onClick={onClose}
                    className={({ isActive }) =>
                      isActive && pathname === to
                        ? `${styles.itemLink} ${styles.current}`
                        : styles.itemLink
                    }
                  >
                    <span className={styles.itemInner}>
                      <span className={styles.number}>{pad(i + 1)}</span>
                      <span className={styles.word} aria-label={word}>
                        <span aria-hidden="true">{head}</span>
                        <span
                          className={styles.chip}
                          style={{ backgroundImage: chip }}
                          aria-hidden="true"
                        />
                        <span aria-hidden="true">{tail}</span>
                      </span>
                    </span>
                  </NavLink>
                </li>
              );
            })}
          </ol>

          <ul className={styles.secondary}>
            <li>
              <a href={TIENDA_URL} target="_blank" rel="noopener">
                <span className={styles.number}>05</span>Tienda online ↗
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default SiteMenu;
