import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import logoBordeaux from '@/assets/brand/logo-bordeaux.png';
import logoWhite from '@/assets/brand/logo-white.png';
import CartIcon from '@/components/ui/icons/CartIcon';
import { useIntro } from '@/hooks/useIntro';
import { useNoHero, usePageTheme } from '@/hooks/useNoHero';
import { TIENDA_URL } from '@/services/links';
import SiteMenu, { MENU_ID } from './SiteMenu';
import styles from './Nav.module.css';

/** Left side of the bar; Contacto, Tienda and the burger sit on the right. */
const pageLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/enoturismo', label: 'Enoturismo' },
  { to: '/vinos', label: 'Vinos' },
  { to: '/restaurante', label: 'Restaurante' },
];

// Compact past COMPACT_AT; back to the top state below EXPAND_AT (hysteresis avoids flicker).
const COMPACT_AT = 72;
const EXPAND_AT = 48;

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? `${styles.link} ${styles.active}` : styles.link;

function ArrowUpRight() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/**
 * Fixed header, never hidden. Top state (over the hero): transparent, white. Scrolled, or on
 * routes without a hero: white bar with a thin rule, bordeaux. The state lives on
 * html[data-nav] so CSS, including --header-height, can follow it.
 */
function Nav() {
  const { pathname } = useLocation();
  const noHero = useNoHero();
  const theme = usePageTheme();
  // Bordeaux pages and pages with a bordeaux top block share the white-on-red nav.
  const dark = theme === 'bordeaux' || theme === 'bordeaux-top';
  const light = theme === 'light';
  const introDone = useIntro();
  // The menu is tied to the path it was opened on, so any route change closes it.
  const [menuOn, setMenuOn] = useState<string | null>(null);
  const menuOpen = menuOn === pathname;
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let compact = false;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const next = noHero || (compact ? y > EXPAND_AT : y > COMPACT_AT);
      if (next !== compact) {
        compact = next;
        if (compact) root.dataset.nav = 'compact';
        else delete root.dataset.nav;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      delete root.dataset.nav;
    };
  }, [noHero]);

  // Whole-bordeaux pages (/vinos) keep the full top-state size even when scrolled; pages with
  // only a bordeaux top block (/contacto) shrink like the rest.
  const fullSize = theme === 'bordeaux';
  useEffect(() => {
    if (!fullSize) return;
    const root = document.documentElement;
    root.dataset.navSize = 'full';
    return () => {
      delete root.dataset.navSize;
    };
  }, [fullSize]);

  const closeMenu = () => {
    setMenuOn(null);
    burgerRef.current?.focus({ preventScroll: true });
  };

  return (
    <header
      className={[
        styles.header,
        introDone && styles.ready,
        dark && styles.dark,
        light && styles.light,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <nav className={styles.bar} aria-label="Principal">
        <div className={styles.left}>
          {pageLinks.map(({ to, label }, i) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={(state) => `${linkClass(state)} ${styles.reveal} ${styles.desktopOnly}`}
              style={{ '--i': i } as CSSProperties}
            >
              {label}
            </NavLink>
          ))}
        </div>

        <Link to="/" className={styles.logo} aria-label="Bodega Florio, inicio">
          <img src={logoWhite} alt="" width={410} height={140} className={styles.logoWhite} />
          <img src={logoBordeaux} alt="" width={410} height={140} className={styles.logoBordeaux} />
        </Link>

        <div className={styles.right}>
          <NavLink
            to="/contacto"
            className={(state) => `${linkClass(state)} ${styles.reveal} ${styles.desktopOnly}`}
            style={{ '--i': 4 } as CSSProperties}
          >
            Contacto
          </NavLink>
          <a
            href={TIENDA_URL}
            target="_blank"
            rel="noopener"
            className={`${styles.link} ${styles.reveal} ${styles.desktopOnly}`}
            style={{ '--i': 5 } as CSSProperties}
          >
            Tienda <ArrowUpRight />
          </a>
          <a
            href={TIENDA_URL}
            target="_blank"
            rel="noopener"
            className={`${styles.cart} ${styles.mobileOnly}`}
            aria-label="Ir a la tienda online"
          >
            <CartIcon size={24} />
          </a>
          <button
            ref={burgerRef}
            type="button"
            className={`${styles.burger} ${styles.reveal}`}
            style={{ '--i': 6 } as CSSProperties}
            aria-expanded={menuOpen}
            aria-controls={MENU_ID}
            aria-label="Abrir menú"
            onClick={() => setMenuOn(pathname)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      <SiteMenu open={menuOpen} onClose={closeMenu} pathname={pathname} />
    </header>
  );
}

export default Nav;
