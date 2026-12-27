import React from 'react';
import { Globe, Menu, ArrowRight, LogOut } from 'lucide-react';
import { INDIAN_LANGUAGES, LanguageOption } from '../data/languages';
import { MainTab } from './LikavSidebar';
import { UserRole } from './SignInScreen';
import likavLogoImg from '../assets/likav_logo.jpg';

interface LikavTopNavProps {
  userRole: UserRole;
  onSignOut: () => void;
  currentLanguage: LanguageOption;
  onSelectLanguage: (lang: LanguageOption) => void;
  onOpenMobileMenu: () => void;
  onNavigateTab: (tab: MainTab) => void;
}

export const LikavTopNav: React.FC<LikavTopNavProps> = ({
  userRole,
  onSignOut,
  currentLanguage,
  onSelectLanguage,
  onOpenMobileMenu,
  onNavigateTab,
}) => {
  const isLawyer = userRole === 'lawyer';

  return (
    <header className="sticky top-0 z-30 w-full h-16 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Mobile Menu Button & Brand mark on mobile */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="p-2 text-white/80 hover:text-white rounded-lg hover:bg-white/10 md:hidden cursor-pointer"
          aria-label="Open navigation sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 md:hidden">
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/20 bg-black">
            <img
              src={likavLogoImg}
              alt="Likav Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-serif font-bold text-white text-base">Likav</span>
        </div>

        {/* Dynamic localized tagline on desktop */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-white/60">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span className="truncate max-w-md font-sans">
            {currentLanguage.tagline}
          </span>
        </div>
      </div>

      {/* Language Selection, Switch Role & Primary Role Action */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Language Selector (English + 22 Indian Languages) */}
        <div className="relative flex items-center gap-1.5 bg-black border border-white/20 rounded-xl px-2.5 py-1.5 text-xs text-white">
          <Globe className="w-3.5 h-3.5 text-white/70 shrink-0" />
          <label htmlFor="language-select" className="sr-only">Select Language</label>
          <select
            id="language-select"
            value={currentLanguage.code}
            onChange={(e) => {
              const found = INDIAN_LANGUAGES.find((l) => l.code === e.target.value);
              if (found) onSelectLanguage(found);
            }}
            className="bg-transparent text-white text-xs font-medium focus:outline-none cursor-pointer pr-1"
          >
            {INDIAN_LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code} className="bg-[#111] text-white">
                {lang.name} — {lang.nativeName}
              </option>
            ))}
          </select>
        </div>

        {/* Role-specific Primary CTA Button */}
        {isLawyer ? (
          <button
            onClick={() => onNavigateTab('lawyer-dashboard')}
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-all cursor-pointer shadow-xs whitespace-nowrap"
          >
            <span>Lawyer Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <button
            onClick={() => onNavigateTab('book-lawyer')}
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-all cursor-pointer shadow-xs whitespace-nowrap"
          >
            <span>{currentLanguage.bookAction}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Switch Role / Sign Out */}
        <button
          type="button"
          onClick={onSignOut}
          title="Switch Role"
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white/80 hover:text-white bg-black border border-white/20 rounded-xl hover:bg-white/10 transition-all cursor-pointer whitespace-nowrap"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Switch Role</span>
        </button>
      </div>
    </header>
  );
};
