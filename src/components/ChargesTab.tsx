import React, { useState } from 'react';
import { ALL_42_SPECIALTIES } from '../data/specialties';
import { ShieldCheck, CheckCircle2, ArrowRight, Search, Sparkles, Tag } from 'lucide-react';
import { UserRole } from './SignInScreen';
import { MainTab } from './LikavSidebar';

interface ChargesTabProps {
  userRole: UserRole;
  onBookSpecialist: (specialtyName: string) => void;
  onNavigateTab: (tab: MainTab) => void;
}

export const ChargesTab: React.FC<ChargesTabProps> = ({
  userRole,
  onBookSpecialist,
  onNavigateTab,
}) => {
  const [search, setSearch] = useState('');

  const filtered = ALL_42_SPECIALTIES.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-10 pb-20">
      {/* Editorial Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[11px] font-mono tracking-wider uppercase text-white/80 mb-2">
          <Tag className="w-3.5 h-3.5 text-white" />
          <span>Transparent Institutional Pricing Policy</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
          Charges &amp; Standardized Fee Schedule
        </h2>
        <p className="text-xs sm:text-sm text-white/60 mt-2 max-w-2xl leading-relaxed">
          Because Likav is a new legal platform dedicated to democratizing institutional representation, we have standardized all specialist advocate consultation rates to an introductory fee of exactly <strong>₹2,000 per hour</strong> across every discipline.
        </p>
      </div>

      {/* Pricing Spotlight Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#141414] via-[#0d0d0d] to-black border border-white/25 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <div className="text-xs font-mono uppercase tracking-widest text-white/50">
              Introductory Promotional Rate (All 42 Disciplines)
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl sm:text-6xl font-serif font-bold text-white font-mono tabular-nums">
                ₹2,000
              </span>
              <span className="text-sm font-sans text-white/70">/ hour standard consultation</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Applicable to Supreme Court, High Court, and Tribunal advocates enrolled on Likav. Zero hidden clerkage fees, zero file opening surcharges. Every rupee is held in protected escrow until your session is concluded.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-black border border-white/15 space-y-2 text-xs text-white/80 shrink-0">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>Flat ₹2,000/hr across all 42 specialties</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>Full fee escrow protection</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>Free 10-minute conflict assessment</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>100% Bar Council verified counsel</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search Specialty Rates */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif font-bold text-xl text-white">
              Rates by Legal Discipline (42 Specialties)
            </h3>
            <p className="text-xs text-white/50">
              Verified advocates in each domain available at the standardized launch fee.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-white/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search specialty charges..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((spec, idx) => (
            <div
              key={spec.id}
              className="p-5 rounded-2xl bg-[#0c0c0c] border border-white/10 hover:border-white/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-white/50 mb-1">
                  <span className="font-mono">#{String(idx + 1).padStart(2, '0')}</span>
                  <span className="truncate max-w-[160px]">{spec.category}</span>
                </div>
                <h4 className="font-serif font-bold text-sm text-white">{spec.name}</h4>
                <p className="text-xs text-white/60 line-clamp-2 mt-1 leading-relaxed">
                  {spec.shortDescription}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-sm font-mono font-bold text-white tabular-nums">
                    ₹2,000
                  </span>
                  <span className="text-[10px] text-white/50">/hr flat</span>
                </div>

                {userRole === 'lawyer' ? (
                  <button
                    onClick={() => onNavigateTab('register-lawyer')}
                    className="px-3 py-1.5 text-xs font-semibold text-black bg-white rounded-lg hover:bg-neutral-200 transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <span>Register Specialty</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                ) : (
                  <button
                    onClick={() => onBookSpecialist(spec.name)}
                    className="px-3 py-1.5 text-xs font-semibold text-black bg-white rounded-lg hover:bg-neutral-200 transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <span>Book at ₹2,000</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
