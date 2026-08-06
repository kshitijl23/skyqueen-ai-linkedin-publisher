import React from 'react';
import { AlertTriangle, CheckCircle2, RefreshCw, X, Info } from 'lucide-react';
import { StatusState } from '../types';

interface StatusBannerProps {
  status: StatusState;
  onClearStatus: () => void;
}

export const StatusBanner: React.FC<StatusBannerProps> = ({ status, onClearStatus }) => {
  if (status.type === 'idle' || !status.message) return null;

  const isGenerating = status.type === 'generating';
  const isPublishing = status.type === 'publishing';
  const isSuccess = status.type === 'success';
  const isError = status.type === 'error';

  return (
    <div
      id="status-banner"
      className={`w-full rounded-2xl p-4 sm:p-5 transition-all duration-300 shadow-lg border backdrop-blur-md mb-6 animate-fadeIn relative ${
        isError
          ? 'bg-rose-50/90 dark:bg-rose-950/80 border-rose-200/80 dark:border-rose-800/80 text-rose-900 dark:text-rose-100'
          : isSuccess
          ? 'bg-emerald-50/90 dark:bg-emerald-950/80 border-emerald-200/80 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-100'
          : 'bg-blue-50/90 dark:bg-blue-950/80 border-blue-200/80 dark:border-blue-800/80 text-blue-900 dark:text-blue-100'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Status Icon */}
        <div className="shrink-0 pt-0.5">
          {(isGenerating || isPublishing) && (
            <RefreshCw className="w-5 h-5 text-blue-600 dark:text-blue-400 animate-spin" />
          )}
          {isSuccess && (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          )}
          {isError && (
            <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          )}
        </div>

        {/* Message Content */}
        <div className="flex-1 pr-6">
          <h4 className="text-sm font-bold tracking-wide">
            {status.message}
          </h4>

          {status.details && (
            <div className="mt-1.5 text-xs opacity-90 font-mono bg-black/5 dark:bg-white/5 p-2 rounded-lg border border-black/10 dark:border-white/10 break-all leading-relaxed">
              {status.details}
            </div>
          )}

          {isError && (
            <div className="mt-2 text-[11px] font-sans opacity-80 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>
                Tip: Check that your webhook URL accepts POST requests with <code>Content-Type: application/json</code> and supports CORS headers.
              </span>
            </div>
          )}
        </div>

        {/* Dismiss Button */}
        {!isGenerating && !isPublishing && (
          <button
            id="dismiss-status-btn"
            onClick={onClearStatus}
            className="absolute top-4 right-4 p-1 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Dismiss message"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
