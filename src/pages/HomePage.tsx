import { Suspense, lazy } from 'react';
import { resorts } from '../data/resorts';
import ResortCard from '../components/ResortCard';

const ResortMap = lazy(() => import('../components/ResortMap'));

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <span className="text-3xl">⛷️</span>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Météo des Neiges</h1>
            <p className="text-sm text-slate-500">Conditions météo en temps réel pour les stations alpines</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <section>
          <h2 className="text-lg font-semibold text-slate-700 mb-4">Carte des stations</h2>
          <Suspense fallback={<div className="h-80 bg-slate-200 rounded-2xl animate-pulse" />}>
            <ResortMap resorts={resorts} />
          </Suspense>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-700 mb-4">
            {resorts.length} stations — Région genevoise et Alpes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {resorts.map((resort) => (
              <ResortCard key={resort.id} resort={resort} />
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-16 py-6 text-center text-sm text-slate-400">
        Données météo fournies par{' '}
        <a
          href="https://open-meteo.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          Open-Meteo
        </a>
        {' '}• Cartes{' '}
        <a
          href="https://openstreetmap.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          OpenStreetMap
        </a>
      </footer>
    </div>
  );
}
