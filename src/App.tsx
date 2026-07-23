import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { SearchBox } from './components/SearchBox';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { ForecastSection } from './components/ForecastSection';
import { TemperatureChart } from './components/TemperatureChart';
import { RecommendationsCard } from './components/RecommendationsCard';
import { SearchHistory } from './components/SearchHistory';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import {
  ForecastResponse,
  Recommendation,
  SearchHistoryItem,
  TemperatureUnit,
} from './types/weather';
import { fetchWeatherForecast, searchCity, WeatherApiError } from './services/weatherApi';
import { generateRecommendations, POPULAR_CITIES } from './utils/weatherUtils';
import { CloudSun, Info } from 'lucide-react';

export default function App() {
  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('weather_dark_mode');
    return saved ? JSON.parse(saved) : false;
  });

  // Temperature Unit State ('C' | 'F')
  const [unit, setUnit] = useState<TemperatureUnit>(() => {
    const saved = localStorage.getItem('weather_unit');
    return (saved as TemperatureUnit) || 'C';
  });

  // Search History State
  const [history, setHistory] = useState<SearchHistoryItem[]>(() => {
    const saved = localStorage.getItem('weather_search_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Current Selected Location State
  const [activeLocation, setActiveLocation] = useState<{
    name: string;
    country: string;
    admin1?: string;
    latitude: number;
    longitude: number;
  }>({
    name: 'London',
    country: 'United Kingdom',
    latitude: 51.5074,
    longitude: -0.1278,
  });

  // Weather Data States
  const [weatherData, setWeatherData] = useState<ForecastResponse | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<{
    message: string;
    code?: 'CITY_NOT_FOUND' | 'API_FAILED' | 'NETWORK_ERROR';
  } | null>(null);

  // Sync Dark Mode class to <html> tag
  useEffect(() => {
    localStorage.setItem('weather_dark_mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Sync Unit to localStorage
  useEffect(() => {
    localStorage.setItem('weather_unit', unit);
  }, [unit]);

  // Sync History to localStorage
  useEffect(() => {
    localStorage.setItem('weather_search_history', JSON.stringify(history));
  }, [history]);

  // Add Item to Search History
  const addToHistory = useCallback(
    (loc: { name: string; country: string; admin1?: string; latitude: number; longitude: number }) => {
      setHistory((prev) => {
        const filtered = prev.filter(
          (item) => item.city.toLowerCase() !== loc.name.toLowerCase()
        );
        const newItem: SearchHistoryItem = {
          id: `${loc.name}-${Date.now()}`,
          city: loc.name,
          country: loc.country,
          admin1: loc.admin1,
          latitude: loc.latitude,
          longitude: loc.longitude,
          timestamp: Date.now(),
        };
        return [newItem, ...filtered].slice(0, 8); // Keep top 8 recent searches
      });
    },
    []
  );

  // Core Weather Fetcher Function
  const loadWeatherData = useCallback(
    async (
      loc: { name: string; country: string; admin1?: string; latitude: number; longitude: number },
      isRefreshAction = false
    ) => {
      if (isRefreshAction) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      try {
        let targetLat = loc.latitude;
        let targetLng = loc.longitude;
        let targetName = loc.name;
        let targetCountry = loc.country;
        let targetAdmin = loc.admin1;

        // If coordinates are missing (e.g. direct text search without clicking suggestion)
        if (targetLat === 0 && targetLng === 0) {
          const results = await searchCity(targetName);
          if (results.length === 0) {
            throw new WeatherApiError('City not found.', 'CITY_NOT_FOUND');
          }
          const bestMatch = results[0];
          targetLat = bestMatch.latitude;
          targetLng = bestMatch.longitude;
          targetName = bestMatch.name;
          targetCountry = bestMatch.country;
          targetAdmin = bestMatch.admin1;
        }

        const data = await fetchWeatherForecast(targetLat, targetLng);
        const recs = generateRecommendations(data);

        setActiveLocation({
          name: targetName,
          country: targetCountry,
          admin1: targetAdmin,
          latitude: targetLat,
          longitude: targetLng,
        });

        setWeatherData(data);
        setRecommendations(recs);

        // Add to history
        addToHistory({
          name: targetName,
          country: targetCountry,
          admin1: targetAdmin,
          latitude: targetLat,
          longitude: targetLng,
        });
      } catch (err: unknown) {
        setWeatherData(null);
        setRecommendations([]);
        if (err instanceof WeatherApiError) {
          setError({ message: err.message, code: err.code });
        } else {
          setError({ message: 'Unable to fetch weather information.', code: 'API_FAILED' });
        }
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [addToHistory]
  );

  // Initial Load & Geolocation Detection
  useEffect(() => {
    // Attempt navigator.geolocation, fallback to default London
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          await loadWeatherData({
            name: 'Current Location',
            country: '',
            latitude: lat,
            longitude: lng,
          });
        },
        () => {
          // Geolocation denied/unavailable -> fallback to London
          loadWeatherData(POPULAR_CITIES[0]);
        },
        { timeout: 5000 }
      );
    } else {
      loadWeatherData(POPULAR_CITIES[0]);
    }
  }, [loadWeatherData]);

  const handleSelectCity = (city: {
    name: string;
    country: string;
    admin1?: string;
    latitude: number;
    longitude: number;
  }) => {
    loadWeatherData(city);
  };

  const handleSelectHistoryItem = (item: SearchHistoryItem) => {
    loadWeatherData({
      name: item.city,
      country: item.country,
      admin1: item.admin1,
      latitude: item.latitude,
      longitude: item.longitude,
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleRefresh = () => {
    if (activeLocation) {
      loadWeatherData(activeLocation, true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-200 selection:bg-blue-500 selection:text-white">
      {/* Header */}
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        unit={unit}
        onToggleUnit={() => setUnit(unit === 'C' ? 'F' : 'C')}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
        selectedCityName={activeLocation?.name}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Hero & Search Header Section */}
        <section className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-semibold">
            <CloudSun className="w-3.5 h-3.5" />
            <span>Open-Meteo Weather Intelligence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Global Weather & 7-Day Forecast
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Search any city in the world to explore current weather metrics, 7-day temperature trends, and personalized activity planning recommendations.
          </p>

          {/* Search Input Box */}
          <SearchBox onSelectCity={handleSelectCity} isLoading={isLoading} />

          {/* Search History Chips */}
          <SearchHistory
            history={history}
            onSelectHistoryItem={handleSelectHistoryItem}
            onClearHistory={handleClearHistory}
          />
        </section>

        {/* Loading Spinner */}
        {isLoading && <LoadingSpinner />}

        {/* Error Display */}
        {!isLoading && error && (
          <ErrorMessage
            message={error.message}
            code={error.code}
            onRetry={() => loadWeatherData(activeLocation)}
          />
        )}

        {/* Main Weather Intelligence Content */}
        {!isLoading && !error && weatherData && (
          <div className="space-y-8 animate-fade-in">
            {/* 1. Current Weather Card */}
            <CurrentWeatherCard
              cityName={activeLocation.name}
              countryName={
                [activeLocation.admin1, activeLocation.country]
                  .filter(Boolean)
                  .join(', ') || undefined
              }
              data={weatherData}
              unit={unit}
            />

            {/* 2. Planning Recommendations */}
            {recommendations.length > 0 && (
              <RecommendationsCard recommendations={recommendations} />
            )}

            {/* 3. 7-Day Forecast Cards */}
            <ForecastSection daily={weatherData.daily} unit={unit} />

            {/* 4. Temperature Chart */}
            <TemperatureChart
              daily={weatherData.daily}
              unit={unit}
              darkMode={darkMode}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-blue-500" />
            Powered by Open-Meteo Public Geocoding & Forecast APIs
          </p>
          <p>© {new Date().getFullYear()} Weather Intelligence Application</p>
        </div>
      </footer>
    </div>
  );
}
