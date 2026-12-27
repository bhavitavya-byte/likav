import React from 'react';
import { ClientGoogleForm } from './ClientGoogleForm';

interface BookYourLawyerTabProps {
  preselectedSpecialty?: string;
  preselectedLawyerId?: string;
}

export const BookYourLawyerTab: React.FC<BookYourLawyerTabProps> = ({
  preselectedSpecialty,
  preselectedLawyerId,
}) => {
  return (
    <div className="space-y-6">
      <div className="max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase tracking-widest text-white/50">
          Client Legal Intake Protocol
        </span>
        <h2 className="text-3xl font-serif font-bold text-white tracking-tight mt-1">
          Book Your Lawyer · Client Google Form
        </h2>
        <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-2xl leading-relaxed">
          Select a verified advocate registered on Likav and submit your legal dispute or advisory request below. Every request starts as PENDING until accepted by the advocate.
        </p>
      </div>

      <ClientGoogleForm
        preselectedSpecialty={preselectedSpecialty}
        preselectedLawyerId={preselectedLawyerId}
      />
    </div>
  );
};
