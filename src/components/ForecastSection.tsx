import React from 'react';
import { DailyForecast, TemperatureUnit } from '../types/weather';
import { convertTemp, formatDayName, getWeatherCondition } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface ForecastSectionProps {
  daily: DailyForecast;
  unit: TemperatureUnit;
}

export const ForecastSection: React.FC<ForecastSectionProps> = ({ daily, unit }) => {
  return (
    <div className="my-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
            7-Day Forecast
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Daily maximum and minimum expected temperatures
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {daily.time.map((dateStr, idx) => {
          const { dayName, formattedDate } = formatDayName(dateStr, idx);
          const maxTemp = convertTemp(daily.temperature_2m_max[idx], unit);
          const minTemp = convertTemp(daily.temperature_2m_min[idx], unit);
          const weatherCode = daily.weather_code[idx];
          const condition = getWeatherCondition(weatherCode);

          const isToday = idx === 0;

          return (
            <div
              key={dateStr}
              className={`p-4 rounded-2xl flex flex-col items-center justify-between gap-3 transition-all ${
                isToday
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-sm border border-slate-100 dark:border-slate-700/80 hover:border-blue-200 dark:hover:border-slate-600'
              }`}
            >
              <div className="text-center">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider block ${
                    isToday ? 'text-blue-100' : 'text-slate-400 dark:text-slate-400'
                  }`}
                >
                  {dayName}
                </span>
                <span
                  className={`text-[11px] block font-medium ${
                    isToday ? 'text-blue-200' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {formattedDate}
                </span>
              </div>

              <div className="my-1">
                <WeatherIcon
                  name={condition.iconName}
                  className={`w-8 h-8 ${
                    isToday ? 'text-white' : 'text-blue-500 dark:text-blue-400'
                  }`}
                />
              </div>

              <p
                className={`text-xs font-semibold text-center line-clamp-1 ${
                  isToday ? 'text-blue-100' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {condition.label}
              </p>

              <div className="text-center pt-2 border-t w-full border-slate-100/20 dark:border-slate-700/50">
                <p className={`text-base font-bold ${isToday ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                  {maxTemp}°
                </p>
                <p className={`text-xs font-medium ${isToday ? 'text-blue-200' : 'text-slate-400'}`}>
                  {minTemp}°
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
