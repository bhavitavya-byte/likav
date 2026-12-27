import React, { useState } from 'react';
import { Landmark, Scale, ExternalLink, ShieldCheck, Search, ChevronRight } from 'lucide-react';

export const JudicialBenchesTab: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'apex' | 'high' | 'tribunal'>('all');

  const benches = [
    {
      name: 'Supreme Court of India',
      type: 'apex',
      location: 'Tilak Marg, New Delhi',
      jurisdiction: 'Apex Court of the Republic of India; Constitutional Writs (Art. 32), Special Leave Petitions (Art. 136), Appellate & Original Jurisdictions',
      keyJurisdictions: 'Nationwide (Final Court of Appeal)',
      filingCode: 'SCI-DELHI',
    },
    {
      name: 'High Court of Delhi',
      type: 'high',
      location: 'Sher Shah Road, New Delhi',
      jurisdiction: 'Original civil jurisdiction for Delhi NCT; Appellate authority over District Courts; Writ Jurisdiction (Art. 226)',
      keyJurisdictions: 'NCT of Delhi',
      filingCode: 'DHC-DELHI',
    },
    {
      name: 'Bombay High Court',
      type: 'high',
      location: 'Fort, Mumbai (Benches at Nagpur, Aurangabad & Goa)',
      jurisdiction: 'Original and Appellate jurisdiction over Maharashtra, Goa, Daman & Diu, and Dadra & Nagar Haveli',
      keyJurisdictions: 'Western Commercial Hub',
      filingCode: 'BHC-MUMBAI',
    },
    {
      name: 'Karnataka High Court',
      type: 'high',
      location: 'Attara Kacheri, Bengaluru (Benches at Dharwad & Kalaburagi)',
      jurisdiction: 'High Court jurisdiction over tech capital, IT litigation, intellectual property, state administrative appeals',
      keyJurisdictions: 'State of Karnataka',
      filingCode: 'KHC-BLR',
    },
    {
      name: 'National Company Law Tribunal (NCLT / NCLAT)',
      type: 'tribunal',
      location: 'Principal Bench, New Delhi (15 Benches across India)',
      jurisdiction: 'Corporate restructuring, Insolvency and Bankruptcy Code (IBC 2016), Oppression and Mismanagement suits, Companies Act 2013',
      keyJurisdictions: 'All Indian Corporate Entities',
      filingCode: 'NCLT-IBC',
    },
    {
      name: 'National Green Tribunal (NGT)',
      type: 'tribunal',
      location: 'Principal Bench, New Delhi (Zonal Benches at Bhopal, Pune, Kolkata, Chennai)',
      jurisdiction: 'Environmental protection, conservation of forests, ecological remedies, National Green Tribunal Act 2010',
      keyJurisdictions: 'Environmental Law Nationwide',
      filingCode: 'NGT-ENV',
    },
    {
      name: 'Income Tax Appellate Tribunal (ITAT)',
      type: 'tribunal',
      location: 'Benches at Mumbai, Delhi, Kolkata, Chennai, Hyderabad, Ahmedabad',
      jurisdiction: 'Final fact-finding authority under the Income Tax Act, 1961; Transfer pricing and corporate taxation',
      keyJurisdictions: 'All Revenue Circles',
      filingCode: 'ITAT-REV',
    },
    {
      name: 'Calcutta High Court',
      type: 'high',
      location: 'Esplanade Row West, Kolkata (Circuit Bench at Jalpaiguri)',
      jurisdiction: 'Oldest High Court in India; Admiralty and maritime jurisdiction, commercial division, West Bengal & Andaman/Nicobar',
      keyJurisdictions: 'Eastern Jurisdiction & Maritime',
      filingCode: 'CHC-KOL',
    },
  ];

  const filteredBenches = benches.filter(
    (b) => filter === 'all' || b.type === filter
  );

  return (
    <div className="space-y-8 pb-20">
      <div>
        <span className="text-xs font-mono uppercase tracking-widest text-white/50">
          Judicial Hierarchy Directory
        </span>
        <h2 className="text-3xl font-serif font-bold text-white tracking-tight mt-1">
          Judicial Benches &amp; Courts Guide
        </h2>
        <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-2xl leading-relaxed">
          Jurisdictional scopes, registry locations, and filing authorities for apex courts, high courts, and specialized economic tribunals covered by Likav.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 p-1.5 bg-[#0c0c0c] border border-white/15 rounded-xl w-fit">
        <button
          onClick={() => setFilter('all')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            filter === 'all' ? 'bg-white text-black font-semibold' : 'text-white/70 hover:text-white'
          }`}
        >
          All Benches ({benches.length})
        </button>
        <button
          onClick={() => setFilter('apex')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            filter === 'apex' ? 'bg-white text-black font-semibold' : 'text-white/70 hover:text-white'
          }`}
        >
          Apex Court
        </button>
        <button
          onClick={() => setFilter('high')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            filter === 'high' ? 'bg-white text-black font-semibold' : 'text-white/70 hover:text-white'
          }`}
        >
          State High Courts
        </button>
        <button
          onClick={() => setFilter('tribunal')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            filter === 'tribunal' ? 'bg-white text-black font-semibold' : 'text-white/70 hover:text-white'
          }`}
        >
          Tribunals (NCLT / NGT / ITAT)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredBenches.map((court, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 hover:border-white/30 transition-all space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-white/50 mb-1 font-mono">
                <span>{court.filingCode}</span>
                <span className="uppercase">{court.type}</span>
              </div>
              <h3 className="font-serif font-bold text-lg text-white">{court.name}</h3>
              <div className="text-xs text-white/70 mt-1">{court.location}</div>
              <p className="text-xs text-white/60 leading-relaxed mt-3">
                {court.jurisdiction}
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
              <span>Jurisdiction: <strong className="text-white">{court.keyJurisdictions}</strong></span>
              <span className="font-mono text-emerald-400">LIKAV ENROLLED</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
