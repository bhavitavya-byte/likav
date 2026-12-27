import React, { useState, useEffect, useMemo } from 'react';
import {
  FileText,
  Upload,
  Clock,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { ALL_42_SPECIALTIES } from '../data/specialties';
import {
  getAllLawyers,
  createBooking,
  Lawyer,
  Booking,
} from '../database';

interface ClientGoogleFormProps {
  preselectedSpecialty?: string;
  preselectedLawyerId?: string;
}

export const ClientGoogleForm: React.FC<ClientGoogleFormProps> = ({
  preselectedSpecialty,
  preselectedLawyerId,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);
  const [assignedLawyer, setAssignedLawyer] = useState<Lawyer | null>(null);
  const [useCustomEmbed, setUseCustomEmbed] = useState(false);
  const [customFormUrl, setCustomFormUrl] = useState('');
  const [savedEmbedUrl, setSavedEmbedUrl] = useState('');

  // Load real verified lawyers from relational database
  const [allLawyers, setAllLawyers] = useState<Lawyer[]>([]);
  const [cityFilter, setCityFilter] = useState('');
  const [selectedLawyerId, setSelectedLawyerId] = useState(preselectedLawyerId || '');

  useEffect(() => {
    const loaded = getAllLawyers();
    setAllLawyers(loaded);
    if (preselectedLawyerId && loaded.some((l) => l.id === preselectedLawyerId)) {
      setSelectedLawyerId(preselectedLawyerId);
      const match = loaded.find((l) => l.id === preselectedLawyerId);
      if (match) {
        setSpecialty(match.specialization);
      }
    } else if (loaded.length > 0 && !selectedLawyerId) {
      setSelectedLawyerId(loaded[0].id);
    }
  }, [preselectedLawyerId]);

  const filteredLawyers = useMemo(() => {
    const q = cityFilter.trim().toLowerCase();
    if (!q) return allLawyers;
    return allLawyers.filter((l) => l.city === q);
  }, [allLawyers, cityFilter]);

  useEffect(() => {
    if (filteredLawyers.length === 0) {
      setSelectedLawyerId('');
    } else if (!filteredLawyers.some((l) => l.id === selectedLawyerId)) {
      setSelectedLawyerId(filteredLawyers[0].id);
    }
  }, [filteredLawyers, selectedLawyerId]);

  // Form Field States
  const [email, setEmail] = useState('');
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [targetCourt, setTargetCourt] = useState('Supreme Court of India (New Delhi)');
  const [specialty, setSpecialty] = useState(preselectedSpecialty || 'Corporate Lawyer');
  const [urgency, setUrgency] = useState('Standard (This Week)');
  const [consultationMode, setConsultationMode] = useState('Confidential Video Briefing');
  const [caseDescription, setCaseDescription] = useState('');
  const [hasActiveCourtDate, setHasActiveCourtDate] = useState('No, pre-litigation / advisory');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [agreedToStandardFee, setAgreedToStandardFee] = useState(false);

  // Errors state
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!selectedLawyerId || filteredLawyers.length === 0) {
      newErrors.selectedLawyerId = 'No verified lawyers found in this city yet';
    }
    if (!email.trim() || !email.includes('@')) {
      newErrors.email = 'This is a required question. Please enter a valid email address.';
    }
    if (!clientName.trim()) {
      newErrors.clientName = 'This is a required question. Enter client or company name.';
    }
    if (!phone.trim()) {
      newErrors.phone = 'This is a required question. Enter phone number.';
    }
    if (!preferredDate) {
      newErrors.preferredDate = 'Please select your preferred consultation date.';
    }
    if (!caseDescription.trim() || caseDescription.length < 20) {
      newErrors.caseDescription = 'Please provide at least 20 characters describing the case facts.';
    }
    if (!agreedToStandardFee) {
      newErrors.agreedToStandardFee = 'You must confirm acceptance of the consultation fee policy.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      try {
        const result = createBooking({
          lawyer_id: selectedLawyerId,
          client_name: clientName,
          client_phone: phone,
          client_email: email,
          case_summary: caseDescription,
          preferred_date: preferredDate,
          city: cityFilter.trim().toLowerCase() || undefined,
          court_name: targetCourt,
          specialization: specialty,
          urgency,
          consultation_mode: consultationMode,
        });
        setCreatedBooking(result.booking);
        setAssignedLawyer(result.lawyer);
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        setErrors({
          selectedLawyerId:
            err instanceof Error ? err.message : 'Unable to submit booking without a verified lawyer.',
        });
      }
    }
  };

  const handleClear = () => {
    setEmail('');
    setClientName('');
    setPhone('');
    setCaseDescription('');
    setUploadedFileName('');
    setAgreedToStandardFee(false);
    setErrors({});
  };

  const handleFileUploadMock = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
    }
  };

  const handleSaveEmbed = () => {
    if (customFormUrl.trim()) {
      let cleanUrl = customFormUrl.trim();
      if (!cleanUrl.includes('embedded=true') && cleanUrl.includes('forms/d/e/')) {
        cleanUrl = cleanUrl.includes('?') ? `${cleanUrl}&embedded=true` : `${cleanUrl}?embedded=true`;
      }
      setSavedEmbedUrl(cleanUrl);
    }
  };

  const canSubmitBooking = filteredLawyers.length > 0 && Boolean(selectedLawyerId);

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-20 font-sans">
      {/* Top Controls: Google Form Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#0c0c0c] border border-white/15 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="font-medium text-white">Google Form Format: Client Case Intake</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setUseCustomEmbed(false)}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              !useCustomEmbed ? 'bg-white text-black font-semibold' : 'text-white/70 hover:text-white'
            }`}
          >
            Google Form (Built-in)
          </button>
          <button
            type="button"
            onClick={() => setUseCustomEmbed(true)}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              useCustomEmbed ? 'bg-white text-black font-semibold' : 'text-white/70 hover:text-white'
            }`}
          >
            Embed Custom Link
          </button>
        </div>
      </div>

      {/* Embed Custom Google Form View */}
      {useCustomEmbed ? (
        <div className="rounded-2xl border border-white/20 bg-[#0c0c0c] p-6 space-y-4">
          <h3 className="text-lg font-serif font-bold text-white">
            Embed Your Google Form (Client Intake)
          </h3>
          <p className="text-xs text-white/60 leading-relaxed">
            If you created a Google Form on Google Drive (<code className="text-white/80">docs.google.com/forms/...</code>), paste its link below to display it live.
          </p>

          <div className="flex gap-2">
            <input
              type="url"
              value={customFormUrl}
              onChange={(e) => setCustomFormUrl(e.target.value)}
              placeholder="https://docs.google.com/forms/d/e/.../viewform?embedded=true"
              className="flex-1 px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
            />
            <button
              onClick={handleSaveEmbed}
              className="px-5 py-2.5 text-xs font-bold bg-white text-black rounded-xl hover:bg-neutral-200 cursor-pointer"
            >
              Load Form
            </button>
          </div>

          {savedEmbedUrl ? (
            <div className="mt-4 rounded-xl overflow-hidden border border-white/20 bg-white">
              <iframe
                src={savedEmbedUrl}
                width="100%"
                height="900"
                frameBorder="0"
                title="Client Google Form Embed"
              >
                Loading Google Form…
              </iframe>
            </div>
          ) : (
            <div className="p-8 border border-dashed border-white/20 rounded-xl text-center text-xs text-white/50">
              No custom Google Form URL loaded yet. Paste your link above or switch back to the built-in Google Form.
            </div>
          )}
        </div>
      ) : (
        /* Built-in Large Authentic Google Form for Clients */
        <div className="space-y-4">
          {submitted && createdBooking ? (
            /* Pending Booking Confirmation Card (Never auto-confirmed) */
            <div className="rounded-2xl bg-[#0e0e0e] border border-white/20 shadow-2xl overflow-hidden animate-in fade-in">
              <div className="h-3 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-500" />
              <div className="p-8 sm:p-10 space-y-5 text-left">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 text-black flex items-center justify-center shadow-md">
                  <Clock className="w-6 h-6" />
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                    Booking Request Sent — Waiting for Lawyer Approval
                  </h2>
                  <p className="text-sm text-white/70 mt-2 leading-relaxed">
                    Your booking request has been saved with status <strong className="text-amber-400">PENDING</strong>. The selected advocate must review and accept your request from their Lawyer Dashboard before confirmation.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-black border border-white/15 text-xs space-y-2 font-mono text-white/80">
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Booking Reference ID:</span>
                    <span className="text-white font-bold break-all text-right">{createdBooking.id}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Current Status:</span>
                    <span className="text-amber-400 font-bold">{createdBooking.status}</span>
                  </div>
                  {assignedLawyer && (
                    <>
                      <div className="flex justify-between gap-4">
                        <span className="text-white/50">Requested Advocate:</span>
                        <span className="text-white">{assignedLawyer.full_name}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-white/50">City &amp; Court:</span>
                        <span className="text-white capitalize text-right">
                          {assignedLawyer.city} · {assignedLawyer.court_name}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-white/50">Consultation Fee:</span>
                        <span className="text-white">₹{assignedLawyer.consultation_fee}</span>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Preferred Date:</span>
                    <span className="text-white">{createdBooking.preferred_date}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setCreatedBooking(null);
                      handleClear();
                    }}
                    className="text-white underline hover:opacity-80 cursor-pointer font-medium"
                  >
                    Submit another booking request
                  </button>
                  <span className="text-white/40">·</span>
                  <span className="text-white/60">
                    Your request is now visible in the selected advocate&apos;s <strong className="text-white">Lawyer Dashboard</strong>.
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Form Title Header Card (Google Forms Style) */}
              <div className="rounded-2xl bg-[#0e0e0e] border border-white/20 shadow-xl overflow-hidden">
                <div className="h-3.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-500" />
                <div className="p-6 sm:p-8 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-white/50">
                      LIKAV INSTITUTIONAL INTAKE FORM
                    </span>
                    <span className="text-[11px] font-mono text-emerald-400">
                      Introductory Launch Fee: ₹2,000 / hr
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                    Likav · Client Legal Intake &amp; Advocate Booking Form
                  </h1>

                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Select a verified advocate from the Likav registry and submit your legal dispute or advisory request. All requests start in PENDING status until approved by the advocate.
                  </p>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                    <span className="text-red-400">* Indicates required question</span>
                    <span className="font-mono">Page 1 of 1</span>
                  </div>
                </div>
              </div>

              {/* Question Card 0: Filter City & Select Verified Lawyer from lawyers table */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border space-y-4 transition-all ${
                  errors.selectedLawyerId ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <label className="block text-sm font-medium text-white">
                  Select Verified Advocate <span className="text-red-400">*</span>
                </label>
                <div className="text-[11px] text-white/50">
                  Filter by city (optional) and pick an advocate currently registered in the Likav lawyers table.
                </div>

                <div>
                  <span className="block text-xs text-white/70 mb-1">Filter by City (optional)</span>
                  <input
                    type="text"
                    value={cityFilter}
                    onChange={(e) => setCityFilter(e.target.value)}
                    placeholder="e.g. Lucknow, Bangalore, Delhi (leave blank for all registered cities)"
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                  />
                </div>

                {filteredLawyers.length === 0 ? (
                  <div className="p-4 rounded-xl bg-black border border-white/20 text-xs text-white/80 flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 text-white/70 shrink-0" />
                    <div>
                      <div className="font-semibold text-white">
                        No verified lawyers found in this city yet
                      </div>
                      <div className="text-[11px] text-white/50 mt-0.5">
                        A lawyer must first register in &ldquo;Register As Lawyer&rdquo; before bookings can be submitted.
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <span className="block text-xs text-white/70 mb-1">Verified Advocates Available</span>
                    <select
                      value={selectedLawyerId}
                      onChange={(e) => setSelectedLawyerId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white cursor-pointer"
                    >
                      {filteredLawyers.map((lawyer) => (
                        <option key={lawyer.id} value={lawyer.id} className="bg-black text-white">
                          {lawyer.full_name} · {lawyer.city.toUpperCase()} · {lawyer.court_name} · {lawyer.specialization} (₹{lawyer.consultation_fee})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {errors.selectedLawyerId && (
                  <div className="flex items-center gap-1.5 text-xs text-red-400">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.selectedLawyerId}</span>
                  </div>
                )}
              </div>

              {/* Question Card 1: Email Address */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border transition-all ${
                  errors.email ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <label className="block text-sm font-medium text-white mb-1">
                  Email Address <span className="text-red-400">*</span>
                </label>
                <div className="text-[11px] text-white/50 mb-3">
                  Your booking status updates will be linked to this email.
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                />
                {errors.email && (
                  <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.email}</span>
                  </div>
                )}
              </div>

              {/* Question Card 2: Client Legal Name */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border transition-all ${
                  errors.clientName ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <label className="block text-sm font-medium text-white mb-1">
                  Client Full Legal Name or Enterprise Entity Name <span className="text-red-400">*</span>
                </label>
                <div className="text-[11px] text-white/50 mb-3">
                  Used for checking conflict of interest against opposing parties.
                </div>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Your answer"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                />
                {errors.clientName && (
                  <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.clientName}</span>
                  </div>
                )}
              </div>

              {/* Question Card 3: Contact Phone & Preferred Date */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border space-y-4 transition-all ${
                  errors.phone || errors.preferredDate ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-1">
                      Primary Mobile / WhatsApp Number <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                    />
                    {errors.phone && (
                      <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.phone}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-1">
                      Preferred Consultation Date <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white focus:outline-none focus:border-white"
                    />
                    {errors.preferredDate && (
                      <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.preferredDate}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Question Card 5: Target Court / Forum */}
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-3">
                <label className="block text-sm font-medium text-white">
                  Target Court / Forum for Action <span className="text-red-400">*</span>
                </label>
                <div className="space-y-2 text-xs">
                  {[
                    'Supreme Court of India (New Delhi)',
                    'High Court (State Jurisdiction)',
                    'District & Sessions Court (Local Jurisdiction)',
                    'National Company Law Tribunal (NCLT / NCLAT)',
                    'National Green Tribunal (NGT)',
                    'Debt Recovery Tribunal (DRT) / Appellate (DRAT)',
                    'Consumer Disputes Redressal Commission',
                    'Arbitration / International Dispute Resolution',
                  ].map((court) => (
                    <label key={court} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                      <input
                        type="radio"
                        name="targetCourt"
                        checked={targetCourt === court}
                        onChange={() => setTargetCourt(court)}
                        className="text-white focus:ring-0"
                      />
                      <span className="text-white/80">{court}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Question Card 6: 42 Legal Disciplines Picker */}
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-3">
                <label className="block text-sm font-medium text-white">
                  Required Legal Discipline (All 42 Recognized Specialties) <span className="text-red-400">*</span>
                </label>
                <div className="text-[11px] text-white/50">
                  Select the exact specialist advocate discipline required for your case merits.
                </div>
                <select
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white cursor-pointer"
                >
                  {ALL_42_SPECIALTIES.map((spec) => (
                    <option key={spec.id} value={spec.name} className="bg-black text-white">
                      {spec.name} ({spec.category})
                    </option>
                  ))}
                </select>
              </div>

              {/* Question Card 7: Matter Urgency */}
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-3">
                <label className="block text-sm font-medium text-white">
                  Urgency &amp; Filing Timeline <span className="text-red-400">*</span>
                </label>
                <div className="space-y-2 text-xs">
                  {[
                    'Critical: Within 24 Hours (Bail, Stay Order, Injunction)',
                    'Urgent: Within 48 Hours (Response to Summons or Statutory Notice)',
                    'Standard: This Week (Advisory, Contract Drafting, Pleading)',
                    'Exploratory: Planning litigation / Legal audit',
                  ].map((level) => (
                    <label key={level} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                      <input
                        type="radio"
                        name="urgency"
                        checked={urgency === level}
                        onChange={() => setUrgency(level)}
                        className="text-white focus:ring-0"
                      />
                      <span className="text-white/80">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Question Card 8: Briefing Mode */}
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-3">
                <label className="block text-sm font-medium text-white">
                  Preferred Briefing Mode <span className="text-red-400">*</span>
                </label>
                <div className="space-y-2 text-xs">
                  {[
                    'Confidential Video Briefing (End-to-End Encrypted)',
                    'In-Person Chamber Consultation (Court Complex / Chamber)',
                    'Direct Telephonic Strategy Call',
                  ].map((mode) => (
                    <label key={mode} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                      <input
                        type="radio"
                        name="consultationMode"
                        checked={consultationMode === mode}
                        onChange={() => setConsultationMode(mode)}
                        className="text-white focus:ring-0"
                      />
                      <span className="text-white/80">{mode}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Question Card 9: Facts & Dispute Description */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border transition-all ${
                  errors.caseDescription ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <label className="block text-sm font-medium text-white mb-1">
                  Brief Summary of Facts, Dispute &amp; Opposing Parties <span className="text-red-400">*</span>
                </label>
                <div className="text-[11px] text-white/50 mb-3">
                  Outline dates, agreements involved, opposing parties (for conflict checks), and your core objective.
                </div>
                <textarea
                  rows={4}
                  value={caseDescription}
                  onChange={(e) => setCaseDescription(e.target.value)}
                  placeholder="Your answer"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                />
                {errors.caseDescription && (
                  <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.caseDescription}</span>
                  </div>
                )}
              </div>

              {/* Question Card 10: Active Hearing Date or Statutory Notice */}
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-3">
                <label className="block text-sm font-medium text-white">
                  Does this matter involve an active court hearing date or pending notice? <span className="text-red-400">*</span>
                </label>
                <div className="space-y-2 text-xs">
                  {[
                    'Yes, active court hearing scheduled within 7 days',
                    'Yes, pending reply to legal notice / 30-day statutory period running',
                    'No, pre-litigation / transactional / general advisory',
                  ].map((option) => (
                    <label key={option} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                      <input
                        type="radio"
                        name="activeDate"
                        checked={hasActiveCourtDate === option}
                        onChange={() => setHasActiveCourtDate(option)}
                        className="text-white focus:ring-0"
                      />
                      <span className="text-white/80">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Question Card 11: Document Attachment */}
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-3">
                <label className="block text-sm font-medium text-white">
                  Upload Supporting Legal Documents (Optional)
                </label>
                <div className="text-[11px] text-white/50">
                  Attach contract copy, petition, FIR, legal notice, or relevant order (PDF, DOCX, JPG up to 10MB).
                </div>

                <div className="p-4 rounded-xl border border-dashed border-white/25 bg-black/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-white">
                        {uploadedFileName || 'No file selected'}
                      </div>
                      <div className="text-[10px] text-white/40">
                        {uploadedFileName ? 'Document ready for attachment' : 'Click to attach case brief or order'}
                      </div>
                    </div>
                  </div>

                  <label className="px-4 py-2 text-xs font-semibold bg-white text-black rounded-lg hover:bg-neutral-200 cursor-pointer flex items-center gap-1.5 whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadedFileName ? 'Replace File' : 'Add File'}</span>
                    <input
                      type="file"
                      onChange={handleFileUploadMock}
                      className="hidden"
                      accept=".pdf,.doc,.docx,.jpg,.png"
                    />
                  </label>
                </div>
              </div>

              {/* Question Card 12: Acceptance of Standardized ₹2,000 Fee Policy */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border transition-all ${
                  errors.agreedToStandardFee ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <label className="block text-sm font-medium text-white mb-2">
                  Confirmation of Introductory Fee Policy <span className="text-red-400">*</span>
                </label>
                <div className="text-[11px] text-white/60 leading-relaxed mb-3">
                  All consultation requests remain in <strong>PENDING</strong> status until the selected advocate explicitly accepts your booking request in their Lawyer Dashboard.
                </div>

                <label className="flex items-start gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedToStandardFee}
                    onChange={(e) => setAgreedToStandardFee(e.target.checked)}
                    className="mt-1 text-white rounded bg-black border-white/30 focus:ring-0"
                  />
                  <span className="text-xs text-white/90">
                    I confirm the consultation fee schedule and submit this request for advocate review.
                  </span>
                </label>
                {errors.agreedToStandardFee && (
                  <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.agreedToStandardFee}</span>
                  </div>
                )}
              </div>

              {/* Google Form Action Controls: Submit (hidden/disabled if no verified lawyers) + Clear Form */}
              <div className="flex items-center justify-between pt-2">
                {canSubmitBooking ? (
                  <button
                    type="submit"
                    className="px-8 py-3 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-all cursor-pointer shadow-lg"
                  >
                    Submit Booking Request
                  </button>
                ) : (
                  <div className="text-xs text-white/50 font-mono">
                    Booking unavailable — No verified lawyers found in this city yet
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleClear}
                  className="text-xs text-white/50 hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Clear form</span>
                </button>
              </div>

              {/* Google Forms Footer Indicator */}
              <div className="text-center pt-6 text-[11px] text-white/40 font-mono">
                Likav Legal Intake Google Form · Pending Advocate Approval Workflow
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
