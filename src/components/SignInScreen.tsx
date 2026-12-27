import React from 'react';
import { UserCheck, Briefcase, ArrowRight, ShieldCheck } from 'lucide-react';
import likavLogoImg from '../assets/likav_logo.jpg';

export type UserRole = 'lawyer' | 'client';

interface SignInScreenProps {
  onSelectRole: (role: UserRole) => void;
}

export const SignInScreen: React.FC<SignInScreenProps> = ({ onSelectRole }) => {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center px-4 py-12 font-sans selection:bg-white selection:text-black relative overflow-hidden">
      {/* Subtle architectural dot grid matching HomeTab */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl w-full space-y-10">
        {/* Brand Header */}
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto rounded-2xl overflow-hidden border border-white/20 bg-black p-1.5 shadow-2xl">
            <img
              src={likavLogoImg}
              alt="Likav Logo"
              className="w-full h-full object-contain filter contrast-125"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[11px] font-mono tracking-wider uppercase text-white/80">
            <ShieldCheck className="w-3.5 h-3.5 text-white" />
            <span>Likav Legal Network · Role Access</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
            Sign In to Likav
          </h1>
          <p className="text-xs sm:text-sm text-white/60 max-w-xl mx-auto leading-relaxed">
            Select how you want to continue to access tools tailored specifically for advocates or clients.
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sign in As a Lawyer */}
          <div className="p-8 rounded-3xl bg-[#0c0c0c] border border-white/20 hover:border-white/45 transition-all flex flex-col justify-between space-y-6 shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
                  <UserCheck className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                  ADVOCATE PORTAL
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-white">
                  Sign in as a Lawyer
                </h2>
                <p className="text-xs text-white/65 mt-2 leading-relaxed">
                  For practicing advocates &amp; senior counsel. Register your verified Bar profile, manage incoming client requests, and Accept or Decline pending consultations.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-white/70 pt-2 border-t border-white/10">
                <li>• Register As Lawyer (Advocate Google Form)</li>
                <li>• Lawyer Dashboard (Pending Client Approvals)</li>
                <li>• Judicial Benches, Charges &amp; Legal Vault</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectRole('lawyer')}
              className="w-full py-3.5 px-5 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Sign in As a Lawyer</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Sign in As a Client */}
          <div className="p-8 rounded-3xl bg-[#0c0c0c] border border-white/20 hover:border-white/45 transition-all flex flex-col justify-between space-y-6 shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
                  <Briefcase className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                  CLIENT PORTAL
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-white">
                  Sign in as a Client
                </h2>
                <p className="text-xs text-white/65 mt-2 leading-relaxed">
                  For individuals &amp; enterprises seeking legal defense or advisory. Search verified advocates by city and court, submit booking requests, and explore 42 legal specialties.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-white/70 pt-2 border-t border-white/10">
                <li>• Search Your Near Lawyers (City &amp; Court Lookup)</li>
                <li>• Book Your Lawyer (Client Google Form)</li>
                <li>• Standardized ₹2,000/hr Fee Schedule &amp; Corporate Desk</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectRole('client')}
              className="w-full py-3.5 px-5 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Sign in As a Client</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center text-[11px] font-mono text-white/40">
          LIKAV · Sovereign Legal Representation &amp; Advocate Verification
        </div>
      </div>
    </div>
  );
};
