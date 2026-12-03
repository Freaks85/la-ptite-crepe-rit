import { useSeo } from '../hooks/useSeo';
import { lazy, Suspense } from 'react';

const Menu = lazy(() => import('../sections/Menu'));

const MenuPage = () => {
  useSeo({
    title: "La Carte | Galettes, Crêpes & Cidres – La P'tite Crêpe Rit Pornic",
    description: "Découvrez la carte de La P'tite Crêpe Rit à Pornic : galettes de sarrasin, crêpes sucrées, pancakes, salades, glaces artisanales, cidres bretons et cocktails. Farine et œufs bio.",
    path: '/carte',
  });

  return (
    <div className="pt-20">
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-sage border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <Menu />
      </Suspense>
    </div>
  );
};

export default MenuPage;
