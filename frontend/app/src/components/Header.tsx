import React from 'react';
import { Moon, Sun, Settings, Sparkles, History, Linkedin } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (value: boolean | ((prev: boolean) => boolean)) => void;
  onOpenWebhookSettings: () => void;
  onOpenHistory: () => void;
  historyCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  setDarkMode,
  onOpenWebhookSettings,
  onOpenHistory,
  historyCount,
}) => {
  return (
    <header id="skyqueen-header" className="sticky top-0 z-30 w-full glass-panel border-b border-slate-200/90 dark:border-slate-800/80 mb-6 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Brand & Subtitle */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30">
            <Linkedin className="w-6 h-6" />
            <div className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 id="app-title" className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 dark:from-blue-400 dark:via-indigo-300 dark:to-purple-300 bg-clip-text text-transparent">
                SKYQueen LinkedIn Publisher
              </h1>
              <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-800">
                <Sparkles className="w-3 h-3" /> Pro
              </span>
            </div>
            <p id="app-subtitle" className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-400">
              AI-Powered LinkedIn Post Generator and Publisher
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 self-end md:self-auto">
          {/* History Button */}
          <button
            id="open-history-btn"
            onClick={onOpenHistory}
            className="relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 transition-all duration-200 cursor-pointer shadow-xs"
            title="Saved Posts History"
          >
            <History className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="hidden sm:inline">History</span>
            {historyCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-indigo-600 text-white">
                {historyCount}
              </span>
            )}
          </button>

          {/* Webhook Settings Button */}
          <button
            id="open-webhook-settings-btn"
            onClick={onOpenWebhookSettings}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 transition-all duration-200 cursor-pointer shadow-xs"
            title="Configure Generation & Publishing Webhooks"
          >
            <Settings className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span className="hidden sm:inline">Webhooks</span>
          </button>

          {/* Light / Dark Mode Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={() => setDarkMode((prev) => !prev)}
            className="p-2 rounded-xl text-slate-800 dark:text-slate-200 bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 transition-all duration-200 cursor-pointer shadow-xs"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" />
            )}
          </button>
        </div>

      </div>
    </header>
  );
};
