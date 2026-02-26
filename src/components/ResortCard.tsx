import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import type { Resort } from '../types';
import { fetchWeather } from '../services/weatherService';
import WeatherIcon from './WeatherIcon';

interface ResortCardProps {
  resort: Resort;
}

export default function ResortCard({ resort }: ResortCardProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['weather', resort.id],
    queryFn: () => fetchWeather(resort.lat, resort.lon),
    staleTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  return (
    <Link
      to={`/resort/${resort.id}`}
      className="block bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-5 border border-slate-200 hover:border-blue-300"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h2 className="text-xl font-bold text-slate-800">{resort.name}</h2>
          <p className="text-sm text-slate-500">{resort.country} — {resort.altitude}m</p>
        </div>
        {isLoading && (
          <div className="w-8 h-8 rounded-full border-4 border-blue-200 border-t-blue-500 animate-spin" />
        )}
        {isError && <span className="text-red-400 text-sm">Erreur</span>}
        {data && (
          <WeatherIcon code={data.current_weather.weathercode} className="text-4xl" />
        )}
      </div>

      <p className="text-sm text-slate-600 mb-4">{resort.description}</p>

      {data && (
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-blue-700">
              {Math.round(data.current_weather.temperature)}°C
            </p>
            <p className="text-xs text-blue-500 mt-1">Température</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-slate-700">
              {Math.round(data.current_weather.windspeed)} km/h
            </p>
            <p className="text-xs text-slate-500 mt-1">Vent</p>
          </div>
        </div>
      )}

      {!data && !isLoading && !isError && (
        <div className="h-16 bg-slate-100 rounded-xl animate-pulse" />
      )}
    </Link>
  );
}
