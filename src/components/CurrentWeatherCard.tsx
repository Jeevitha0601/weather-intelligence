import React from 'react';
import { MapPin, Wind, Droplets, Calendar, Clock, ArrowUp, ArrowDown, Sun, Cloud } from 'lucide-react';
import { ForecastResponse, TemperatureUnit } from '../types/weather';
import { convertTemp, formatDateTime, getWeatherCondition } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherCardProps {
  cityName: string;
  countryName?: string;
  data: ForecastResponse;
  unit: TemperatureUnit;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  cityName,
  countryName,
  data,
  unit,
}) => {
  const current = data.current;
  const condition = getWeatherCondition(current.weather_code);
  const currentTemp = convertTemp(current.temperature_2m, unit);
  const maxToday = convertTemp(data.daily.temperature_2m_max[0], unit);
  const minToday = convertTemp(data.daily.temperature_2m_min[0], unit);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-[32px] p-6 sm:p-8 shadow-sm border border-slate-100 dark:border-slate-700 relative overflow-hidden transition-all">
      {/* Background Weather Watermark */}
      <div className="absolute top-0 right-0 p-8 pointer-events-none opacity-10 dark:opacity-20 text-blue-500">
        <WeatherIcon name={condition.iconName} className="w-32 h-32" />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Left Section: Location, Time & Big Temp */}
        <div className="space-y-4 max-w-lg">
          <div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                {cityName}
              </h2>
            </div>
            {countryName && (
              <p className="text-slate-500 dark:text-slate-400 font-medium text-sm ml-7">
                {countryName}
              </p>
            )}
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 ml-7 flex items-center gap-2">
              <span>{formatDateTime(current.time)}</span>
              <span>•</span>
              <span>{data.timezone_abbreviation || data.timezone}</span>
            </p>
          </div>

          {/* Temperature Figures */}
          <div className="flex items-baseline space-x-1 pt-2">
            <span className="text-7xl sm:text-8xl font-light tracking-tighter text-blue-600 dark:text-blue-400">
              {currentTemp}
            </span>
            <span className="text-3xl sm:text-4xl font-light text-blue-400">°{unit}</span>

            <div className="flex flex-col justify-center ml-6 text-xs font-semibold space-y-0.5 border-l border-slate-200 dark:border-slate-700 pl-4">
              <span className="flex items-center text-slate-700 dark:text-slate-300">
                <ArrowUp className="w-3.5 h-3.5 text-rose-500 mr-1" />
                <span className="text-slate-400 mr-1">Max:</span> {maxToday}°{unit}
              </span>
              <span className="flex items-center text-slate-700 dark:text-slate-300">
                <ArrowDown className="w-3.5 h-3.5 text-sky-500 mr-1" />
                <span className="text-slate-400 mr-1">Min:</span> {minToday}°{unit}
              </span>
            </div>
          </div>

          {/* Condition Badge */}
          <div className="flex items-center space-x-3 pt-1">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400">
              <WeatherIcon name={condition.iconName} className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                {condition.label}
              </span>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                {condition.description}
              </p>
            </div>
          </div>
        </div>

        {/* Right Section: Key Weather Metrics Grid */}
        <div className="flex flex-col gap-4 w-full md:w-auto">
          <div className="grid grid-cols-2 gap-4 min-w-[240px]">
            {/* Humidity Card */}
            <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center justify-between mb-1">
                <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-400 tracking-wider">
                  Humidity
                </p>
                <Droplets className="w-4 h-4 text-sky-500" />
              </div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">
                {current.relative_humidity_2m}%
              </p>
            </div>

            {/* Wind Speed Card */}
            <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center justify-between mb-1">
                <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-400 tracking-wider">
                  Wind Speed
                </p>
                <Wind className="w-4 h-4 text-blue-500" />
              </div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">
                {Math.round(current.wind_speed_10m)} <span className="text-xs font-medium text-slate-400">km/h</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
