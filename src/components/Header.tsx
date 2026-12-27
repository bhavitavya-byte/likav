import React from 'react';
import { Moon, Sun, BookmarkCheck, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentTab: 'directory' | 'specialties' | 'saved';
  onSelectTab: (tab: 'directory' | 'specialties' | 'saved') => void;
  savedCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenMatcher: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  savedCount,
  isDark,
  onToggleTheme,
  onOpenMatcher,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/80 dark:border-stone-800/80 bg-stone-50/90 dark:bg-[#0c0f14]/90 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (Single text element in display face, no subtitles/chips) */}
        <button
          onClick={() => onSelectTab('directory')}
          className="text-xl font-bold tracking-tight text-stone-900 dark:text-stone-100 font-serif whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity text-left cursor-pointer"
        >
          LexDirectory
        </button>

        {/* Zone 2: 4 Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          <button
            onClick={() => onSelectTab('directory')}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 ${
              currentTab === 'directory'
                ? 'text-stone-950 dark:text-stone-50 font-semibold border-b-2 border-stone-900 dark:border-stone-100'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            Directory
          </button>

          <button
            onClick={() => onSelectTab('specialties')}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 ${
              currentTab === 'specialties'
                ? 'text-stone-950 dark:text-stone-50 font-semibold border-b-2 border-stone-900 dark:border-stone-100'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            42 Specialties
          </button>

          <button
            onClick={onOpenMatcher}
            className="whitespace-nowrap shrink-0 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200 transition-colors cursor-pointer flex items-center gap-1.5 py-1"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            Case Matcher
          </button>

          <button
            onClick={() => onSelectTab('saved')}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 flex items-center gap-1.5 ${
              currentTab === 'saved'
                ? 'text-stone-950 dark:text-stone-50 font-semibold border-b-2 border-stone-900 dark:border-stone-100'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span>Saved Counsel</span>
            {savedCount > 0 && (
              <span className="text-xs font-mono font-medium text-amber-700 dark:text-amber-400">
                ({savedCount})
              </span>
            )}
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action Area (Dark mode toggle + Action button) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white rounded-lg hover:bg-stone-200/60 dark:hover:bg-stone-800/60 transition-colors cursor-pointer"
            title={isDark ? 'Light Mode' : 'Dark Mode'}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenMatcher}
            className="px-4 py-2 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-950 rounded-lg hover:bg-stone-800 dark:hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            Find Counsel
          </button>
        </div>
      </div>

      {/* Mobile subnav for compact screens */}
      <div className="flex md:hidden items-center justify-around px-4 py-2 border-t border-stone-200 dark:border-stone-800 text-xs font-medium">
        <button
          onClick={() => onSelectTab('directory')}
          className={`py-1 ${currentTab === 'directory' ? 'text-stone-950 dark:text-stone-50 font-bold' : 'text-stone-500'}`}
        >
          Directory
        </button>
        <button
          onClick={() => onSelectTab('specialties')}
          className={`py-1 ${currentTab === 'specialties' ? 'text-stone-950 dark:text-stone-50 font-bold' : 'text-stone-500'}`}
        >
          42 Specialties
        </button>
        <button
          onClick={onOpenMatcher}
          className="py-1 text-amber-700 dark:text-amber-400"
        >
          Matcher
        </button>
        <button
          onClick={() => onSelectTab('saved')}
          className={`py-1 ${currentTab === 'saved' ? 'text-stone-950 dark:text-stone-50 font-bold' : 'text-stone-500'}`}
        >
          Saved ({savedCount})
        </button>
      </div>
    </header>
  );
};
