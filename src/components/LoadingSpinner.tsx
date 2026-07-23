import React from 'react';
import { CloudSun } from 'lucide-react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="my-8 max-w-4xl mx-auto space-y-6">
      {/* Central Spinner */}
      <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-lg">
        <div className="relative p-4 rounded-2xl bg-blue-50 dark:bg-slate-700/50 mb-3">
          <CloudSun className="w-10 h-10 text-blue-600 dark:text-blue-400 animate-bounce" />
          <div className="absolute inset-0 rounded-2xl border-2 border-blue-500 border-t-transparent animate-spin" />
        </div>
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          Fetching weather intelligence data...
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
          Connecting to Open-Meteo public APIs
        </p>
      </div>

      {/* Skeleton Preview */}
      <div className="animate-pulse space-y-4">
        <div className="h-56 bg-slate-200 dark:bg-slate-700/60 rounded-3xl" />
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="h-32 bg-slate-200 dark:bg-slate-700/60 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
};
