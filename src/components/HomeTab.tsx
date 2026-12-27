import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  Scale,
  CheckCircle2,
  Lock,
  FileCheck,
  ArrowRight,
  Search,
  Award,
  Layers,
  Sparkles,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { ALL_42_SPECIALTIES, PRACTICE_CATEGORIES } from '../data/specialties';
import { LanguageOption } from '../data/languages';
import { MainTab } from './LikavSidebar';
import { UserRole } from './SignInScreen';
import likavLogoImg from '../assets/likav_logo.jpg';

interface HomeTabProps {
  userRole: UserRole;
  onNavigateTab: (tab: MainTab) => void;
  onSelectSpecialtyForBooking: (specialtyName: string) => void;
  currentLanguage: LanguageOption;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  userRole,
  onNavigateTab,
  onSelectSpecialtyForBooking,
  currentLanguage,
}) => {
  const isLawyer = userRole === 'lawyer';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeSpecialtyIndex, setActiveSpecialtyIndex] = useState<number>(0);

  const filteredSpecialties = useMemo(() => {
    return ALL_42_SPECIALTIES.filter((spec) => {
      const matchesCat = selectedCategory === 'All' || spec.category === selectedCategory;
      const matchesQuery =
        spec.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        spec.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        spec.typicalCases.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const activeSpecialty = filteredSpecialties[activeSpecialtyIndex] || ALL_42_SPECIALTIES[0];

  return (
    <div className="space-y-16 pb-20">
      {/* 1. Hero Section with Prominent Likav Logo & Rich Texture */}
      <section className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#111111] via-[#090909] to-[#040404] p-8 sm:p-12 shadow-2xl">
        {/* Subtle architectural grain / grid backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[11px] font-mono tracking-wider uppercase text-white/80">
              <ShieldCheck className="w-3.5 h-3.5 text-white" />
              <span>Sovereign Legal Network · Pure Process</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.1]">
              Democratizing institutional legal defense.
            </h1>

            <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-xl">
              Likav replaces unreliable lawyer directories with an authenticated legal matching process. We connect clients directly with certified advocates across all 42 recognized disciplines, verified against State Bar Councils and court registries.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {isLawyer ? (
                <>
                  <button
                    onClick={() => onNavigateTab('lawyer-dashboard')}
                    className="px-6 py-3.5 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-all cursor-pointer flex items-center gap-2 shadow-lg"
                  >
                    <span>Open Lawyer Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onNavigateTab('register-lawyer')}
                    className="px-6 py-3.5 text-xs font-semibold text-white bg-black/60 border border-white/25 rounded-xl hover:bg-white/10 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <span>Register As Lawyer</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => onNavigateTab('book-lawyer')}
                    className="px-6 py-3.5 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-all cursor-pointer flex items-center gap-2 shadow-lg"
                  >
                    <span>{currentLanguage.bookAction}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onNavigateTab('search-near')}
                    className="px-6 py-3.5 text-xs font-semibold text-white bg-black/60 border border-white/25 rounded-xl hover:bg-white/10 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <span>Search Your Near Lawyers</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right: Featured Likav Logo with Texture and Framing */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-full max-w-xs sm:max-w-sm rounded-2xl p-4 bg-gradient-to-br from-white/10 via-white/5 to-black border border-white/20 shadow-2xl overflow-hidden backdrop-blur-md">
              {/* Outer decorative ambient rim */}
              <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-black border border-white/20 flex items-center justify-center p-3">
                <img
                  src={likavLogoImg}
                  alt="Likav Logo"
                  className="w-full h-full object-contain filter contrast-125"
                />
              </div>

              <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-white/70">
                <span className="font-serif font-bold text-white tracking-wide">LIKAV EMBLEM</span>
                <span className="font-mono text-[10px] text-white/50">SEAL OF JUSTICE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Metric Bar in Home Tab */}
        <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="text-3xl font-serif font-bold text-white font-mono tabular-nums">42</div>
            <div className="text-xs text-white/60 mt-1">Disciplines & Specialties</div>
          </div>
          <div>
            <div className="text-3xl font-serif font-bold text-white font-mono tabular-nums">100%</div>
            <div className="text-xs text-white/60 mt-1">Bar Council Verified (No Fake Profiles)</div>
          </div>
          <div>
            <div className="text-3xl font-serif font-bold text-white font-mono tabular-nums">22+</div>
            <div className="text-xs text-white/60 mt-1">Indian Jurisdictions & Languages</div>
          </div>
          <div>
            <div className="text-3xl font-serif font-bold text-white font-mono tabular-nums">0%</div>
            <div className="text-xs text-white/60 mt-1">Conflict of Interest Tolerance</div>
          </div>
        </div>
      </section>

      {/* 2. Advantage of Using Likav */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-white/50">
            Why Likav Stands Apart
          </span>
          <h2 className="text-3xl font-serif font-bold text-white tracking-tight">
            The Advantages of Likav
          </h2>
          <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
            Unlike static directories that list unvetted individuals, Likav operates a rigorous legal routing protocol that protects both clients and advocates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Advantage 1 */}
          <div className="p-7 rounded-2xl bg-[#0c0c0c] border border-white/15 hover:border-white/35 transition-all space-y-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif font-bold text-white">
              No Fake Lawyers. Verified Bar Standing
            </h3>
            <p className="text-xs text-white/65 leading-relaxed">
              Every advocate enrolled on Likav must pass biometric bar council credential checks and court appearance validation. You never deal with unvetted intermediaries or deceptive profiles.
            </p>
          </div>

          {/* Advantage 2 */}
          <div className="p-7 rounded-2xl bg-[#0c0c0c] border border-white/15 hover:border-white/35 transition-all space-y-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
              <Scale className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif font-bold text-white">
              All 42 Legal Disciplines Under One Roof
            </h3>
            <p className="text-xs text-white/65 leading-relaxed">
              From Supreme Court Constitutional writ petitions and criminal defense to cross-border M&amp;A, patent prosecution, cyber technology, and environmental regulations—we cover the complete jurisprudence spectrum.
            </p>
          </div>

          {/* Advantage 3 */}
          <div className="p-7 rounded-2xl bg-[#0c0c0c] border border-white/15 hover:border-white/35 transition-all space-y-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-serif font-bold text-white">
              Escrowed Retainers & Conflict Clearance
            </h3>
            <p className="text-xs text-white/65 leading-relaxed">
              Transparent milestone billing with complete fee escrow protection. Before any consultation begins, an automated conflict of interest check is run across court dockets to guarantee absolute client loyalty.
            </p>
          </div>
        </div>
      </section>

      {/* 3. The Likav Process (No Fake Lawyers, Pure Process) */}
      <section className="p-8 sm:p-12 rounded-3xl bg-[#090909] border border-white/15 space-y-10">
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-white/50">
            Institutional Workflow
          </span>
          <h2 className="text-3xl font-serif font-bold text-white tracking-tight mt-1">
            How the Likav Legal Process Works
          </h2>
          <p className="text-xs sm:text-sm text-white/60 leading-relaxed mt-2">
            A transparent four-stage mechanism ensuring you are paired with the exact courtroom or transactional counsel required for your jurisdiction and case merits.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Step 1 */}
          <div className="p-6 rounded-2xl bg-black border border-white/10 space-y-3 relative">
            <div className="text-2xl font-mono font-bold text-white/30">01</div>
            <h4 className="text-sm font-serif font-bold text-white">
              Case Briefing & Intake
            </h4>
            <p className="text-xs text-white/60 leading-relaxed">
              Submit your legal matter securely with jurisdiction, relevant contracts or court orders, and urgency level under full NDA privilege.
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-6 rounded-2xl bg-black border border-white/10 space-y-3 relative">
            <div className="text-2xl font-mono font-bold text-white/30">02</div>
            <h4 className="text-sm font-serif font-bold text-white">
              42-Discipline Bar Matching
            </h4>
            <p className="text-xs text-white/60 leading-relaxed">
              Likav algorithms cross-reference your jurisdiction, court bench (Supreme Court, High Court, NCLT, Sessions Court), and exact specialty.
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-6 rounded-2xl bg-black border border-white/10 space-y-3 relative">
            <div className="text-2xl font-mono font-bold text-white/30">03</div>
            <h4 className="text-sm font-serif font-bold text-white">
              Conflict Check & Retainer
            </h4>
            <p className="text-xs text-white/60 leading-relaxed">
              The assigned senior advocate clears conflicts of interest, agrees on fixed or milestone-based legal fees, and enters a formal representation agreement.
            </p>
          </div>

          {/* Step 4 */}
          <div className="p-6 rounded-2xl bg-black border border-white/10 space-y-3 relative">
            <div className="text-2xl font-mono font-bold text-white/30">04</div>
            <h4 className="text-sm font-serif font-bold text-white">
              Privileged Counsel & Action
            </h4>
            <p className="text-xs text-white/60 leading-relaxed">
              Direct video consultation, strategy briefing, filing of pleadings, or courtroom representation with live status tracking through Likav.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Searchable 42 Specialties Directory (Process & Reference) */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-white/50">
              Taxonomy Explorer
            </span>
            <h2 className="text-3xl font-serif font-bold text-white tracking-tight mt-1">
              Search All 42 Legal Disciplines
            </h2>
            <p className="text-xs sm:text-sm text-white/60 max-w-2xl mt-1">
              Select any discipline to inspect representative cases and immediately book verified counsel specialized in that exact court.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {isLawyer ? (
              <button
                onClick={() => onNavigateTab('register-lawyer')}
                className="px-4 py-2 text-xs font-semibold text-black bg-white rounded-lg hover:bg-neutral-200 transition-colors whitespace-nowrap cursor-pointer"
              >
                Register Your Specialty
              </button>
            ) : (
              <button
                onClick={() => onNavigateTab('book-lawyer')}
                className="px-4 py-2 text-xs font-semibold text-black bg-white rounded-lg hover:bg-neutral-200 transition-colors whitespace-nowrap cursor-pointer"
              >
                Book With a Specialist
              </button>
            )}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="p-4 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-white/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveSpecialtyIndex(0);
                }}
                placeholder="Search across all 42 specialties (e.g. Constitutional, M&A, Criminal, Cyber)..."
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-black border border-white/15 text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-white"
              />
            </div>

            <div className="md:col-span-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setActiveSpecialtyIndex(0);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
                  selectedCategory === 'All'
                    ? 'bg-white text-black font-semibold'
                    : 'bg-white/5 text-white/70 hover:text-white'
                }`}
              >
                All ({ALL_42_SPECIALTIES.length})
              </button>
              {PRACTICE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveSpecialtyIndex(0);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
                    selectedCategory === cat
                      ? 'bg-white text-black font-semibold'
                      : 'bg-white/5 text-white/70 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Split View: List on Left, Detail on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left list */}
          <div className="lg:col-span-5 space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {filteredSpecialties.map((spec, i) => {
              const isSelected = spec.name === activeSpecialty.name;
              return (
                <div
                  key={spec.id}
                  onClick={() => setActiveSpecialtyIndex(i)}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-white text-black border-white shadow-md'
                      : 'bg-[#0c0c0c] text-white/80 border-white/10 hover:border-white/30 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] opacity-70 mb-1">
                    <span className="font-mono">#{String(i + 1).padStart(2, '0')}</span>
                    <span className="truncate max-w-[180px]">{spec.category}</span>
                  </div>
                  <div className="font-serif font-bold text-sm">{spec.name}</div>
                  <div className="text-xs opacity-75 line-clamp-1 mt-0.5">
                    {spec.shortDescription}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Detail Card */}
          <div className="lg:col-span-7 p-7 rounded-2xl bg-[#0e0e0e] border border-white/20 sticky top-24 space-y-5">
            <div className="flex items-center justify-between text-xs text-white/50 border-b border-white/10 pb-3">
              <span>{activeSpecialty.category}</span>
              <span className="font-mono">DISCIPLINE VERIFIED</span>
            </div>

            <div>
              <h3 className="text-2xl font-serif font-bold text-white">
                {activeSpecialty.name}
              </h3>
              <p className="text-xs sm:text-sm text-white/70 mt-2 leading-relaxed">
                {activeSpecialty.shortDescription}
              </p>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                Typical Matters Handled
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {activeSpecialty.typicalCases.map((matter, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-black border border-white/10 text-white/80">
                    • {matter}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-1">
                Governing Authorities & Courts
              </div>
              <div className="text-xs text-white/80">
                {activeSpecialty.regulatoryBodies.join(' · ')}
              </div>
            </div>

            <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-4">
              <div className="text-xs text-white/60">
                {isLawyer
                  ? `Practice in ${activeSpecialty.name}?`
                  : `Need counsel for a ${activeSpecialty.name} matter?`}
              </div>
              {isLawyer ? (
                <button
                  onClick={() => onNavigateTab('register-lawyer')}
                  className="px-5 py-2.5 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-all cursor-pointer flex items-center gap-1.5 shadow-xs whitespace-nowrap"
                >
                  <span>Enroll Under This Specialty</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => onSelectSpecialtyForBooking(activeSpecialty.name)}
                  className="px-5 py-2.5 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-all cursor-pointer flex items-center gap-1.5 shadow-xs whitespace-nowrap"
                >
                  <span>Book This Specialist</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
