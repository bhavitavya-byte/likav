import React, { useState } from 'react';
import { HelpCircle, ChevronDown, BookOpen, ShieldCheck, FileCheck } from 'lucide-react';
import { LanguageOption } from '../data/languages';

interface LegalRightsFaqTabProps {
  currentLanguage: LanguageOption;
}

export const LegalRightsFaqTab: React.FC<LegalRightsFaqTabProps> = ({ currentLanguage }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What should you do immediately upon receiving a police notice or court summons?',
      a: 'Never ignore a statutory summons under Section 41A of the CrPC/BNSS. Immediately contact a criminal defense advocate before providing any recorded statement or handing over digital devices. Likav allows you to request instant emergency counsel to accompany you for investigation briefings.',
    },
    {
      q: 'How does regular bail vs. anticipatory bail operate under Indian criminal jurisprudence?',
      a: 'Anticipatory bail (pre-arrest bail) is sought under Section 438 CrPC / BNSS from the High Court or Sessions Court when you apprehend an arrest in a non-bailable offense. Regular bail is applied for post-arrest after custody has been initiated. Both require clean grounds showing lack of flight risk, cooperation with investigators, and no tampering with evidence.',
    },
    {
      q: 'What is the mandatory statutory timeline for a Cheque Bounce notice (Section 138 NI Act)?',
      a: 'The payee must issue a formal demand notice in writing to the drawer within 30 days of receiving the bank memo of dishonour. The drawer is given 15 days from notice receipt to pay. If they fail, a criminal complaint must be instituted in the magistrate court within 1 month thereafter.',
    },
    {
      q: 'Why are all advocate consultations capped at ₹2,000 on Likav?',
      a: 'As a newly launched platform founded by Bhavitavya Singh, Likav is committed to ending informational and financial asymmetry in legal representation. We instituted a standardized introductory fee of ₹2,000 per hour across all 42 specialties to ensure citizens and startups can access verified High Court and Supreme Court advocates without fear of arbitrary fees.',
    },
    {
      q: 'How does Likav guarantee "No Fake Lawyers"?',
      a: 'Unlike unmoderated directories, Likav does not sell ad placements. Advocates cannot create unverified public profiles. Every enrolled lawyer must submit their State Bar Council Enrollment certificate, Certificate of Practice (AIBE), and verified court appearance track records, which are checked prior to case matching.',
    },
  ];

  return (
    <div className="space-y-8 pb-20">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[11px] font-mono tracking-wider uppercase text-white/80 mb-2">
          <BookOpen className="w-3.5 h-3.5 text-white" />
          <span>Citizen Jurisprudence Empowerment</span>
        </div>
        <h2 className="text-3xl font-serif font-bold text-white tracking-tight">
          Legal Rights &amp; FAQ Hub
        </h2>
        <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-2xl leading-relaxed">
          Critical statutory rights, procedural guidance, and answers to common legal situations across India's justice framework.
        </p>
      </div>

      <div className="max-w-3xl space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="rounded-2xl border border-white/15 bg-[#0c0c0c] overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
              >
                <span className="font-serif font-semibold text-sm sm:text-base text-white">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-white/60 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/10 animate-in fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
