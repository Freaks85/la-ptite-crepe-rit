import { useSeo } from '../hooks/useSeo';
import { lazy, Suspense } from 'react';
import { Hero } from '../sections';

// Lazy load des sections qui ne sont pas immédiatement visibles
const About = lazy(() => import('../sections/About'));
const Gallery = lazy(() => import('../sections/Gallery'));

const HomePage = () => {
  useSeo({
    title: "La P'tite Crêpe Rit | Crêperie Bretonne à Pornic (44)",
    description: "Crêperie artisanale à Pornic. Galettes au sarrasin, crêpes au froment faites maison avec des produits locaux. Terrasse, jardin et salle aux pierres apparentes. Réservation au 02 40 64 49 36.",
    path: '/',
  });

  return (
    <>
      <Hero />
      <Suspense fallback={<div className="min-h-screen" />}>
        <About />
      </Suspense>
      <Suspense fallback={<div className="min-h-screen" />}>
        <Gallery />
      </Suspense>
    </>
  );
};

export default HomePage;
