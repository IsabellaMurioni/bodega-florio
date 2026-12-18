import { Link } from 'react-router';
import markWhite from '@/assets/brand/mark-white.png';
import Reveal from '@/components/ui/Reveal';
import { contactReasons, emails, locations, vinoteca, waLink } from '@/data/contact';
import { wineCategories } from '@/data/wineCategories';
import { GOOGLE_REVIEWS_URL, INSTAGRAM_BODEGA_URL, TIENDA_URL } from '@/services/links';
import styles from './Footer.module.css';

const bodega = locations[0];
const turismo = contactReasons.find((reason) => reason.id === 'turismo');
const minorista = contactReasons.find((reason) => reason.id === 'minorista');
const year = new Date().getFullYear();

type FooterIcon = 'phone' | 'pin' | 'mail';
/** An item with `to` is an internal route, with `href` an external link, with neither plain text. */
type FooterItem = { label: string; to?: string; href?: string; icon?: FooterIcon; email?: boolean };
/** A column heading links to `to` (route) or `href` (external, new tab) when given. */
type FooterColumn = { title: string; to?: string; href?: string; items: FooterItem[] };

const columns: FooterColumn[] = [
  {
    title: 'Vinos',
    to: '/vinos',
    items: wineCategories.map(({ id, label }) => ({ label, to: `/vinos?linea=${id}` })),
  },
  {
    title: 'Visitanos',
    items: [
      { label: 'Enoturismo', to: '/enoturismo' },
      { label: 'Restaurante', to: '/restaurante' },
      ...(bodega
        ? [
            {
              label: `${bodega.address}, ${bodega.city}`,
              href: bodega.mapsUrl,
              icon: 'pin' as const,
            },
          ]
        : []),
    ],
  },
  {
    title: 'Comprar',
    href: TIENDA_URL,
    items: [
      { label: 'Tienda online ↗', href: TIENDA_URL },
      // Label only; the link opens WhatsApp.
      ...(minorista
        ? [{ label: 'Venta y envíos', href: waLink(minorista.whatsapp), icon: 'phone' as const }]
        : []),
      { label: emails.minorista, href: `mailto:${emails.minorista}`, icon: 'mail', email: true },
      { label: `${vinoteca.name} · La Boca`, href: vinoteca.mapsUrl, icon: 'pin' },
    ],
  },
  {
    title: 'Contacto',
    to: '/contacto',
    items: [
      { label: 'Escribinos →', to: '/contacto' },
      ...(turismo
        ? [
            {
              label: 'Turismo y restaurante',
              href: waLink(turismo.whatsapp),
              icon: 'phone' as const,
            },
          ]
        : []),
      { label: '@floriobodega ↗', href: INSTAGRAM_BODEGA_URL },
      { label: 'Reseñas en Google ★', href: GOOGLE_REVIEWS_URL },
    ],
  },
];

function PhoneIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

const icons: Record<FooterIcon, typeof PhoneIcon> = {
  phone: PhoneIcon,
  pin: PinIcon,
  mail: MailIcon,
};

function ItemContent({ label, icon, email }: FooterItem) {
  // Allow a line break before the @ in narrow columns.
  const text = email ? (
    <span>
      {label.split('@')[0]}
      <wbr />@{label.split('@')[1]}
    </span>
  ) : (
    label
  );
  if (!icon) return <>{text}</>;
  const Icon = icons[icon];
  return (
    <>
      <span className={styles.icon} aria-hidden="true">
        <Icon />
      </span>
      {text}
    </>
  );
}

function FooterEntry(item: FooterItem) {
  const className = item.icon ? styles.contactItem : undefined;
  if (item.to) {
    return (
      <Link to={item.to} className={className}>
        <ItemContent {...item} />
      </Link>
    );
  }
  if (item.href) {
    const external = item.href.startsWith('http');
    return (
      <a
        href={item.href}
        className={className}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <ItemContent {...item} />
      </a>
    );
  }
  return (
    <span className={className}>
      <ItemContent {...item} />
    </span>
  );
}

/** Footer: centered logo, four columns (Vinos, Visitanos, Comprar, Contacto) and the legal line. */
function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Reveal className={styles.logoWrap}>
          <Link to="/" className={styles.logo}>
            <img src={markWhite} alt="Bodega Florio" width={88} height={88} />
          </Link>
        </Reveal>

        <div className={styles.columns}>
          {columns.map(({ title, to, href, items }, i) => (
            <Reveal key={title} delay={120 + i * 100} className={styles.column}>
              <h2 className={styles.heading}>
                {to ? (
                  <Link to={to}>{title}</Link>
                ) : href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {title}
                  </a>
                ) : (
                  title
                )}
              </h2>
              <ul className={styles.list}>
                {items.map((item) => (
                  <li key={item.label}>
                    <FooterEntry {...item} />
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className={styles.legal}>
          <span>© {year} Bodega Florio</span>
          <span>Beber con moderación. Prohibida su venta a menores de 18 años.</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
