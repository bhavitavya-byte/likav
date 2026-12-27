import React from 'react';
import { Bookmark, Scale, ArrowRight, Trash2 } from 'lucide-react';
import { Lawyer } from '../types/legal';
import { LawyerCard } from './LawyerCard';

interface SavedCounselViewProps {
  savedLawyers: Lawyer[];
  onToggleSave: (id: string) => void;
  onSelectLawyer: (lawyer: Lawyer) => void;
  onBookConsultation: (lawyer: Lawyer) => void;
  onClearAll: () => void;
  onOpenCompare: () => void;
  onExploreDirectory: () => void;
}

export const SavedCounselView: React.FC<SavedCounselViewProps> = ({
  savedLawyers,
  onToggleSave,
  onSelectLawyer,
  onBookConsultation,
  onClearAll,
  onOpenCompare,
  onExploreDirectory,
}) => {
  if (savedLawyers.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-400 mb-4">
          <Bookmark className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">
          Your Saved Counsel Shortlist is Empty
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto mb-6">
          Bookmark attorneys while browsing the directory or the 42 specialties to compare rates, evaluate bar credentials, or initiate intake.
        </p>
        <button
          onClick={onExploreDirectory}
          className="px-5 py-2.5 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-950 rounded-lg hover:bg-stone-800 dark:hover:bg-white transition-colors cursor-pointer inline-flex items-center gap-2"
        >
          <span>Explore Directory</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-stone-200 dark:border-stone-800">
        <div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100">
            Saved Counsel Shortlist
          </h2>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            {savedLawyers.length} attorneys saved for consultation and comparative review
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedLawyers.length >= 2 && (
            <button
              onClick={onOpenCompare}
              className="px-4 py-2 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-950 rounded-lg hover:bg-stone-800 dark:hover:bg-white transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Compare Counsel ({savedLawyers.length})</span>
            </button>
          )}

          <button
            onClick={onClearAll}
            className="px-3 py-2 text-xs font-medium text-stone-600 dark:text-stone-400 hover:text-red-600 dark:hover:text-red-400 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Shortlist</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedLawyers.map((lawyer) => (
          <LawyerCard
            key={lawyer.id}
            lawyer={lawyer}
            isSaved={true}
            onToggleSave={onToggleSave}
            onSelectLawyer={onSelectLawyer}
            onBookConsultation={onBookConsultation}
          />
        ))}
      </div>
    </div>
  );
};
