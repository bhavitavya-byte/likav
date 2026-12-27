import React from 'react';
import { LawyerGoogleForm } from './LawyerGoogleForm';

interface BookAsLawyerTabProps {
  onOpenDashboard?: () => void;
}

export const BookAsLawyerTab: React.FC<BookAsLawyerTabProps> = ({ onOpenDashboard }) => {
  return (
    <div className="space-y-6">
      <div className="max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase tracking-widest text-white/50">
          Advocate Credentialing &amp; Panel Registry
        </span>
        <h2 className="text-3xl font-serif font-bold text-white tracking-tight mt-1">
          Register As Lawyer · Advocate Google Form
        </h2>
        <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-2xl leading-relaxed">
          Official enrollment Google Form for practicing advocates and senior counsel. Registered profiles are stored in the Likav database and become immediately searchable by city and court.
        </p>
      </div>

      <LawyerGoogleForm onOpenDashboard={onOpenDashboard} />
    </div>
  );
};
