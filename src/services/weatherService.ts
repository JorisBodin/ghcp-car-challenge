import type { OpenMeteoResponse } from '../types';

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

export async function fetchWeather(lat: number, lon: number): Promise<OpenMeteoResponse> {
  const params = new URLSearchParams({
    latitude: lat.toString(),
    longitude: lon.toString(),
    current_weather: 'true',
    hourly: 'temperature_2m,weathercode,windspeed_10m,snowfall',
    daily: 'temperature_2m_max,temperature_2m_min,weathercode,windspeed_10m_max,snowfall_sum',
    timezone: 'Europe/Zurich',
    forecast_days: '7',
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Erreur météo: ${response.statusText}`);
  }
  return response.json() as Promise<OpenMeteoResponse>;
}
