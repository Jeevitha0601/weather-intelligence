import { ForecastResponse, Recommendation, WeatherCondition } from '../types/weather';

/**
 * WMO Weather interpretation codes (WW) mapping
 * http://www.nodc.noaa.gov/archive/arc0021/0002199/1.1/data/0-data/HTML/WMO-CODE/WMO4677.HTM
 */
export const WMO_WEATHER_CODES: Record<number, WeatherCondition> = {
  0: {
    code: 0,
    label: 'Clear Sky',
    description: 'Bright and clear conditions',
    iconName: 'Sun',
    bgGradient: 'from-amber-400/20 to-sky-500/10',
    badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  },
  1: {
    code: 1,
    label: 'Mainly Clear',
    description: 'Mostly sunny with scattered clouds',
    iconName: 'SunCloud',
    bgGradient: 'from-sky-400/20 to-blue-500/10',
    badgeColor: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  },
  2: {
    code: 2,
    label: 'Partly Cloudy',
    description: 'Mix of sun and clouds',
    iconName: 'CloudSun',
    bgGradient: 'from-blue-400/20 to-indigo-500/10',
    badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  },
  3: {
    code: 3,
    label: 'Overcast',
    description: 'Dense cloud coverage',
    iconName: 'Cloud',
    bgGradient: 'from-slate-400/20 to-slate-600/10',
    badgeColor: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300',
  },
  45: {
    code: 45,
    label: 'Foggy',
    description: 'Reduced visibility due to fog',
    iconName: 'CloudFog',
    bgGradient: 'from-slate-300/20 to-zinc-500/10',
    badgeColor: 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300',
  },
  48: {
    code: 48,
    label: 'Freezing Fog',
    description: 'Depositing rime fog and ice crystals',
    iconName: 'CloudFog',
    bgGradient: 'from-cyan-300/20 to-slate-500/10',
    badgeColor: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300',
  },
  51: {
    code: 51,
    label: 'Light Drizzle',
    description: 'Gentle fine mist rain',
    iconName: 'CloudDrizzle',
    bgGradient: 'from-blue-300/20 to-cyan-500/10',
    badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  },
  53: {
    code: 53,
    label: 'Moderate Drizzle',
    description: 'Continuous light rainfall',
    iconName: 'CloudDrizzle',
    bgGradient: 'from-blue-400/20 to-cyan-600/10',
    badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  },
  55: {
    code: 55,
    label: 'Dense Drizzle',
    description: 'Heavy drizzle with reduced visibility',
    iconName: 'CloudDrizzle',
    bgGradient: 'from-blue-500/20 to-cyan-700/10',
    badgeColor: 'bg-blue-200 text-blue-900 dark:bg-blue-900/60 dark:text-blue-200',
  },
  56: {
    code: 56,
    label: 'Freezing Drizzle',
    description: 'Light freezing drizzle',
    iconName: 'CloudSnow',
    bgGradient: 'from-cyan-400/20 to-blue-600/10',
    badgeColor: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300',
  },
  57: {
    code: 57,
    label: 'Dense Freezing Drizzle',
    description: 'Heavy freezing drizzle',
    iconName: 'CloudSnow',
    bgGradient: 'from-cyan-500/20 to-indigo-700/10',
    badgeColor: 'bg-cyan-200 text-cyan-900 dark:bg-cyan-900/60 dark:text-cyan-200',
  },
  61: {
    code: 61,
    label: 'Slight Rain',
    description: 'Light rain showers',
    iconName: 'CloudRain',
    bgGradient: 'from-blue-400/20 to-sky-600/10',
    badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  },
  63: {
    code: 63,
    label: 'Moderate Rain',
    description: 'Steady rain precipitation',
    iconName: 'CloudRain',
    bgGradient: 'from-blue-500/20 to-indigo-600/10',
    badgeColor: 'bg-blue-200 text-blue-900 dark:bg-blue-900/60 dark:text-blue-200',
  },
  65: {
    code: 65,
    label: 'Heavy Rain',
    description: 'Torrential rain showers',
    iconName: 'CloudRainWind',
    bgGradient: 'from-indigo-500/20 to-blue-700/10',
    badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300',
  },
  66: {
    code: 66,
    label: 'Light Freezing Rain',
    description: 'Freezing rain precipitation',
    iconName: 'CloudSnow',
    bgGradient: 'from-cyan-400/20 to-blue-700/10',
    badgeColor: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300',
  },
  67: {
    code: 67,
    label: 'Heavy Freezing Rain',
    description: 'Heavy freezing rain precipitation',
    iconName: 'CloudSnow',
    bgGradient: 'from-cyan-500/20 to-indigo-800/10',
    badgeColor: 'bg-cyan-200 text-cyan-900 dark:bg-cyan-900/60 dark:text-cyan-200',
  },
  71: {
    code: 71,
    label: 'Slight Snow',
    description: 'Light snowfall',
    iconName: 'CloudSnow',
    bgGradient: 'from-slate-200/30 to-sky-400/10',
    badgeColor: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  },
  73: {
    code: 73,
    label: 'Moderate Snow',
    description: 'Steady snow accumulation',
    iconName: 'CloudSnow',
    bgGradient: 'from-sky-200/30 to-blue-500/10',
    badgeColor: 'bg-sky-200 text-sky-900 dark:bg-sky-900/60 dark:text-sky-200',
  },
  75: {
    code: 75,
    label: 'Heavy Snow',
    description: 'Intense snow storm',
    iconName: 'Snowflake',
    bgGradient: 'from-blue-200/30 to-indigo-500/10',
    badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300',
  },
  77: {
    code: 77,
    label: 'Snow Grains',
    description: 'Fine icy snow grains',
    iconName: 'Snowflake',
    bgGradient: 'from-cyan-200/30 to-slate-400/10',
    badgeColor: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300',
  },
  80: {
    code: 80,
    label: 'Slight Rain Showers',
    description: 'Passing light showers',
    iconName: 'CloudRain',
    bgGradient: 'from-sky-400/20 to-blue-500/10',
    badgeColor: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  },
  81: {
    code: 81,
    label: 'Moderate Rain Showers',
    description: 'Frequent rain showers',
    iconName: 'CloudRain',
    bgGradient: 'from-blue-400/20 to-indigo-500/10',
    badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  },
  82: {
    code: 82,
    label: 'Violent Rain Showers',
    description: 'Downpours and heavy showers',
    iconName: 'CloudRainWind',
    bgGradient: 'from-indigo-500/20 to-blue-800/10',
    badgeColor: 'bg-indigo-200 text-indigo-900 dark:bg-indigo-900/60 dark:text-indigo-200',
  },
  85: {
    code: 85,
    label: 'Slight Snow Showers',
    description: 'Light passing snow showers',
    iconName: 'CloudSnow',
    bgGradient: 'from-sky-200/30 to-slate-400/10',
    badgeColor: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  },
  86: {
    code: 86,
    label: 'Heavy Snow Showers',
    description: 'Heavy passing snow showers',
    iconName: 'Snowflake',
    bgGradient: 'from-blue-200/30 to-indigo-600/10',
    badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300',
  },
  95: {
    code: 95,
    label: 'Thunderstorm',
    description: 'Thunderstorm with lightning',
    iconName: 'CloudLightning',
    bgGradient: 'from-purple-500/20 to-amber-500/10',
    badgeColor: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
  },
  96: {
    code: 96,
    label: 'Thunderstorm & Slight Hail',
    description: 'Thunderstorm with small hail',
    iconName: 'CloudLightning',
    bgGradient: 'from-purple-600/20 to-indigo-600/10',
    badgeColor: 'bg-purple-200 text-purple-900 dark:bg-purple-900/60 dark:text-purple-200',
  },
  99: {
    code: 99,
    label: 'Thunderstorm & Heavy Hail',
    description: 'Severe thunderstorm with heavy hail',
    iconName: 'CloudLightning',
    bgGradient: 'from-purple-700/20 to-rose-600/10',
    badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300',
  },
};

export function getWeatherCondition(code: number): WeatherCondition {
  return (
    WMO_WEATHER_CODES[code] || {
      code,
      label: 'Unknown Weather',
      description: 'Weather condition information unavailable',
      iconName: 'Cloud',
      bgGradient: 'from-gray-400/20 to-gray-600/10',
      badgeColor: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
    }
  );
}

export function convertTemp(celsius: number, unit: 'C' | 'F'): number {
  if (unit === 'F') {
    return Math.round((celsius * 9) / 5 + 32);
  }
  return Math.round(celsius);
}

export function formatDayName(dateString: string, index: number): { dayName: string; formattedDate: string } {
  const date = new Date(dateString + 'T00:00:00');
  if (index === 0) {
    return {
      dayName: 'Today',
      formattedDate: date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    };
  }
  if (index === 1) {
    return {
      dayName: 'Tomorrow',
      formattedDate: date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    };
  }
  return {
    dayName: date.toLocaleDateString(undefined, { weekday: 'short' }),
    formattedDate: date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
  };
}

export function formatDateTime(isoString?: string): string {
  if (!isoString) {
    return new Date().toLocaleString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  // Try parsing Open-Meteo local time
  const date = new Date(isoString);
  if (isNaN(date.getTime())) {
    return new Date().toLocaleString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  return date.toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Generate smart planning recommendations based on current and 7-day weather.
 */
export function generateRecommendations(data: ForecastResponse): Recommendation[] {
  const recs: Recommendation[] = [];
  const current = data.current;
  const daily = data.daily;

  // Rain checks
  const rainCodes = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99];
  const isCurrentlyRaining = rainCodes.includes(current.weather_code);
  const isRainInForecast = daily.weather_code.some((code) => rainCodes.includes(code));

  if (isCurrentlyRaining) {
    recs.push({
      id: 'rain-now',
      type: 'umbrella',
      title: 'Carry an umbrella',
      description: 'Active precipitation in your area. Keep rain gear handy when stepping out.',
      icon: 'Umbrella',
      severity: 'warning',
    });
  } else if (isRainInForecast) {
    recs.push({
      id: 'rain-forecast',
      type: 'umbrella',
      title: 'Rain predicted ahead',
      description: 'Rainfall expected in the coming days. Remember to bring an umbrella.',
      icon: 'Umbrella',
      severity: 'info',
    });
  }

  // Temperature checks
  if (current.temperature_2m >= 35) {
    recs.push({
      id: 'heat-extreme',
      type: 'hydration',
      title: 'Stay hydrated',
      description: `Extreme heat detected (${Math.round(current.temperature_2m)}°C). Drink plenty of water and avoid prolonged sun exposure.`,
      icon: 'Droplets',
      severity: 'warning',
    });
  } else if (current.temperature_2m >= 30) {
    recs.push({
      id: 'heat-moderate',
      type: 'hydration',
      title: 'Warm weather advisory',
      description: 'Temperatures are elevated. Keep water nearby and apply sunscreen.',
      icon: 'Sun',
      severity: 'info',
    });
  } else if (current.temperature_2m <= 5) {
    recs.push({
      id: 'cold-weather',
      type: 'cold',
      title: 'Bundle up warm',
      description: `Chilly condition (${Math.round(current.temperature_2m)}°C). Wear thermal layers and a coat outdoors.`,
      icon: 'Shirt',
      severity: 'info',
    });
  }

  // Wind speed check (Open-Meteo gives wind in km/h)
  if (current.wind_speed_10m >= 25) {
    recs.push({
      id: 'windy-high',
      type: 'wind',
      title: 'Avoid outdoor sports',
      description: `Breezy conditions with wind speeds reaching ${Math.round(current.wind_speed_10m)} km/h. Secure loose outdoor items.`,
      icon: 'Wind',
      severity: 'warning',
    });
  }

  // Pleasant weather check
  const isPleasantTemp = current.temperature_2m >= 18 && current.temperature_2m <= 28;
  const isClearOrPartlyCloudy = [0, 1, 2].includes(current.weather_code);
  const isLightWind = current.wind_speed_10m < 20;

  if (isPleasantTemp && isClearOrPartlyCloudy && isLightWind) {
    recs.push({
      id: 'pleasant-day',
      type: 'pleasant',
      title: 'Good day for outdoor activities',
      description: 'Ideal mild temperature, clear skies, and calm winds. Perfect for a walk, run, or outdoor social gathering.',
      icon: 'Compass',
      severity: 'success',
    });
  }

  // High humidity check
  if (current.relative_humidity_2m >= 80 && current.temperature_2m >= 25) {
    recs.push({
      id: 'high-humidity',
      type: 'hydration',
      title: 'High humidity',
      description: `Relative humidity is ${current.relative_humidity_2m}%. Expect a muggy feel outdoors.`,
      icon: 'Droplets',
      severity: 'info',
    });
  }

  // Fallback if no specific condition met
  if (recs.length === 0) {
    recs.push({
      id: 'general-good',
      type: 'pleasant',
      title: 'Good day for outdoor activities',
      description: 'Fair weather conditions anticipated. Enjoy your day!',
      icon: 'Sparkles',
      severity: 'success',
    });
  }

  return recs;
}

export const POPULAR_CITIES = [
  { name: 'London', country: 'United Kingdom', latitude: 51.5074, longitude: -0.1278 },
  { name: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.006 },
  { name: 'Tokyo', country: 'Japan', latitude: 35.6762, longitude: 139.6503 },
  { name: 'Paris', country: 'France', latitude: 48.8566, longitude: 2.3522 },
  { name: 'Sydney', country: 'Australia', latitude: -33.8688, longitude: 151.2093 },
  { name: 'Dubai', country: 'United Arab Emirates', latitude: 25.2048, longitude: 55.2708 },
  { name: 'Singapore', country: 'Singapore', latitude: 1.3521, longitude: 103.8198 },
];
