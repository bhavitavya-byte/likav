import React from 'react';
import { Star, ShieldCheck, MapPin, Award, Clock, Bookmark, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Lawyer } from '../types/legal';

interface LawyerCardProps {
  lawyer: Lawyer;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelectLawyer: (lawyer: Lawyer) => void;
  onBookConsultation: (lawyer: Lawyer) => void;
  onCompareToggle?: (lawyer: Lawyer) => void;
  isCompared?: boolean;
}

export const LawyerCard: React.FC<LawyerCardProps> = ({
  lawyer,
  isSaved,
  onToggleSave,
  onSelectLawyer,
  onBookConsultation,
  onCompareToggle,
  isCompared,
}) => {
  return (
    <div className="group relative bg-white dark:bg-[#151921] border border-stone-200 dark:border-stone-800 rounded-xl p-6 transition-all duration-200 hover:border-stone-400 dark:hover:border-stone-700 flex flex-col justify-between">
      <div>
        {/* Top Unboxed Metadata Bar: Quiet text with separators */}
        <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-semibold text-stone-800 dark:text-stone-200">
              {lawyer.primarySpecialty}
            </span>
            <span aria-hidden="true">·</span>
            <span>{lawyer.location}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{lawyer.experienceYears} yrs admitted</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleSave(lawyer.id)}
              aria-label={isSaved ? 'Remove from saved' : 'Save attorney'}
              className={`p-1.5 rounded-md hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer ${
                isSaved
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-stone-400 hover:text-stone-700 dark:hover:text-stone-200'
              }`}
              title={isSaved ? 'Saved in shortlist' : 'Save to shortlist'}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Lawyer Identity & Avatar */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className={`w-12 h-12 rounded-lg shrink-0 flex items-center justify-center text-white font-serif font-bold text-base bg-gradient-to-br ${lawyer.accentColor} shadow-xs`}
          >
            {lawyer.avatarInitials}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3
                onClick={() => onSelectLawyer(lawyer)}
                className="text-base font-semibold text-stone-900 dark:text-stone-100 hover:text-amber-800 dark:hover:text-amber-400 transition-colors cursor-pointer truncate"
              >
                {lawyer.name}
              </h3>
              <span title="Verified Bar Standing" className="text-stone-400 dark:text-stone-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </span>
            </div>

            <p className="text-xs text-stone-500 dark:text-stone-400 truncate mt-0.5">
              {lawyer.title} · {lawyer.firm}
            </p>

            <div className="flex items-center gap-2.5 text-xs mt-1.5">
              <div className="flex items-center text-amber-600 dark:text-amber-400 font-semibold font-mono tabular-nums">
                <Star className="w-3.5 h-3.5 fill-current mr-1" />
                <span>{lawyer.rating.toFixed(2)}</span>
              </div>
              <span className="text-stone-400 font-mono tabular-nums">({lawyer.reviewCount} peer ratings)</span>
              {lawyer.acceptingNewClients && (
                <>
                  <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">·</span>
                  <span className="text-emerald-700 dark:text-emerald-400 text-[11px] font-medium">
                    Accepting retainers
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Bio Excerpt */}
        <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed mb-4 line-clamp-2">
          {lawyer.bio}
        </p>

        {/* Key Bar Admissions / Secondary Specialties */}
        <div className="text-xs text-stone-500 dark:text-stone-400 space-y-1 mb-4 pt-2 border-t border-stone-100 dark:border-stone-800/80">
          <div className="truncate">
            <span className="font-medium text-stone-700 dark:text-stone-300">Bar: </span>
            <span>{lawyer.barAdmissions[0]}</span>
          </div>
          <div className="truncate">
            <span className="font-medium text-stone-700 dark:text-stone-300">Also handles: </span>
            <span>{lawyer.secondarySpecialties.join(' · ')}</span>
          </div>
        </div>
      </div>

      {/* Bottom Pricing & Action Section */}
      <div className="pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-mono font-bold text-stone-900 dark:text-stone-100 tabular-nums">
            {lawyer.hourlyRate > 0 ? (
              <span>${lawyer.hourlyRate}<span className="text-[11px] font-normal text-stone-500">/hr</span></span>
            ) : (
              <span className="text-emerald-700 dark:text-emerald-400 font-sans font-medium">Contingency Fee</span>
            )}
          </div>
          <div className="text-[11px] text-stone-500 dark:text-stone-400 truncate max-w-[140px]">
            {lawyer.freeInitialReview ? 'Free initial review' : lawyer.feeStructure}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelectLawyer(lawyer)}
            className="px-3 py-1.5 text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 border border-stone-200 dark:border-stone-700 rounded-lg hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            Dossier
          </button>

          <button
            onClick={() => onBookConsultation(lawyer)}
            className="px-3 py-1.5 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-950 rounded-lg hover:bg-stone-800 dark:hover:bg-white transition-colors whitespace-nowrap cursor-pointer shadow-xs"
          >
            Consult
          </button>
        </div>
      </div>
    </div>
  );
};
