import React from 'react';
import { AlertCircle, WifiOff, SearchX, RefreshCw } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  code?: 'CITY_NOT_FOUND' | 'API_FAILED' | 'NETWORK_ERROR';
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, code, onRetry }) => {
  let icon = <AlertCircle className="w-8 h-8 text-rose-500" />;
  let title = 'Error Occurred';

  if (code === 'CITY_NOT_FOUND' || message.includes('City not found')) {
    icon = <SearchX className="w-8 h-8 text-amber-500" />;
    title = 'City Not Found';
  } else if (code === 'NETWORK_ERROR' || message.includes('Network error')) {
    icon = <WifiOff className="w-8 h-8 text-rose-500" />;
    title = 'Network Connection Error';
  } else if (code === 'API_FAILED' || message.includes('Unable to fetch')) {
    icon = <AlertCircle className="w-8 h-8 text-rose-500" />;
    title = 'Service Unavailable';
  }

  return (
    <div className="my-8 max-w-md mx-auto bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl text-center space-y-4">
      <div className="inline-flex p-3 rounded-2xl bg-slate-100 dark:bg-slate-700/50">
        {icon}
      </div>

      <div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {title}
        </h3>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-1">
          {message}
        </p>
      </div>

      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl transition-colors shadow-md shadow-blue-500/20"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};
