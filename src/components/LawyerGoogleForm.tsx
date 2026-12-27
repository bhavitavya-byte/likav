import React, { useState } from 'react';
import {
  FileText,
  Upload,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { ALL_42_SPECIALTIES } from '../data/specialties';
import { addLawyer, Lawyer } from '../database';

interface LawyerGoogleFormProps {
  onOpenDashboard?: () => void;
}

export const LawyerGoogleForm: React.FC<LawyerGoogleFormProps> = ({ onOpenDashboard }) => {
  const [submitted, setSubmitted] = useState(false);
  const [savedLawyer, setSavedLawyer] = useState<Lawyer | null>(null);
  const [useCustomEmbed, setUseCustomEmbed] = useState(false);
  const [customFormUrl, setCustomFormUrl] = useState('');
  const [savedEmbedUrl, setSavedEmbedUrl] = useState('');

  // Form Field States
  const [email, setEmail] = useState('');
  const [advocateName, setAdvocateName] = useState('');
  const [barEnrollmentNo, setBarEnrollmentNo] = useState('');
  const [stateBarCouncil, setStateBarCouncil] = useState('Bar Council of Delhi');
  const [enrollmentYear, setEnrollmentYear] = useState('2018');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [chamberAddress, setChamberAddress] = useState('');
  const [primaryCourt, setPrimaryCourt] = useState('Supreme Court of India');
  const [primarySpecialty, setPrimarySpecialty] = useState('Constitutional Lawyer');
  const [secondarySpecialty, setSecondarySpecialty] = useState('Appellate Lawyer');
  const [consultationFee, setConsultationFee] = useState('2000');
  const [yearsStanding, setYearsStanding] = useState('8-15 Years (Senior Advocate / Principal)');
  const [barAssociation, setBarAssociation] = useState('Supreme Court Bar Association (SCBA)');
  const [uploadedBarId, setUploadedBarId] = useState('');
  const [agreedToCode, setAgreedToCode] = useState(false);
  const [agreedToFeeCap, setAgreedToFeeCap] = useState(false);

  // Errors state
  const [errors, setErrors] = useState<Record<string, string>>({});

  const stateBarCouncils = [
    'Bar Council of Delhi',
    'Bar Council of Maharashtra & Goa',
    'Bar Council of Karnataka',
    'Bar Council of Tamil Nadu & Puducherry',
    'Bar Council of Punjab & Haryana',
    'Bar Council of Uttar Pradesh',
    'Bar Council of West Bengal',
    'Bar Council of Gujarat',
    'Bar Council of Telangana',
    'Bar Council of Rajasthan',
    'Bar Council of Madhya Pradesh',
    'Bar Council of Bihar',
    'Bar Council of Kerala',
    'Bar Council of Andhra Pradesh',
    'Other State Bar Council / International Bar',
  ];

  const primaryCourts = [
    'Supreme Court of India',
    'High Court of Delhi',
    'Bombay High Court (Mumbai / Nagpur / Goa)',
    'Karnataka High Court (Bengaluru)',
    'Calcutta High Court',
    'Madras High Court (Chennai)',
    'Allahabad High Court / Lucknow Bench',
    'Punjab & Haryana High Court (Chandigarh)',
    'Gujarat High Court (Ahmedabad)',
    'National Company Law Tribunal (NCLT / NCLAT)',
    'National Green Tribunal (NGT)',
    'District & Sessions Court (Local Judicial Division)',
  ];

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!email.trim() || !email.includes('@')) {
      newErrors.email = 'This is a required question. Please enter an active email address.';
    }
    if (!advocateName.trim()) {
      newErrors.advocateName = 'This is a required question. Enter advocate legal name.';
    }
    if (!barEnrollmentNo.trim()) {
      newErrors.barEnrollmentNo = 'This is a required question. Enter Bar Enrollment Number (e.g., D/1234/2018).';
    }
    if (!phone.trim()) {
      newErrors.phone = 'This is a required question. Enter chamber direct phone or mobile.';
    }
    if (!city.trim()) {
      newErrors.city = 'This is a required question. Enter the city where you practice (e.g., Lucknow, Bangalore).';
    }
    if (!chamberAddress.trim()) {
      newErrors.chamberAddress = 'This is a required question. Enter chamber or office address.';
    }
    const feeVal = Number(consultationFee);
    if (Number.isNaN(feeVal) || feeVal <= 0) {
      newErrors.consultationFee = 'Please enter a valid consultation fee amount.';
    }
    if (!agreedToCode) {
      newErrors.agreedToCode = 'You must affirm your active Bar standing under Advocates Act, 1961.';
    }
    if (!agreedToFeeCap) {
      newErrors.agreedToFeeCap = 'You must confirm participation in the standardized consultation schedule.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const created = addLawyer({
        full_name: advocateName,
        bar_council_id: barEnrollmentNo,
        city,
        court_name: primaryCourt,
        specialization: primarySpecialty,
        consultation_fee: Number(consultationFee) || 2000,
        phone,
        is_verified: true,
        email,
        state_bar_council: stateBarCouncil,
        enrollment_year: enrollmentYear,
        chamber_address: chamberAddress,
        secondary_specialization: secondarySpecialty,
        years_standing: yearsStanding,
        bar_association: barAssociation,
      });
      setSavedLawyer(created);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleClear = () => {
    setEmail('');
    setAdvocateName('');
    setBarEnrollmentNo('');
    setPhone('');
    setCity('');
    setChamberAddress('');
    setConsultationFee('2000');
    setUploadedBarId('');
    setAgreedToCode(false);
    setAgreedToFeeCap(false);
    setErrors({});
  };

  const handleFileUploadMock = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedBarId(e.target.files[0].name);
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

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-20 font-sans">
      {/* Top Controls: Google Form Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#0c0c0c] border border-white/15 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="font-medium text-white">Google Form Format: Lawyer Registration</span>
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
            Embed Your Google Form (Advocate Panel Enrollment)
          </h3>
          <p className="text-xs text-white/60 leading-relaxed">
            If your administrative office created a Google Form on Google Drive (<code className="text-white/80">docs.google.com/forms/...</code>), paste its link below to embed it live into Likav.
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
                title="Lawyer Google Form Embed"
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
        /* Built-in Large Authentic Google Form for Lawyers */
        <div className="space-y-4">
          {submitted && savedLawyer ? (
            /* Google Forms Response Confirmation Card */
            <div className="rounded-2xl bg-[#0e0e0e] border border-white/20 shadow-2xl overflow-hidden animate-in fade-in">
              <div className="h-3.5 bg-gradient-to-r from-amber-600 via-orange-500 to-red-600" />
              <div className="p-8 sm:p-10 space-y-5 text-left">
                <div className="w-12 h-12 rounded-2xl bg-white text-black flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                    Likav · Advocate Profile Registered
                  </h2>
                  <p className="text-sm text-white/70 mt-2 leading-relaxed">
                    Your advocate profile has been saved to the Likav database and is now searchable by city and court.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-black border border-white/15 text-xs space-y-2 font-mono text-white/80">
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Lawyer Record ID:</span>
                    <span className="text-white font-bold break-all text-right">{savedLawyer.id}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Advocate Name:</span>
                    <span className="text-white">{savedLawyer.full_name}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Bar Enrollment No:</span>
                    <span className="text-white">{savedLawyer.bar_council_id}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Practice City:</span>
                    <span className="text-white capitalize">{savedLawyer.city}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Court Bench:</span>
                    <span className="text-white text-right">{savedLawyer.court_name}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Consultation Fee:</span>
                    <span className="text-white">₹{savedLawyer.consultation_fee}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/50">Registry Status:</span>
                    <span className="text-emerald-400 font-bold">
                      {savedLawyer.is_verified ? 'Verified & Active' : 'Pending Verification'}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs">
                  {onOpenDashboard && (
                    <button
                      type="button"
                      onClick={onOpenDashboard}
                      className="px-4 py-2 rounded-xl bg-white text-black font-bold hover:bg-neutral-200 transition-colors cursor-pointer"
                    >
                      Open Lawyer Dashboard
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSavedLawyer(null);
                      handleClear();
                    }}
                    className="text-white underline hover:opacity-80 cursor-pointer font-medium"
                  >
                    Register another advocate
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Form Title Header Card (Google Forms Style) */}
              <div className="rounded-2xl bg-[#0e0e0e] border border-white/20 shadow-xl overflow-hidden">
                <div className="h-3.5 bg-gradient-to-r from-amber-600 via-orange-500 to-red-600" />
                <div className="p-6 sm:p-8 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-white/50">
                      LIKAV ADVOCATE REGISTRY FORM
                    </span>
                    <span className="text-[11px] font-mono text-amber-400">
                      Standard Launch Rate: ₹2,000 / hr
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                    Likav · Advocate Enrollment &amp; Bar Panel Registration Form
                  </h1>

                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Official enrollment format for practicing advocates joining the Likav legal network. Enrolled counsel are stored in the Likav registry and can review incoming client requests in the Lawyer Dashboard.
                  </p>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                    <span className="text-red-400">* Indicates required question</span>
                    <span className="font-mono">Page 1 of 1</span>
                  </div>
                </div>
              </div>

              {/* Question Card 1: Official Email Address */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border transition-all ${
                  errors.email ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <label className="block text-sm font-medium text-white mb-1">
                  Chamber / Official Email Address <span className="text-red-400">*</span>
                </label>
                <div className="text-[11px] text-white/50 mb-3">
                  Verification documents and client case docket alerts will be delivered here.
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="advocate@chambers.in"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                />
                {errors.email && (
                  <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.email}</span>
                  </div>
                )}
              </div>

              {/* Question Card 2: Advocate Full Legal Name */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border transition-all ${
                  errors.advocateName ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <label className="block text-sm font-medium text-white mb-1">
                  Advocate Full Legal Name (as on State Bar Council Roll) <span className="text-red-400">*</span>
                </label>
                <div className="text-[11px] text-white/50 mb-3">
                  Please include formal legal name without abbreviations.
                </div>
                <input
                  type="text"
                  value={advocateName}
                  onChange={(e) => setAdvocateName(e.target.value)}
                  placeholder="e.g. Adv. Siddharth K. Mukherjee"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                />
                {errors.advocateName && (
                  <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.advocateName}</span>
                  </div>
                )}
              </div>

              {/* Question Card 3: Bar Council Enrollment Number */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border transition-all ${
                  errors.barEnrollmentNo ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <label className="block text-sm font-medium text-white mb-1">
                  Bar Council Enrollment Number <span className="text-red-400">*</span>
                </label>
                <div className="text-[11px] text-white/50 mb-3">
                  Format: State Code/Number/Year (e.g. D/2841/2014, UP/5210/2016, KAR/1908/2018).
                </div>
                <input
                  type="text"
                  value={barEnrollmentNo}
                  onChange={(e) => setBarEnrollmentNo(e.target.value)}
                  placeholder="Your answer"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                />
                {errors.barEnrollmentNo && (
                  <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.barEnrollmentNo}</span>
                  </div>
                )}
              </div>

              {/* Question Card 4: State Bar Council and Year of Enrollment */}
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-4">
                <label className="block text-sm font-medium text-white">
                  State Bar Council &amp; Year of Enrollment <span className="text-red-400">*</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs text-white/70 mb-1">State Bar Council</span>
                    <select
                      value={stateBarCouncil}
                      onChange={(e) => setStateBarCouncil(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-black border border-white/20 text-white cursor-pointer"
                    >
                      {stateBarCouncils.map((s) => (
                        <option key={s} value={s} className="bg-black text-white">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs text-white/70 mb-1">Year of Bar Enrollment</span>
                    <input
                      type="number"
                      min="1960"
                      max="2026"
                      value={enrollmentYear}
                      onChange={(e) => setEnrollmentYear(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-black border border-white/20 text-white focus:outline-none focus:border-white"
                    />
                  </div>
                </div>
              </div>

              {/* Question Card 5: Chamber Direct Phone */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border transition-all ${
                  errors.phone ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <label className="block text-sm font-medium text-white mb-1">
                  Chamber Direct Phone / Mobile Number <span className="text-red-400">*</span>
                </label>
                <div className="text-[11px] text-white/50 mb-3">
                  For administrative intake dispatch and confidential hearing coordination.
                </div>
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

              {/* Question Card 6: Practice City & Consultation Fee */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border space-y-4 transition-all ${
                  errors.city || errors.consultationFee ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <label className="block text-sm font-medium text-white">
                  Practice City &amp; Consultation Fee <span className="text-red-400">*</span>
                </label>
                <div className="text-[11px] text-white/50">
                  City is stored in lowercase for exact client search matching (e.g. lucknow, bangalore, delhi).
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs text-white/70 mb-1">Practice City *</span>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Lucknow, Bangalore, Mumbai"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                    />
                    {errors.city && (
                      <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.city}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <span className="block text-xs text-white/70 mb-1">Consultation Fee (₹) *</span>
                    <input
                      type="number"
                      min="1"
                      value={consultationFee}
                      onChange={(e) => setConsultationFee(e.target.value)}
                      placeholder="2000"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                    />
                    {errors.consultationFee && (
                      <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.consultationFee}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Question Card 7: Chamber Office Address */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border transition-all ${
                  errors.chamberAddress ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <label className="block text-sm font-medium text-white mb-1">
                  Chamber / Office Address &amp; Court Complex <span className="text-red-400">*</span>
                </label>
                <div className="text-[11px] text-white/50 mb-3">
                  e.g. Lawyers Chambers Block, High Court Lucknow Bench or Fort, Mumbai.
                </div>
                <input
                  type="text"
                  value={chamberAddress}
                  onChange={(e) => setChamberAddress(e.target.value)}
                  placeholder="Your answer"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                />
                {errors.chamberAddress && (
                  <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.chamberAddress}</span>
                  </div>
                )}
              </div>

              {/* Question Card 8: Primary Court of Practice */}
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-3">
                <label className="block text-sm font-medium text-white">
                  Primary Court of Regular Practice <span className="text-red-400">*</span>
                </label>
                <div className="space-y-2 text-xs">
                  {primaryCourts.map((court) => (
                    <label key={court} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                      <input
                        type="radio"
                        name="primaryCourt"
                        checked={primaryCourt === court}
                        onChange={() => setPrimaryCourt(court)}
                        className="text-white focus:ring-0"
                      />
                      <span className="text-white/80">{court}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Question Card 9: Primary & Secondary Discipline (42 Specialties) */}
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-4">
                <label className="block text-sm font-medium text-white">
                  Primary &amp; Secondary Legal Specialties (42 Recognized Fields) <span className="text-red-400">*</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs text-white/70 mb-1">Primary Specialty</span>
                    <select
                      value={primarySpecialty}
                      onChange={(e) => setPrimarySpecialty(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-black border border-white/20 text-white cursor-pointer"
                    >
                      {ALL_42_SPECIALTIES.map((spec) => (
                        <option key={spec.id} value={spec.name} className="bg-black text-white">
                          {spec.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs text-white/70 mb-1">Secondary Specialty</span>
                    <select
                      value={secondarySpecialty}
                      onChange={(e) => setSecondarySpecialty(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-black border border-white/20 text-white cursor-pointer"
                    >
                      {ALL_42_SPECIALTIES.map((spec) => (
                        <option key={spec.id} value={spec.name} className="bg-black text-white">
                          {spec.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Question Card 10: Years of Standing */}
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-3">
                <label className="block text-sm font-medium text-white">
                  Years of Active Standing at the Bar <span className="text-red-400">*</span>
                </label>
                <div className="space-y-2 text-xs">
                  {[
                    '15+ Years (Designated Senior Advocate / Principal Partner)',
                    '8-15 Years (Senior Counsel / Managing Advocate)',
                    '4-8 Years (Mid-Level Trial / Appellate Counsel)',
                    '1-3 Years (Associate Advocate)',
                  ].map((tier) => (
                    <label key={tier} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                      <input
                        type="radio"
                        name="yearsStanding"
                        checked={yearsStanding === tier}
                        onChange={() => setYearsStanding(tier)}
                        className="text-white focus:ring-0"
                      />
                      <span className="text-white/80">{tier}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Question Card 11: Bar Association Membership */}
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-2">
                <label className="block text-sm font-medium text-white mb-1">
                  Court Bar Association Membership Details
                </label>
                <div className="text-[11px] text-white/50 mb-2">
                  e.g. Supreme Court Bar Association (SCBA), Delhi High Court Bar Association (DHCBA), Advocate Association.
                </div>
                <input
                  type="text"
                  value={barAssociation}
                  onChange={(e) => setBarAssociation(e.target.value)}
                  placeholder="Your answer"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white"
                />
              </div>

              {/* Question Card 12: Upload Bar Council ID / Certificate */}
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 space-y-3">
                <label className="block text-sm font-medium text-white">
                  Upload Bar Council ID Card / Sanad Copy (Optional)
                </label>
                <div className="text-[11px] text-white/50">
                  Upload PDF or JPG copy of your Bar Council ID or Certificate of Practice (AIBE).
                </div>

                <div className="p-4 rounded-xl border border-dashed border-white/25 bg-black/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-white">
                        {uploadedBarId || 'No file selected'}
                      </div>
                      <div className="text-[10px] text-white/40">
                        {uploadedBarId ? 'Document attached' : 'Click to add Sanad or Bar ID'}
                      </div>
                    </div>
                  </div>

                  <label className="px-4 py-2 text-xs font-semibold bg-white text-black rounded-lg hover:bg-neutral-200 cursor-pointer flex items-center gap-1.5 whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadedBarId ? 'Replace File' : 'Add File'}</span>
                    <input
                      type="file"
                      onChange={handleFileUploadMock}
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                  </label>
                </div>
              </div>

              {/* Question Card 13: Professional Affirmation & Launch Rate Agreement */}
              <div
                className={`p-6 rounded-2xl bg-[#0c0c0c] border space-y-4 transition-all ${
                  errors.agreedToCode || errors.agreedToFeeCap ? 'border-red-500' : 'border-white/15'
                }`}
              >
                <label className="block text-sm font-medium text-white">
                  Statutory Affirmation &amp; Standardized Fee Schedule <span className="text-red-400">*</span>
                </label>

                <div className="space-y-3 text-xs text-white/80">
                  <label className="flex items-start gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreedToCode}
                      onChange={(e) => setAgreedToCode(e.target.checked)}
                      className="mt-1 text-white rounded bg-black border-white/30 focus:ring-0"
                    />
                    <span className="leading-relaxed">
                      I solemnly affirm that my Bar Council enrollment is in active standing with zero disciplinary disbarments or court contempt convictions under the Advocates Act, 1961.
                    </span>
                  </label>
                  {errors.agreedToCode && (
                    <div className="flex items-center gap-1.5 text-xs text-red-400 pl-2">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.agreedToCode}</span>
                    </div>
                  )}

                  <label className="flex items-start gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreedToFeeCap}
                      onChange={(e) => setAgreedToFeeCap(e.target.checked)}
                      className="mt-1 text-white rounded bg-black border-white/30 focus:ring-0"
                    />
                    <span className="leading-relaxed">
                      I agree to participate in Likav's introductory standardized consultation schedule and review incoming client requests via the Lawyer Dashboard.
                    </span>
                  </label>
                  {errors.agreedToFeeCap && (
                    <div className="flex items-center gap-1.5 text-xs text-red-400 pl-2">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.agreedToFeeCap}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Google Form Action Controls: Submit + Clear Form */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="submit"
                  className="px-8 py-3 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-all cursor-pointer shadow-lg"
                >
                  Submit
                </button>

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
                Likav Advocate Enrollment Google Form · Saved to Likav Registry
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
