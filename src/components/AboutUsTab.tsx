import React from 'react';
import { AboutSubTab } from './LikavSidebar';
import { Shield, Award, Users, User, Quote, Sparkles, Target, Landmark } from 'lucide-react';

interface AboutUsTabProps {
  subTab: AboutSubTab;
  onSelectSubTab: (subTab: AboutSubTab) => void;
}

export const AboutUsTab: React.FC<AboutUsTabProps> = ({ subTab, onSelectSubTab }) => {
  return (
    <div className="space-y-10 pb-20">
      {/* Sub-tab Navigation Switcher */}
      <div className="flex items-center justify-between border-b border-white/15 pb-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-white/50">
            Likav Leadership
          </span>
          <h2 className="text-3xl font-serif font-bold text-white tracking-tight mt-1">
            About Us
          </h2>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-[#111] border border-white/15 rounded-xl">
          <button
            onClick={() => onSelectSubTab('founder')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              subTab === 'founder'
                ? 'bg-white text-black font-semibold'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Founder Desk
          </button>
          <button
            onClick={() => onSelectSubTab('team')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              subTab === 'team'
                ? 'bg-white text-black font-semibold'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Team Members
          </button>
        </div>
      </div>

      {/* Sub-tab 1: Founder Desk */}
      {subTab === 'founder' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* Founder Hero Card */}
          <div className="p-8 sm:p-12 rounded-3xl bg-[#0c0c0c] border border-white/20 relative overflow-hidden">
            <div className="relative z-10 max-w-3xl space-y-6">
              <div className="flex items-center gap-2 text-xs text-white/50 font-mono tracking-widest uppercase">
                <Landmark className="w-4 h-4 text-white" />
                <span>Executive Office & Directorate</span>
              </div>

              <div>
                <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                  Bhavitavya Singh
                </h3>
                <div className="text-xs text-white/60 font-mono mt-1">
                  Founder, Chief Technology Officer (CTO) &amp; Chairman
                </div>
              </div>

              {/* Exact 80-Word Vision */}
              <div className="p-6 sm:p-8 rounded-2xl bg-black border border-white/15 relative">
                <Quote className="w-8 h-8 text-white/20 absolute right-4 top-4" />
                <div className="text-xs font-mono uppercase tracking-widest text-white/40 mb-3">
                  The Founder's Vision
                </div>
                <blockquote className="text-base sm:text-lg font-serif italic text-white/90 leading-relaxed">
                  "At Likav, our vision is to democratize institutional-grade legal representation across every tier of society and enterprise. The legal ecosystem has long been fragmented, opaque, and prohibitive for those who need it most. By fusing rigorous advocate vetting, technological precision, and absolute process integrity across all 42 legal disciplines, Likav transforms the justice pipeline into a transparent, merit-driven system. We empower citizens and businesses with sovereign legal defense, uncompromising ethics, and swift, verified access to justice."
                </blockquote>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/50 font-mono">
                  <span>Official Doctrine</span>
                  <span>Bhavitavya Singh · Likav</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pillars of the Founder's Charter */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#080808] border border-white/10 space-y-3">
              <Target className="w-5 h-5 text-white" />
              <h4 className="font-serif font-bold text-white text-base">Eradicating Asymmetry</h4>
              <p className="text-xs text-white/60 leading-relaxed">
                Ending the information divide where citizens and enterprises struggle to identify qualified counsel for nuanced court benches.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#080808] border border-white/10 space-y-3">
              <Shield className="w-5 h-5 text-white" />
              <h4 className="font-serif font-bold text-white text-base">Process Sovereign</h4>
              <p className="text-xs text-white/60 leading-relaxed">
                Replacing chaotic referrals with a verified, automated intake and bar credential audit framework across all High Courts.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#080808] border border-white/10 space-y-3">
              <Award className="w-5 h-5 text-white" />
              <h4 className="font-serif font-bold text-white text-base">Merit-Driven Advocacy</h4>
              <p className="text-xs text-white/60 leading-relaxed">
                Connecting clients strictly based on demonstrated competence and court experience, not speculative marketing claims.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Sub-tab 2: Team Members */}
      {subTab === 'team' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          <div>
            <h3 className="text-2xl font-serif font-bold text-white">Executive Leadership Team</h3>
            <p className="text-xs text-white/60 mt-1">
              Guiding Likav's operations, technology architecture, strategic growth, and fiduciary governance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1. Gauransh - CEO */}
            <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-4 hover:border-white/35 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-white text-black font-serif font-bold text-xl flex items-center justify-center">
                G
              </div>
              <div>
                <h4 className="text-lg font-serif font-bold text-white">Gauransh</h4>
                <div className="text-xs font-mono text-white/60 mt-0.5">Chief Executive Officer (CEO)</div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                Directs organizational strategy, multi-jurisdictional expansion, institutional legal partnerships, and executive operations.
              </p>
            </div>

            {/* 2. Nimish - Co-Founder */}
            <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-4 hover:border-white/35 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-white text-black font-serif font-bold text-xl flex items-center justify-center">
                N
              </div>
              <div>
                <h4 className="text-lg font-serif font-bold text-white">Nimish</h4>
                <div className="text-xs font-mono text-white/60 mt-0.5">Co-Founder</div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                Co-architect of the Likav platform, heading stakeholder engagement, Bar Council alignments, and legal network relations.
              </p>
            </div>

            {/* 3. Itishri - CMO */}
            <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-4 hover:border-white/35 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-white text-black font-serif font-bold text-xl flex items-center justify-center">
                I
              </div>
              <div>
                <h4 className="text-lg font-serif font-bold text-white">Itishri</h4>
                <div className="text-xs font-mono text-white/60 mt-0.5">Chief Marketing Officer (CMO)</div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                Leads brand positioning, public education on legal rights, multi-lingual outreach across 22 languages, and client communications.
              </p>
            </div>

            {/* 4. Sambhav - CFO */}
            <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-4 hover:border-white/35 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-white text-black font-serif font-bold text-xl flex items-center justify-center">
                S
              </div>
              <div>
                <h4 className="text-lg font-serif font-bold text-white">Sambhav</h4>
                <div className="text-xs font-mono text-white/60 mt-0.5">Chief Financial Officer (CFO)</div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                Manages institutional treasury, escrow trust account architectures, fee transparency compliance, and financial sustainability.
              </p>
            </div>

            {/* 5. Bhavitavya - CTO & Chairman */}
            <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/30 space-y-4 hover:border-white transition-all sm:col-span-2 lg:col-span-1">
              <div className="w-14 h-14 rounded-2xl bg-white text-black font-serif font-bold text-xl flex items-center justify-center">
                B
              </div>
              <div>
                <h4 className="text-lg font-serif font-bold text-white">Bhavitavya Singh</h4>
                <div className="text-xs font-mono text-white/60 mt-0.5">Chief Technology Officer (CTO) &amp; Chairman</div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                Guides foundational board governance, the 42-discipline legal routing engine, cryptographic case security, and platform technology.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
