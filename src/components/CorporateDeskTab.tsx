import React from 'react';
import { Briefcase, Building, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

interface CorporateDeskTabProps {
  onDirectIntake: () => void;
}

export const CorporateDeskTab: React.FC<CorporateDeskTabProps> = ({ onDirectIntake }) => {
  const tiers = [
    {
      name: 'Startup Foundation Retainer',
      price: '₹18,000 / month',
      description: 'Ideal for seed and Series A startups requiring routine contract drafting, IP assignments, and basic regulatory filings.',
      features: [
        'Vetting of up to 10 commercial contracts/month',
        'Founder equity vesting & SHA guidance',
        'Employee stock option (ESOP) structuring',
        'Direct SLA response within 6 hours',
        'Trademark & copyright portfolio audit',
      ],
    },
    {
      name: 'Growth & Enterprise General Counsel',
      price: '₹45,000 / month',
      description: 'Comprehensive fractional general counsel for scaled businesses facing regular commercial negotiations and compliance scrutiny.',
      features: [
        'Unlimited master service & vendor contract vetting',
        'NCLT & IBC dispute defense management',
        'Data privacy (DPDP Act) & cyber governance review',
        'Dedicated senior corporate counsel on call',
        'Board governance & secretarial audit oversight',
      ],
      popular: true,
    },
    {
      name: 'M&A & Deal Advisory Retainer',
      price: '₹95,000 / transaction',
      description: 'End-to-end legal diligence and structuring for venture rounds, secondary buyouts, asset acquisitions, and CCI clearances.',
      features: [
        'Complete red-flag legal due diligence dossier',
        'Drafting definitive Share Purchase & Shareholders Agreements',
        'FDI / FEMA compliance and RBI reporting filings',
        'Antitrust & Competition Commission pre-merger review',
        'Escrow closing & post-merger integration counsel',
      ],
    },
  ];

  return (
    <div className="space-y-10 pb-20">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[11px] font-mono tracking-wider uppercase text-white/80 mb-2">
          <Building className="w-3.5 h-3.5 text-white" />
          <span>Institutional Corporate Advisory</span>
        </div>
        <h2 className="text-3xl font-serif font-bold text-white tracking-tight">
          Corporate &amp; Startup Retainer Desk
        </h2>
        <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-2xl leading-relaxed">
          Fractional General Counsel (FGC) and dedicated legal retainers for Indian founders, MSMEs, and multinational subsidiaries.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiers.map((tier, i) => (
          <div
            key={i}
            className={`p-7 rounded-3xl border flex flex-col justify-between transition-all ${
              tier.popular
                ? 'bg-gradient-to-b from-[#161616] to-[#0c0c0c] border-white/40 shadow-xl'
                : 'bg-[#0c0c0c] border-white/15 hover:border-white/30'
            }`}
          >
            <div className="space-y-4">
              {tier.popular && (
                <span className="px-3 py-1 rounded-full bg-white text-black text-[10px] font-mono font-bold uppercase tracking-wider inline-block">
                  Most Retained
                </span>
              )}
              <h3 className="font-serif font-bold text-xl text-white">{tier.name}</h3>
              <div className="text-2xl font-mono font-bold text-white">{tier.price}</div>
              <p className="text-xs text-white/60 leading-relaxed">{tier.description}</p>

              <div className="pt-4 border-t border-white/10 space-y-2.5 text-xs text-white/80">
                {tier.features.map((f, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10">
              <button
                onClick={onDirectIntake}
                className="w-full py-2.5 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Engage Corporate Counsel</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
