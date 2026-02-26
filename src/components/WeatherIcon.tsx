interface WeatherIconProps {
  code: number;
  className?: string;
}

function getWeatherEmoji(code: number): { emoji: string; label: string } {
  if (code === 0) return { emoji: '☀️', label: 'Ensoleillé' };
  if (code <= 2) return { emoji: '⛅', label: 'Partiellement nuageux' };
  if (code <= 3) return { emoji: '☁️', label: 'Nuageux' };
  if (code <= 49) return { emoji: '🌫️', label: 'Brouillard' };
  if (code <= 59) return { emoji: '🌧️', label: 'Bruine' };
  if (code <= 69) return { emoji: '🌧️', label: 'Pluie' };
  if (code <= 79) return { emoji: '❄️', label: 'Neige' };
  if (code <= 82) return { emoji: '🌦️', label: 'Averses' };
  if (code <= 86) return { emoji: '🌨️', label: 'Averses de neige' };
  if (code <= 99) return { emoji: '⛈️', label: 'Orage' };
  return { emoji: '🌡️', label: 'Inconnu' };
}

export default function WeatherIcon({ code, className = 'text-2xl' }: WeatherIconProps) {
  const { emoji, label } = getWeatherEmoji(code);
  return (
    <span className={className} title={label} aria-label={label}>
      {emoji}
    </span>
  );
}
