import React from 'react';
import { Recommendation } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';
import { Sparkles } from 'lucide-react';

interface RecommendationsCardProps {
  recommendations: Recommendation[];
}

export const RecommendationsCard: React.FC<RecommendationsCardProps> = ({ recommendations }) => {
  return (
    <div className="my-8 bg-white dark:bg-slate-800 rounded-[32px] p-6 sm:p-8 border border-slate-100 dark:border-slate-700 shadow-sm">
      <div className="flex items-center space-x-2.5 mb-4">
        <div className="p-2 bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
            Planning Recommendations
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Tailored guidance based on live condition metrics
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map((rec) => {
          let bgClass = 'bg-blue-50/60 dark:bg-slate-700/40 border-blue-100 dark:border-slate-700';
          let iconBgClass = 'bg-blue-600 text-white';
          let titleClass = 'text-slate-900 dark:text-white';

          if (rec.severity === 'warning') {
            bgClass = 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/50';
            iconBgClass = 'bg-amber-500 text-white';
            titleClass = 'text-amber-950 dark:text-amber-200';
          } else if (rec.severity === 'success') {
            bgClass = 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/50';
            iconBgClass = 'bg-emerald-600 text-white';
            titleClass = 'text-emerald-950 dark:text-emerald-200';
          }

          return (
            <div
              key={rec.id}
              className={`flex items-start space-x-4 p-4 rounded-2xl border ${bgClass} transition-all`}
            >
              <div className={`p-2.5 rounded-xl ${iconBgClass} shrink-0 shadow-sm`}>
                <WeatherIcon name={rec.icon} className="w-5 h-5" />
              </div>
              <div>
                <h4 className={`text-sm font-bold ${titleClass}`}>
                  {rec.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed font-medium">
                  {rec.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
