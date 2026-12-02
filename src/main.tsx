import { StrictMode } from 'react';
import { preload } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, redirect, RouterProvider } from 'react-router';
import './index.css';
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Enoturismo from '@/pages/Enoturismo';
import Vinos from '@/pages/Vinos';
import VinoDetalle from '@/pages/VinoDetalle';
import Reservas from '@/pages/Reservas';
import Contacto from '@/pages/Contacto';
import NotFound from '@/pages/NotFound';
import krylonUrl from '@/assets/fonts/krylon/Krylon-Regular.woff2?url';
import neutralSansUrl from '@/assets/fonts/neutral-sans/NeutralSansVF.woff2?url';

// Preload both brand fonts (same hashed URLs the @font-face rules resolve to).
for (const href of [krylonUrl, neutralSansUrl]) {
  preload(href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
}

// Dev-only style guide at /estilos; the branch is removed from production builds.
const devRoutes = import.meta.env.DEV
  ? [
      {
        path: 'estilos',
        handle: { noHero: true },
        HydrateFallback: () => null,
        lazy: async () => ({ Component: (await import('@/pages/dev/Estilos')).default }),
      },
    ]
  : [];

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'enoturismo', Component: Enoturismo, handle: { theme: 'light' } },
      { path: 'vinos', Component: Vinos, handle: { noHero: true, theme: 'bordeaux' } },
      {
        path: 'vinos/:slug',
        Component: VinoDetalle,
        handle: { noHero: true, theme: 'bordeaux' },
      },
      { path: 'restaurante', Component: Reservas, handle: { theme: 'light' } },
      // Old address: keep links and bookmarks to /reservas working.
      { path: 'reservas', loader: () => redirect('/restaurante') },
      { path: 'contacto', Component: Contacto, handle: { theme: 'bordeaux-top' } },
      ...devRoutes,
      { path: '*', Component: NotFound, handle: { noHero: true } },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
