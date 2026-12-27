import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, ShieldCheck, Send } from 'lucide-react';

export const ContactUsTab: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <div className="space-y-10 pb-20">
      <div>
        <span className="text-xs font-mono uppercase tracking-widest text-white/50">
          Inquiries &amp; Legal Network Relations
        </span>
        <h2 className="text-3xl font-serif font-bold text-white tracking-tight mt-1">
          Contact Us
        </h2>
        <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-2xl">
          Direct communication channels with the Likav executive office, advocate network registry, and client intake coordinators.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info & Office Hubs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-7 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-6">
            <h3 className="font-serif font-bold text-lg text-white">Likav Executive Headquarters</h3>

            <div className="space-y-4 text-xs text-white/70">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Central Administrative Chamber:</strong>
                  <span>Barakhamba Road, Connaught Place, New Delhi 110001, India</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Official Electronic Correspondence:</strong>
                  <span className="font-mono">intake@likav.org</span>
                  <br />
                  <span className="font-mono">founder@likav.org</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Priority Legal Helpline:</strong>
                  <span className="font-mono">+91 (011) 4920-5500 / Toll Free: 1800-891-LIKV</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-white/50">
              <ShieldCheck className="w-4 h-4 text-white" />
              <span>Privileged communication protocols enforced</span>
            </div>
          </div>

          {/* Regional Court Liaison Desks */}
          <div className="p-6 rounded-2xl bg-black border border-white/10 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-white/60">
              Jurisdictional Liaison Centers
            </h4>
            <div className="grid grid-cols-2 gap-3 text-xs text-white/60">
              <div>
                <strong className="text-white block">New Delhi</strong>
                <span>Supreme Court &amp; High Court Annex</span>
              </div>
              <div>
                <strong className="text-white block">Mumbai</strong>
                <span>Fort &amp; Bombay High Court Registry</span>
              </div>
              <div>
                <strong className="text-white block">Bengaluru</strong>
                <span>Karnataka High Court &amp; NCLT Bench</span>
              </div>
              <div>
                <strong className="text-white block">Chandigarh</strong>
                <span>Punjab &amp; Haryana High Court Desk</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="p-8 rounded-2xl bg-[#0c0c0c] border border-white/15">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-white text-black flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white">
                  Message Transmitted Successfully
                </h3>
                <p className="text-xs text-white/60 max-w-md mx-auto leading-relaxed">
                  Your communication has been securely logged with the Likav Secretariat. An intake representative will respond within 4 business hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="px-5 py-2 text-xs font-semibold bg-white text-black rounded-xl hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif font-bold text-lg text-white mb-2">
                  Direct Inquiries &amp; Institutional Registry
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1">
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Adv. Rajesh Sharma or Priya Sen"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@domain.com"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/70 mb-1">
                    Nature of Inquiry / Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Institutional Partnership, Advocate Verification, Corporate Retainer"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/70 mb-1">
                    Detailed Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details regarding your requirement, court jurisdiction, or institutional inquiry..."
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 text-xs font-bold bg-white text-black rounded-xl hover:bg-neutral-200 transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Secure Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
