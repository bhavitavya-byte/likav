import React, { useState } from 'react';
import { FileText, Download, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

export const DocumentVaultTab: React.FC = () => {
  const [downloadedDoc, setDownloadedDoc] = useState<string | null>(null);

  const documents = [
    {
      id: 'doc-138',
      title: 'Statutory Demand Notice under Section 138 NI Act',
      category: 'Banking & Cheque Bounce',
      summary: 'Formal statutory notice to drawer of dishonoured cheque within 30 days of bank memo, demanding clearance within 15 days.',
      statute: 'Negotiable Instruments Act, 1881',
      fileFormat: 'DOCX / PDF Preview',
    },
    {
      id: 'doc-nda',
      title: 'Mutual Non-Disclosure Agreement (NDA) - Institutional Form',
      category: 'Corporate & Technology',
      summary: 'Comprehensive dual-party trade secret and proprietary technology protection agreement under Indian Contract Act.',
      statute: 'Indian Contract Act, 1872',
      fileFormat: 'DOCX / PDF Preview',
    },
    {
      id: 'doc-rti',
      title: 'Right to Information (RTI) Application Template',
      category: 'Public Law & Administrative',
      summary: 'Standard statutory format for seeking records and notifications from Central and State Public Information Officers.',
      statute: 'Right to Information Act, 2005',
      fileFormat: 'DOCX / PDF Preview',
    },
    {
      id: 'doc-consumer',
      title: 'Consumer Legal Notice for Deficient Goods & Services',
      category: 'Consumer Protection',
      summary: 'Pre-litigation demand letter to corporate vendors and manufacturers prior to filing in District Consumer Forum.',
      statute: 'Consumer Protection Act, 2019',
      fileFormat: 'DOCX / PDF Preview',
    },
    {
      id: 'doc-poa',
      title: 'Special Power of Attorney (Court Appearance & Conveyancing)',
      category: 'Litigation & Real Estate',
      summary: 'Formal registered authorization empowering counsel or family representative for court filings and property conveyance.',
      statute: 'Powers of Attorney Act, 1882',
      fileFormat: 'DOCX / PDF Preview',
    },
    {
      id: 'doc-employment',
      title: 'Executive Employment & Non-Solicitation Agreement',
      category: 'Labor & Employment',
      summary: 'Institutional appointment letter with IP assignment, non-solicitation, and confidential information covenants.',
      statute: 'Contract Law & IP Regulations',
      fileFormat: 'DOCX / PDF Preview',
    },
  ];

  const handleDownload = (docTitle: string) => {
    setDownloadedDoc(docTitle);
    setTimeout(() => setDownloadedDoc(null), 3000);
  };

  return (
    <div className="space-y-8 pb-20">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[11px] font-mono tracking-wider uppercase text-white/80 mb-2">
          <FileText className="w-3.5 h-3.5 text-white" />
          <span>Vetted Legal Templates &amp; Drafts</span>
        </div>
        <h2 className="text-3xl font-serif font-bold text-white tracking-tight">
          Legal Document Vault
        </h2>
        <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-2xl leading-relaxed">
          Statutorily verified legal notices, agreements, and pleadings formatted by Likav's senior drafting counsel for immediate citizen and enterprise use.
        </p>
      </div>

      {downloadedDoc && (
        <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-xs flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Vetted draft for "{downloadedDoc}" generated and ready.</span>
          </div>
          <span className="font-mono text-[10px]">VERIFIED FORMAT</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 hover:border-white/30 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-white/50 mb-2 font-mono">
                <span>{doc.category}</span>
                <span className="text-white/40">{doc.fileFormat}</span>
              </div>
              <h3 className="font-serif font-bold text-base text-white">{doc.title}</h3>
              <p className="text-xs text-white/60 leading-relaxed mt-2 line-clamp-3">
                {doc.summary}
              </p>
              <div className="mt-3 text-[11px] text-white/50 font-mono">
                Governing Act: {doc.statute}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 mt-4 flex items-center justify-between">
              <span className="text-xs font-mono text-emerald-400 font-bold">FREE REPO</span>
              <button
                onClick={() => handleDownload(doc.title)}
                className="px-3.5 py-1.5 text-xs font-semibold text-black bg-white rounded-lg hover:bg-neutral-200 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Get Draft</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
