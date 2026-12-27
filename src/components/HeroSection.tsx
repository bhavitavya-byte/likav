import React from 'react';
import { ShieldCheck, Search, Scale, Sparkles, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onExploreSpecialties: () => void;
  onOpenMatcher: () => void;
  onQuickSearch: (query: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreSpecialties,
  onOpenMatcher,
  onQuickSearch,
}) => {
  return (
    <div className="relative border-b border-stone-200 dark:border-stone-800 bg-stone-100/40 dark:bg-[#0c0f14]/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Text & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Quiet unboxed kicker */}
              <div className="flex items-center gap-2 text-xs font-semibold text-stone-500 dark:text-stone-400 mb-3 tracking-wide">
                <span>Supreme Court & Bar Admitted Counsel</span>
                <span aria-hidden="true">·</span>
                <span>42 Specialized Disciplines</span>
              </div>

              {/* Dominant Headline with text-wrap: balance */}
              <h1 className="text-3xl sm:text-5xl lg:text-5xl font-serif font-bold text-stone-900 dark:text-stone-100 tracking-tight leading-[1.12] mb-5 [text-wrap:balance]">
                Authoritative legal counsel for complex, high-stakes matters.
              </h1>

              <p className="text-base text-stone-600 dark:text-stone-300 leading-relaxed mb-8 max-w-xl">
                Browse verified specialists across all 42 distinct legal disciplines—from Constitutional Law and Federal White-Collar Defense to Cross-Border M&amp;A, Cyber Security, and Patent Prosecution.
              </p>
            </div>

            {/* Quick Action & Primary Search Triggers */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={onExploreSpecialties}
                  className="px-5 py-3 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-950 rounded-xl hover:bg-stone-800 dark:hover:bg-white transition-colors cursor-pointer flex items-center gap-2 shadow-xs whitespace-nowrap"
                >
                  <Scale className="w-4 h-4" />
                  <span>Explore 42 Specialties</span>
                </button>

                <button
                  onClick={onOpenMatcher}
                  className="px-5 py-3 text-xs font-semibold text-stone-800 dark:text-stone-200 bg-white dark:bg-[#151921] border border-stone-200 dark:border-stone-700 rounded-xl hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Case Match Finder</span>
                </button>
              </div>

              {/* Quick suggestion tags as interactive clean text buttons */}
              <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 flex-wrap pt-1">
                <span>Frequent searches:</span>
                <button
                  onClick={() => onQuickSearch('Criminal Defense')}
                  className="text-stone-700 dark:text-stone-300 hover:underline cursor-pointer"
                >
                  Criminal Defense
                </button>
                <span aria-hidden="true">·</span>
                <button
                  onClick={() => onQuickSearch('Patent Attorney')}
                  className="text-stone-700 dark:text-stone-300 hover:underline cursor-pointer"
                >
                  Patent Attorney
                </button>
                <span aria-hidden="true">·</span>
                <button
                  onClick={() => onQuickSearch('M&A')}
                  className="text-stone-700 dark:text-stone-300 hover:underline cursor-pointer"
                >
                  M&amp;A
                </button>
                <span aria-hidden="true">·</span>
                <button
                  onClick={() => onQuickSearch('Arbitrator')}
                  className="text-stone-700 dark:text-stone-300 hover:underline cursor-pointer"
                >
                  Arbitration
                </button>
                <span aria-hidden="true">·</span>
                <button
                  onClick={() => onQuickSearch('Civil Rights')}
                  className="text-stone-700 dark:text-stone-300 hover:underline cursor-pointer"
                >
                  Civil Rights
                </button>
              </div>
            </div>
          </div>

          {/* Right Visual Carrier: High-Fidelity 16:9 Law Chamber Asset */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 shadow-md min-h-[320px] bg-stone-900">
            <img
              src="/src/assets/images/hero_legal_chamber_1792994206726.jpg"
              alt="Prestigious legal chamber and modern jurisprudence conference boardroom"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback container if needed
                (e.currentTarget as HTMLElement).style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
              <div className="text-xs font-mono uppercase tracking-widest text-stone-300 mb-1">
                Verified Jurisprudence
              </div>
              <div className="text-sm font-serif font-bold text-white">
                All 42 Recognized Legal Fields Enrolled
              </div>
              <div className="text-xs text-stone-300 mt-1">
                State Bar validated · Conflict checked · Disciplinary records audited
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Metric Strip in a Full-Width Row Below Hero */}
        <div className="mt-12 pt-8 border-t border-stone-200 dark:border-stone-800 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100 font-mono tabular-nums">
              42
            </div>
            <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              Specialized Legal Disciplines Cataloged
            </div>
          </div>

          <div>
            <div className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100 font-mono tabular-nums">
              100%
            </div>
            <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              Bar Standing & License Verified
            </div>
          </div>

          <div>
            <div className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100 font-mono tabular-nums">
              12
            </div>
            <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              Major Metropolitan Legal Jurisdictions
            </div>
          </div>

          <div>
            <div className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100 font-mono tabular-nums">
              $0
            </div>
            <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              Initial Intake & Conflict Screening
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
