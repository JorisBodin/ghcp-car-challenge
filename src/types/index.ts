export interface Resort {
  id: string;
  name: string;
  country: string;
  altitude: number;
  lat: number;
  lon: number;
  description: string;
}

export interface WeatherData {
  temperature: number;
  windspeed: number;
  weathercode: number;
  snowDepth: number | null;
  time: string;
}

export interface HourlyForecast {
  time: string[];
  temperature_2m: number[];
  weathercode: number[];
  windspeed_10m: number[];
  snowfall: number[];
}

export interface DailyForecast {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weathercode: number[];
  windspeed_10m_max: number[];
  snowfall_sum: number[];
}

export interface OpenMeteoResponse {
  current_weather: {
    temperature: number;
    windspeed: number;
    weathercode: number;
    time: string;
  };
  hourly: HourlyForecast;
  daily: DailyForecast;
}
