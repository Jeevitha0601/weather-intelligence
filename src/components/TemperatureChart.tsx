import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from 'recharts';
import { DailyForecast, TemperatureUnit } from '../types/weather';
import { convertTemp, formatDayName } from '../utils/weatherUtils';

interface TemperatureChartProps {
  daily: DailyForecast;
  unit: TemperatureUnit;
  darkMode?: boolean;
}

export const TemperatureChart: React.FC<TemperatureChartProps> = ({ daily, unit, darkMode }) => {
  const chartData = daily.time.map((dateStr, idx) => {
    const { dayName } = formatDayName(dateStr, idx);
    const maxTemp = convertTemp(daily.temperature_2m_max[idx], unit);
    const minTemp = convertTemp(daily.temperature_2m_min[idx], unit);

    return {
      day: dayName,
      date: dateStr,
      MaxTemp: maxTemp,
      MinTemp: minTemp,
    };
  });

  const textColor = darkMode ? '#94a3b8' : '#64748b';
  const gridColor = darkMode ? '#334155' : '#e2e8f0';

  return (
    <div className="my-8 bg-white dark:bg-slate-800 rounded-[32px] p-6 sm:p-8 border border-slate-100 dark:border-slate-700 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
            Temperature Trends
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            7-day thermal progression (°{unit})
          </p>
        </div>
      </div>

      <div className="h-64 sm:h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis
              dataKey="day"
              tick={{ fill: textColor, fontSize: 12, fontWeight: 500 }}
              axisLine={{ stroke: gridColor }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: textColor, fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              unit={`°`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: darkMode ? '#1e293b' : '#ffffff',
                borderColor: darkMode ? '#334155' : '#e2e8f0',
                borderRadius: '16px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                color: darkMode ? '#f8fafc' : '#0f172a',
                fontSize: '13px',
              }}
              formatter={(value: number) => [`${value}°${unit}`, '']}
            />
            <Legend
              wrapperStyle={{ paddingTop: '10px', fontSize: '12px', fontWeight: 600 }}
              iconType="circle"
            />
            <Line
              type="monotone"
              dataKey="MaxTemp"
              name="Max Temp"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: '#ffffff' }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="MinTemp"
              name="Min Temp"
              stroke="#93c5fd"
              strokeWidth={3}
              dot={{ r: 4, fill: '#93c5fd', strokeWidth: 2, stroke: '#ffffff' }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
