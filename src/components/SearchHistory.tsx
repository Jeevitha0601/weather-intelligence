import React from 'react';
import { History, Trash2, MapPin, Clock } from 'lucide-react';
import { SearchHistoryItem } from '../types/weather';

interface SearchHistoryProps {
  history: SearchHistoryItem[];
  onSelectHistoryItem: (item: SearchHistoryItem) => void;
  onClearHistory: () => void;
}

export const SearchHistory: React.FC<SearchHistoryProps> = ({
  history,
  onSelectHistoryItem,
  onClearHistory,
}) => {
  if (history.length === 0) return null;

  return (
    <div className="my-6 bg-white dark:bg-slate-800/80 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
          <History className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <h4 className="text-xs font-bold uppercase tracking-wider">Recent Searches</h4>
        </div>

        <button
          onClick={onClearHistory}
          className="inline-flex items-center space-x-1 text-xs text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 font-medium transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear history</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelectHistoryItem(item)}
            className="group inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-700/60 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl text-xs font-medium border border-slate-200 dark:border-slate-600/60 transition-all"
          >
            <MapPin className="w-3 h-3 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
            <span>{item.city}</span>
            {item.country && (
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal">
                ({item.country})
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
