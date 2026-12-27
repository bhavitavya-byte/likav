import React from 'react';
import { Scale, ShieldCheck } from 'lucide-react';
import { ALL_42_SPECIALTIES } from '../data/specialties';

interface FooterProps {
  onSelectTab: (tab: 'directory' | 'specialties' | 'saved') => void;
  onSelectSpecialty: (specialty: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab, onSelectSpecialty }) => {
  return (
    <footer className="border-t border-stone-200 dark:border-stone-800 bg-stone-100/60 dark:bg-[#0c0f14] text-stone-600 dark:text-stone-400 text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 block">
              LexDirectory
            </span>
            <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed max-w-sm">
              The verified directory of specialized legal counsel. Cataloging 42 legal disciplines across federal, state, and international jurisdictions with verified bar standings.
            </p>
            <div className="flex items-center gap-2 text-stone-500 dark:text-stone-400 text-xs pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Independent Bar Standing Verification</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-2">
            <span className="font-semibold text-stone-900 dark:text-stone-100 block">Navigation</span>
            <ul className="space-y-1.5">
              <li>
                <button
                  onClick={() => onSelectTab('directory')}
                  className="hover:text-stone-900 dark:hover:text-stone-200 transition-colors cursor-pointer text-left"
                >
                  Attorney Directory
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('specialties')}
                  className="hover:text-stone-900 dark:hover:text-stone-200 transition-colors cursor-pointer text-left"
                >
                  42 Specialties Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('saved')}
                  className="hover:text-stone-900 dark:hover:text-stone-200 transition-colors cursor-pointer text-left"
                >
                  Saved Shortlist
                </button>
              </li>
            </ul>
          </div>

          {/* Key Specialties Sample */}
          <div className="md:col-span-6 space-y-2">
            <span className="font-semibold text-stone-900 dark:text-stone-100 block">
              Key Legal Disciplines
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-1.5 gap-x-2 text-[11px] text-stone-500 dark:text-stone-400">
              {ALL_42_SPECIALTIES.slice(0, 12).map((s) => (
                <button
                  key={s.id}
                  onClick={() => onSelectSpecialty(s.name)}
                  className="text-left hover:text-stone-900 dark:hover:text-stone-200 transition-colors truncate cursor-pointer"
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="pt-6 border-t border-stone-200 dark:border-stone-800 text-[11px] text-stone-500 dark:text-stone-500 leading-relaxed flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="max-w-3xl">
            <strong>Legal Disclaimer:</strong> LexDirectory is an informational attorney directory and search platform. LexDirectory is not a law firm, does not provide legal advice, and does not participate in legal representations. Transmission of inquiry does not form an attorney-client relationship until conflict clearance and formal retainer agreement are concluded.
          </p>
          <div className="whitespace-nowrap font-mono">
            © 2026 LexDirectory. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
