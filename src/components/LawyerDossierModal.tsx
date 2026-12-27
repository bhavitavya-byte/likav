import React, { useState } from 'react';
import {
  X,
  Star,
  ShieldCheck,
  MapPin,
  Calendar,
  Briefcase,
  GraduationCap,
  Globe,
  Mail,
  Phone,
  Bookmark,
  CheckCircle,
  Copy,
  ArrowUpRight,
  FileText,
} from 'lucide-react';
import { Lawyer } from '../types/legal';

interface LawyerDossierModalProps {
  lawyer: Lawyer | null;
  isOpen: boolean;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onBookConsultation: (lawyer: Lawyer) => void;
}

export const LawyerDossierModal: React.FC<LawyerDossierModalProps> = ({
  lawyer,
  isOpen,
  onClose,
  isSaved,
  onToggleSave,
  onBookConsultation,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !lawyer) return null;

  const handleCopyContact = () => {
    navigator.clipboard.writeText(`${lawyer.name} (${lawyer.firm}) - ${lawyer.email} / ${lawyer.phone}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 dark:bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl bg-white dark:bg-[#151921] border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="px-6 py-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Verified Bar Standing & Credential Dossier</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleSave(lawyer.id)}
              className={`p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer ${
                isSaved ? 'text-amber-600 dark:text-amber-400' : 'text-stone-400'
              }`}
              title={isSaved ? 'Saved in shortlist' : 'Save attorney'}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto space-y-6">
          {/* Top Hero Dossier */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div
              className={`w-16 h-16 rounded-xl flex items-center justify-center text-white font-serif font-bold text-2xl bg-gradient-to-br ${lawyer.accentColor} shadow-sm shrink-0`}
            >
              {lawyer.avatarInitials}
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">
                {lawyer.name}
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-400 mt-0.5">
                {lawyer.title} · {lawyer.firm}
              </p>

              <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mt-2 flex-wrap">
                <span className="font-semibold text-stone-800 dark:text-stone-200">
                  {lawyer.primarySpecialty}
                </span>
                <span aria-hidden="true">·</span>
                <span>{lawyer.location}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{lawyer.experienceYears} Years Admitted</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center text-amber-600 dark:text-amber-400 font-semibold font-mono tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-current mr-1" />
                  {lawyer.rating.toFixed(2)} ({lawyer.reviewCount} peer ratings)
                </span>
              </div>
            </div>
          </div>

          {/* Bio statement */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
              Practice Overview & Jurisprudence Focus
            </h4>
            <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              {lawyer.bio}
            </p>
          </div>

          {/* Landmark Matters & Case History */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              <span>Landmark Engagements & Representative Matters</span>
            </h4>
            <ul className="space-y-2 text-xs text-stone-700 dark:text-stone-300">
              {lawyer.landmarkCases.map((caseItem, idx) => (
                <li
                  key={idx}
                  className="p-3 rounded-lg bg-stone-50 dark:bg-[#0c0f14] border border-stone-200/60 dark:border-stone-800 flex items-start gap-2.5"
                >
                  <span className="font-mono text-stone-400 dark:text-stone-500 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{caseItem}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bar Admissions & Jurisdictions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-[#0c0f14]/50">
              <div className="font-semibold text-stone-900 dark:text-stone-100 mb-2 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Bar Admissions</span>
              </div>
              <ul className="space-y-1.5 text-stone-600 dark:text-stone-400">
                {lawyer.barAdmissions.map((bar, i) => (
                  <li key={i}>• {bar}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/50 dark:bg-[#0c0f14]/50">
              <div className="font-semibold text-stone-900 dark:text-stone-100 mb-2 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Education & Credentials</span>
              </div>
              <p className="text-stone-600 dark:text-stone-400 mb-2">{lawyer.education}</p>
              <div className="pt-2 border-t border-stone-200/60 dark:border-stone-800/80 flex items-center gap-1 text-stone-500">
                <Globe className="w-3 h-3" />
                <span>Languages: {lawyer.languages.join(', ')}</span>
              </div>
            </div>
          </div>

          {/* Rate & Consultation Policy */}
          <div className="p-4 rounded-xl bg-stone-100/70 dark:bg-[#1a202c] border border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-stone-500 dark:text-stone-400">Retainer & Fee Structure</div>
              <div className="text-lg font-mono font-bold text-stone-900 dark:text-stone-100 tabular-nums">
                {lawyer.hourlyRate > 0 ? (
                  <span>${lawyer.hourlyRate} <span className="text-xs font-normal text-stone-500">/ hour standard</span></span>
                ) : (
                  <span className="text-emerald-700 dark:text-emerald-400 font-sans font-semibold">Contingency Fee (No recovery, no fee)</span>
                )}
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                {lawyer.consultationPolicy}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyContact}
                className="px-3 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 border border-stone-200 dark:border-stone-700 rounded-lg hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                {copied ? <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Contact'}</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onBookConsultation(lawyer);
                }}
                className="px-5 py-2 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-950 rounded-lg hover:bg-stone-800 dark:hover:bg-white transition-colors cursor-pointer shadow-xs whitespace-nowrap"
              >
                Book Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
