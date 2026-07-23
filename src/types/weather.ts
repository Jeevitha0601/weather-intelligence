export interface CityResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  feature_code?: string;
  country_code?: string;
  admin1?: string;
  admin2?: string;
  admin3?: string;
  admin4?: string;
  timezone: string;
  population?: number;
  postcodes?: string[];
  country_id?: number;
  country: string;
}

export interface GeocodingResponse {
  results?: CityResult[];
  generationtime_ms: number;
}

export interface CurrentWeather {
  time: string;
  interval: number;
  temperature_2m: number;
  relative_humidity_2m: number;
  weather_code: number;
  wind_speed_10m: number;
}

export interface CurrentWeatherUnits {
  time: string;
  interval: string;
  temperature_2m: string;
  relative_humidity_2m: string;
  weather_code: string;
  wind_speed_10m: string;
}

export interface DailyForecast {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weather_code: number[];
}

export interface DailyForecastUnits {
  time: string;
  temperature_2m_max: string;
  temperature_2m_min: string;
  weather_code: string;
}

export interface ForecastResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units: CurrentWeatherUnits;
  current: CurrentWeather;
  daily_units: DailyForecastUnits;
  daily: DailyForecast;
}

export interface WeatherCondition {
  code: number;
  label: string;
  description: string;
  iconName: string; // Key for icon rendering
  bgGradient: string;
  badgeColor: string;
}

export interface Recommendation {
  id: string;
  type: 'umbrella' | 'hydration' | 'wind' | 'pleasant' | 'cold' | 'uv' | 'general';
  title: string;
  description: string;
  icon: string;
  severity: 'info' | 'warning' | 'success';
}

export interface SearchHistoryItem {
  id: string;
  city: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timestamp: number;
}

export type TemperatureUnit = 'C' | 'F';
