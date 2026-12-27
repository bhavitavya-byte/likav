import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Scale,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Phone,
  Building2,
  UserCheck,
} from 'lucide-react';
import { searchLawyersByCity, Lawyer } from '../database';

interface SearchNearLawyersTabProps {
  onDirectBook: (lawyerId?: string) => void;
}

export const SearchNearLawyersTab: React.FC<SearchNearLawyersTabProps> = ({ onDirectBook }) => {
  const [cityInput, setCityInput] = useState('');
  const [courtName, setCourtName] = useState('All Courts');
  const [isSearched, setIsSearched] = useState(false);
  const [matchedLawyers, setMatchedLawyers] = useState<Lawyer[]>([]);
  const [searchedCityLabel, setSearchedCityLabel] = useState('');
  const [searchedCourtLabel, setSearchedCourtLabel] = useState('');
  const [searchError, setSearchError] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedCity = cityInput.trim();
    if (!trimmedCity && courtName === 'All Courts') {
      setSearchError('Please enter a city name to search registered lawyers.');
      setIsSearched(false);
      return;
    }
    setSearchError('');
    const results = searchLawyersByCity(trimmedCity, courtName);
    setMatchedLawyers(results);
    setSearchedCityLabel(trimmedCity || 'All Cities');
    setSearchedCourtLabel(courtName);
    setIsSearched(true);
  };

  const commonCourts = [
    'All Courts',
    'Supreme Court of India',
    'High Court',
    'District & Sessions Court',
    'Chief Judicial Magistrate (CJM) Court',
    'Family Court',
    'Motor Accident Claims Tribunal (MACT)',
    'National Company Law Tribunal (NCLT)',
    'Consumer Disputes Redressal Commission',
    'Civil Court',
  ];

  return (
    <div className="space-y-10 pb-20">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[11px] font-mono tracking-wider uppercase text-white/80 mb-2">
          <MapPin className="w-3.5 h-3.5 text-white" />
          <span>Local Court &amp; Advocate Registry Search</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
          Search Your Near Lawyers
        </h2>
        <p className="text-xs sm:text-sm text-white/60 mt-2 max-w-2xl leading-relaxed">
          Search verified advocates registered on Likav by exact city and court bench. Only real, registered lawyers appear in results.
        </p>
      </div>

      {/* Standardized Fee Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#0e0e0e] border border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white text-black font-bold font-serif flex items-center justify-center shrink-0">
            ₹
          </div>
          <div>
            <div className="text-sm font-serif font-bold text-white">
              Standard Consultation Charge: ₹2,000 Only
            </div>
            <div className="text-xs text-white/60">
              Because Likav is newly launched, standard local advocate consultations start at ₹2,000/hr.
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black border border-white/15 text-xs font-mono text-white/80 shrink-0">
          <Scale className="w-3.5 h-3.5 text-white" />
          <span>FLAT ₹2,000 NATIONWIDE</span>
        </div>
      </div>

      {/* Filter Form Card */}
      <div className="p-8 rounded-3xl bg-[#0c0c0c] border border-white/20 shadow-2xl max-w-3xl">
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* 1. City Search Input */}
            <div>
              <label className="block text-xs font-medium text-white/80 mb-1.5">
                1. Enter City *
              </label>
              <input
                type="text"
                value={cityInput}
                onChange={(e) => {
                  setCityInput(e.target.value);
                  setSearchError('');
                }}
                placeholder="e.g. Lucknow, Bangalore, Delhi, Mumbai"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
              />
            </div>

            {/* 2. Court Name Filter */}
            <div>
              <label className="block text-xs font-medium text-white/80 mb-1.5">
                2. Court Name / Forum
              </label>
              <select
                value={courtName}
                onChange={(e) => {
                  setCourtName(e.target.value);
                }}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white focus:outline-none focus:border-white cursor-pointer"
              >
                {commonCourts.map((c) => (
                  <option key={c} value={c} className="bg-black text-white">
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {searchError && (
            <div className="flex items-center gap-1.5 text-xs text-red-400">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{searchError}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-lg"
          >
            <Search className="w-4 h-4" />
            <span>
              Search Verified Lawyers{cityInput.trim() ? ` in ${cityInput.trim()}` : ''}
            </span>
          </button>
        </form>

        {/* Real Database Search Results Area */}
        {isSearched && (
          <div className="mt-8 pt-8 border-t border-white/15 animate-in fade-in duration-200 space-y-6">
            {matchedLawyers.length === 0 ? (
              <div className="p-6 rounded-2xl bg-black border border-white/25 text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/70">
                  <AlertCircle className="w-6 h-6" />
                </div>

                <div>
                  <span className="text-[11px] font-mono tracking-widest uppercase text-white/50 block">
                    Search Query: {searchedCityLabel} · {searchedCourtLabel}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mt-2">
                    No verified lawyers found in this city yet
                  </h3>
                  <p className="text-xs text-white/60 max-w-md mx-auto mt-2 leading-relaxed">
                    Zero verified advocates are currently registered in{' '}
                    <strong className="text-white">{searchedCityLabel}</strong>
                    {searchedCourtLabel !== 'All Courts' ? (
                      <>
                        {' '}
                        for <strong className="text-white">{searchedCourtLabel}</strong>
                      </>
                    ) : null}
                    . Bookings are disabled until a verified advocate registers in this city.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono uppercase tracking-wider text-white/60">
                    {matchedLawyers.length} Verified Advocate{matchedLawyers.length === 1 ? '' : 's'} Found in{' '}
                    <span className="text-white">{searchedCityLabel}</span>
                  </span>
                  <span className="font-mono text-emerald-400">REGISTRY VERIFIED</span>
                </div>

                <div className="space-y-4">
                  {matchedLawyers.map((lawyer) => (
                    <div
                      key={lawyer.id}
                      className="p-5 rounded-2xl bg-black border border-white/20 hover:border-white/40 transition-all space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg font-serif font-bold text-white">
                              {lawyer.full_name}
                            </h3>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 font-mono text-[10px]">
                              <CheckCircle2 className="w-3 h-3" />
                              VERIFIED
                            </span>
                          </div>
                          <div className="text-xs text-white/60 font-mono">
                            Bar Council ID: {lawyer.bar_council_id}
                          </div>
                        </div>

                        <div className="text-left sm:text-right shrink-0">
                          <div className="text-base font-mono font-bold text-white">
                            ₹{lawyer.consultation_fee.toLocaleString('en-IN')}
                          </div>
                          <div className="text-[10px] font-mono text-white/50">CONSULTATION FEE</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-white/70 pt-2 border-t border-white/10">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-white/50 shrink-0" />
                          <span className="capitalize">{lawyer.city}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Building2 className="w-3.5 h-3.5 text-white/50 shrink-0" />
                          <span className="truncate">{lawyer.court_name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <UserCheck className="w-3.5 h-3.5 text-white/50 shrink-0" />
                          <span className="truncate">{lawyer.specialization}</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/10">
                        <div className="flex items-center gap-2 text-xs text-white/60 font-mono">
                          <Phone className="w-3.5 h-3.5 text-white/40" />
                          <span>{lawyer.phone}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onDirectBook(lawyer.id)}
                          className="px-5 py-2.5 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                        >
                          <span>Book Consultation</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
