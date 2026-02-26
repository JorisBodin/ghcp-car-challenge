import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { resorts } from '../data/resorts';
import { fetchWeather } from '../services/weatherService';
import WeatherIcon from '../components/WeatherIcon';

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export default function ResortDetailPage() {
  const { id } = useParams<{ id: string }>();
  const resort = resorts.find((r) => r.id === id);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['weather', id],
    queryFn: () => fetchWeather(resort!.lat, resort!.lon),
    enabled: !!resort,
    staleTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  if (!resort) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-slate-600 mb-4">Station introuvable</p>
          <Link to="/" className="text-blue-600 hover:underline">← Retour à l'accueil</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/" className="text-blue-600 hover:underline text-sm">← Retour</Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">{resort.name}</h1>
            <p className="text-sm text-slate-500">{resort.country} — {resort.altitude}m d'altitude</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-white rounded-2xl animate-pulse" />
            ))}
          </div>
        )}

        {isError && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center text-red-600">
            Impossible de charger les données météo. Veuillez réessayer plus tard.
          </div>
        )}

        {data && (
          <>
            <section className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-lg font-semibold text-slate-700 mb-4">Météo actuelle</h2>
              <div className="flex items-center gap-6">
                <WeatherIcon code={data.current_weather.weathercode} className="text-6xl" />
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 flex-1">
                  <div className="bg-blue-50 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-blue-700">
                      {Math.round(data.current_weather.temperature)}°C
                    </p>
                    <p className="text-xs text-blue-500 mt-1">Température</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-slate-700">
                      {Math.round(data.current_weather.windspeed)} km/h
                    </p>
                    <p className="text-xs text-slate-500 mt-1">Vent</p>
                  </div>
                  <div className="bg-sky-50 rounded-xl p-4 text-center col-span-2 md:col-span-1">
                    <p className="text-3xl font-bold text-sky-700">
                      {new Date(data.current_weather.time).toLocaleTimeString('fr-FR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                    <p className="text-xs text-sky-500 mt-1">Heure locale</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-lg font-semibold text-slate-700 mb-4">Prévisions 7 jours</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {data.daily.time.map((date, i) => (
                  <div
                    key={date}
                    className="bg-slate-50 rounded-xl p-3 text-center"
                  >
                    <p className="text-xs font-medium text-slate-600 mb-1">
                      {formatDate(date)}
                    </p>
                    <WeatherIcon code={data.daily.weathercode[i]!} className="text-2xl" />
                    <p className="text-sm font-bold text-slate-800 mt-1">
                      {Math.round(data.daily.temperature_2m_max[i]!)}°
                    </p>
                    <p className="text-xs text-slate-500">
                      {Math.round(data.daily.temperature_2m_min[i]!)}°
                    </p>
                    {(data.daily.snowfall_sum[i] ?? 0) > 0 && (
                      <p className="text-xs text-blue-500 mt-1">
                        ❄️ {Math.round(data.daily.snowfall_sum[i]!)}cm
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        <div className="text-sm text-slate-400">
          <p>{resort.description}</p>
          <p className="mt-1">Coordonnées : {resort.lat}°N, {resort.lon}°E</p>
        </div>
      </main>
    </div>
  );
}
