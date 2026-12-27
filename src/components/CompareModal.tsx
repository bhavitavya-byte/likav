import React from 'react';
import { X, Star, ShieldCheck, Check } from 'lucide-react';
import { Lawyer } from '../types/legal';

interface CompareModalProps {
  lawyers: Lawyer[];
  isOpen: boolean;
  onClose: () => void;
  onRemove: (id: string) => void;
  onConsult: (lawyer: Lawyer) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  lawyers,
  isOpen,
  onClose,
  onRemove,
  onConsult,
}) => {
  if (!isOpen || lawyers.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 dark:bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-5xl bg-white dark:bg-[#151921] border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
          <div>
            <h3 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100">
              Side-by-Side Counsel Comparison
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Evaluating {lawyers.length} verified attorneys on qualifications, bar admissions, and terms
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-x-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-w-[640px]">
            {lawyers.map((lawyer) => (
              <div
                key={lawyer.id}
                className="p-5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-[#0c0f14]/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-serif font-bold text-sm bg-gradient-to-br ${lawyer.accentColor}`}
                    >
                      {lawyer.avatarInitials}
                    </div>
                    <button
                      onClick={() => onRemove(lawyer.id)}
                      className="text-stone-400 hover:text-red-500 p-1 text-xs"
                      title="Remove from comparison"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <h4 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
                    {lawyer.name}
                  </h4>
                  <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {lawyer.firm} · {lawyer.location}
                  </div>

                  <div className="my-4 py-3 border-y border-stone-200 dark:border-stone-800 space-y-2.5 text-xs">
                    <div>
                      <span className="text-stone-500 block text-[11px]">Primary Specialty:</span>
                      <strong className="text-stone-900 dark:text-stone-100">{lawyer.primarySpecialty}</strong>
                    </div>

                    <div>
                      <span className="text-stone-500 block text-[11px]">Experience:</span>
                      <strong className="text-stone-900 dark:text-stone-100 font-mono tabular-nums">{lawyer.experienceYears} Years Admitted</strong>
                    </div>

                    <div>
                      <span className="text-stone-500 block text-[11px]">Fee Structure:</span>
                      <strong className="text-stone-900 dark:text-stone-100 font-mono tabular-nums">
                        {lawyer.hourlyRate > 0 ? `$${lawyer.hourlyRate}/hr` : 'Contingency Fee'}
                      </strong>
                    </div>

                    <div>
                      <span className="text-stone-500 block text-[11px]">Rating:</span>
                      <span className="flex items-center text-amber-600 dark:text-amber-400 font-semibold font-mono tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-current mr-1" />
                        {lawyer.rating.toFixed(2)} ({lawyer.reviewCount} reviews)
                      </span>
                    </div>

                    <div>
                      <span className="text-stone-500 block text-[11px]">Bar Standing:</span>
                      <span className="text-stone-700 dark:text-stone-300">{lawyer.barAdmissions[0]}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onConsult(lawyer);
                  }}
                  className="w-full py-2 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-950 rounded-lg hover:bg-stone-800 dark:hover:bg-white transition-colors cursor-pointer"
                >
                  Book Consultation
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
