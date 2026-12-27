import React, { useState } from 'react';
import { HeartHandshake, ShieldCheck, CheckCircle2, Scale } from 'lucide-react';

export const ProBonoTab: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    applicantName: '',
    phone: '',
    email: '',
    incomeCategory: 'Below ₹2,50,000 / Annual (BPL / Marginalized)',
    legalIssue: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.applicantName && formData.phone && formData.legalIssue) {
      setSubmitted(true);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[11px] font-mono tracking-wider uppercase text-white/80 mb-2">
          <HeartHandshake className="w-3.5 h-3.5 text-white" />
          <span>Social Justice &amp; Equal Access to Court</span>
        </div>
        <h2 className="text-3xl font-serif font-bold text-white tracking-tight">
          Pro Bono &amp; Legal Aid Desk
        </h2>
        <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-2xl leading-relaxed">
          In keeping with Founder Bhavitavya Singh’s vision to democratize justice, Likav coordinates verified pro bono defense for underprivileged citizens, senior citizens, and public interest causes.
        </p>
      </div>

      <div className="max-w-2xl p-8 rounded-3xl bg-[#0c0c0c] border border-white/20 shadow-2xl">
        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-white text-black flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-white">
              Legal Aid Request Enrolled
            </h3>
            <p className="text-xs text-white/60 max-w-md mx-auto leading-relaxed">
              Your application has been submitted to the Likav Pro Bono Standing Committee. An empanelled advocate will be assigned to review your case merits without any professional fee.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({ applicantName: '', phone: '', email: '', incomeCategory: '', legalIssue: '' });
              }}
              className="px-5 py-2 text-xs font-semibold bg-white text-black rounded-xl hover:bg-neutral-200 transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="p-3.5 rounded-xl bg-black border border-white/10 flex items-center gap-2 text-xs text-white/70">
              <Scale className="w-4 h-4 text-white" />
              <span>Free legal aid aligned with Article 39A of the Constitution of India</span>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/80 mb-1">
                Applicant Legal Name *
              </label>
              <input
                type="text"
                required
                value={formData.applicantName}
                onChange={(e) => setFormData({ ...formData, applicantName: e.target.value })}
                placeholder="Full name"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white focus:outline-none focus:border-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-white/80 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-white/80 mb-1">
                  Email (if available)
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@email.com"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white focus:outline-none focus:border-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/80 mb-1">
                Eligibility / Category *
              </label>
              <select
                value={formData.incomeCategory}
                onChange={(e) => setFormData({ ...formData, incomeCategory: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white focus:outline-none focus:border-white"
              >
                <option value="Below ₹2,50,000 / Annual (BPL / Marginalized)">Below ₹2,50,000 / Annual (BPL / Marginalized)</option>
                <option value="Senior Citizen (Age 60+ in need of protection)">Senior Citizen (Age 60+ in need of protection)</option>
                <option value="Women / Child Domestic or Maintenance Relief">Women / Child Domestic or Maintenance Relief</option>
                <option value="Under-trial Custody without Representation">Under-trial Custody without Representation</option>
                <option value="Environmental or Public Interest Cause">Environmental or Public Interest Cause</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/80 mb-1">
                Summary of Dispute / Legal Assistance Needed *
              </label>
              <textarea
                rows={4}
                required
                value={formData.legalIssue}
                onChange={(e) => setFormData({ ...formData, legalIssue: e.target.value })}
                placeholder="State the facts of your case, the court involved, and why pro bono legal representation is requested..."
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white focus:outline-none focus:border-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              Submit Pro Bono Legal Aid Application
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
