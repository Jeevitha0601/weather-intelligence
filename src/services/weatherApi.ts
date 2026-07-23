import { CityResult, ForecastResponse, GeocodingResponse } from '../types/weather';

export class WeatherApiError extends Error {
  code: 'CITY_NOT_FOUND' | 'API_FAILED' | 'NETWORK_ERROR';

  constructor(message: string, code: 'CITY_NOT_FOUND' | 'API_FAILED' | 'NETWORK_ERROR') {
    super(message);
    this.name = 'WeatherApiError';
    this.code = code;
  }
}

/**
 * Searches for a city name using Open-Meteo Geocoding API
 * https://geocoding-api.open-meteo.com/v1/search?name={CITY_NAME}&count=5
 */
export async function searchCity(cityName: string): Promise<CityResult[]> {
  const trimmed = cityName.trim();
  if (!trimmed) {
    return [];
  }

  if (!navigator.onLine) {
    throw new WeatherApiError('Network error.', 'NETWORK_ERROR');
  }

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      trimmed
    )}&count=5`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new WeatherApiError('Unable to fetch weather information.', 'API_FAILED');
    }

    const data: GeocodingResponse = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new WeatherApiError('City not found.', 'CITY_NOT_FOUND');
    }

    return data.results;
  } catch (err: unknown) {
    if (err instanceof WeatherApiError) {
      throw err;
    }

    if (err instanceof TypeError && err.message.toLowerCase().includes('fetch')) {
      throw new WeatherApiError('Network error.', 'NETWORK_ERROR');
    }

    throw new WeatherApiError('Unable to fetch weather information.', 'API_FAILED');
  }
}

/**
 * Fetches 7-day forecast data using Open-Meteo Forecast API
 * https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lng}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=7&timezone=auto
 */
export async function fetchWeatherForecast(
  latitude: number,
  longitude: number
): Promise<ForecastResponse> {
  if (!navigator.onLine) {
    throw new WeatherApiError('Network error.', 'NETWORK_ERROR');
  }

  try {
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
      daily: 'temperature_2m_max,temperature_2m_min,weather_code',
      forecast_days: '7',
      timezone: 'auto',
    });

    const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new WeatherApiError('Unable to fetch weather information.', 'API_FAILED');
    }

    const data: ForecastResponse = await response.json();

    if (!data.current || !data.daily) {
      throw new WeatherApiError('Unable to fetch weather information.', 'API_FAILED');
    }

    return data;
  } catch (err: unknown) {
    if (err instanceof WeatherApiError) {
      throw err;
    }

    if (err instanceof TypeError && err.message.toLowerCase().includes('fetch')) {
      throw new WeatherApiError('Network error.', 'NETWORK_ERROR');
    }

    throw new WeatherApiError('Unable to fetch weather information.', 'API_FAILED');
  }
}
