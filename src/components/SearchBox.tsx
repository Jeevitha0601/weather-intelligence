import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X, Loader2 } from 'lucide-react';
import { CityResult } from '../types/weather';
import { POPULAR_CITIES } from '../utils/weatherUtils';
import { searchCity } from '../services/weatherApi';

interface SearchBoxProps {
  onSelectCity: (city: { name: string; country: string; admin1?: string; latitude: number; longitude: number }) => void;
  isLoading: boolean;
}

export const SearchBox: React.FC<SearchBoxProps> = ({ onSelectCity, isLoading }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<CityResult[]>([]);
  const [isSearchingSuggestions, setIsSearchingSuggestions] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Debounced autocomplete search
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearchingSuggestions(true);
      try {
        const results = await searchCity(query);
        setSuggestions(results);
        setIsOpen(true);
      } catch {
        setSuggestions([]);
      } finally {
        setIsSearchingSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (suggestions.length > 0) {
      handleSelectResult(suggestions[0]);
    } else {
      // Trigger search for raw query
      onSelectCity({
        name: query.trim(),
        country: '',
        latitude: 0,
        longitude: 0,
      });
      setIsOpen(false);
    }
  };

  const handleSelectResult = (result: CityResult) => {
    onSelectCity({
      name: result.name,
      country: result.country,
      admin1: result.admin1,
      latitude: result.latitude,
      longitude: result.longitude,
    });
    setQuery(`${result.name}${result.country ? `, ${result.country}` : ''}`);
    setIsOpen(false);
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto my-6 z-20" ref={dropdownRef}>
      <form onSubmit={handleFormSubmit} className="relative flex items-center">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
            <Search className="w-5 h-5" />
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.trim().length >= 2 && setIsOpen(true)}
            placeholder="Search city (e.g. London, Tokyo, Paris)..."
            className="w-full pl-11 pr-24 py-3 bg-slate-100 dark:bg-slate-800/90 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 rounded-full border border-slate-200 dark:border-slate-700/80 focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-800 focus:outline-none transition-all text-sm font-medium"
          />

          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute inset-y-0 right-20 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="absolute right-2 top-2 bottom-2 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium rounded-xl transition-colors shadow-md shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 text-sm"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <span>Search</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Autocomplete Dropdown */}
      {isOpen && (
        <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden z-30 divide-y divide-slate-100 dark:divide-slate-700/50">
          {isSearchingSuggestions ? (
            <div className="p-4 text-center text-slate-500 dark:text-slate-400 flex items-center justify-center gap-2 text-sm">
              <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
              Searching global cities...
            </div>
          ) : suggestions.length > 0 ? (
            suggestions.map((item) => (
              <button
                key={`${item.id}-${item.latitude}-${item.longitude}`}
                onClick={() => handleSelectResult(item)}
                className="w-full px-4 py-3 text-left hover:bg-blue-50 dark:hover:bg-slate-700/60 flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {item.name}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 ml-2">
                      {[item.admin1, item.country].filter(Boolean).join(', ')}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-slate-400 font-mono">
                  {item.latitude.toFixed(2)}°, {item.longitude.toFixed(2)}°
                </span>
              </button>
            ))
          ) : (
            <div className="p-4 text-center text-xs text-slate-500 dark:text-slate-400">
              Press enter or click Search to lookup "{query}"
            </div>
          )}
        </div>
      )}

      {/* Popular City Quick Search Pills */}
      <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-xs font-medium text-slate-400 dark:text-slate-500 shrink-0">
          Popular:
        </span>
        {POPULAR_CITIES.slice(0, 5).map((city) => (
          <button
            key={city.name}
            onClick={() => {
              setQuery(city.name);
              onSelectCity({
                name: city.name,
                country: city.country,
                latitude: city.latitude,
                longitude: city.longitude,
              });
            }}
            className="px-2.5 py-1 text-xs bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors shrink-0"
          >
            {city.name}
          </button>
        ))}
      </div>
    </div>
  );
};
