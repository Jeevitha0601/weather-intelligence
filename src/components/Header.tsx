import React from 'react';
import { Sun, Moon, RotateCw, CloudSun } from 'lucide-react';
import { TemperatureUnit } from '../types/weather';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  unit: TemperatureUnit;
  onToggleUnit: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  selectedCityName?: string;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  onToggleDarkMode,
  unit,
  onToggleUnit,
  onRefresh,
  isRefreshing,
  selectedCityName,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-sm shadow-blue-500/20 shrink-0">
            <CloudSun className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              WeatherIntel
            </h1>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hidden sm:block">
              Clean Weather Intelligence & Forecasts
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Temperature Unit Toggle */}
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-full flex items-center border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => unit !== 'C' && onToggleUnit()}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${
                unit === 'C'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Celsius"
            >
              °C
            </button>
            <button
              onClick={() => unit !== 'F' && onToggleUnit()}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${
                unit === 'F'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Fahrenheit"
            >
              °F
            </button>
          </div>

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={isRefreshing || !selectedCityName}
            className="p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all disabled:opacity-40 disabled:cursor-not-allowed border border-slate-200 dark:border-slate-800"
            title="Refresh current weather data"
          >
            <RotateCw
              className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`}
            />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all border border-slate-200 dark:border-slate-800"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
