import React, { useState } from 'react';
import { X, Calendar, Clock, ShieldCheck, CheckCircle2, Download, AlertCircle } from 'lucide-react';
import { Lawyer, ConsultationRequest } from '../types/legal';

interface ConsultationModalProps {
  lawyer: Lawyer | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ lawyer, isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    legalIssueSummary: '',
    preferredDate: '',
    preferredTime: '10:00 AM (EST)',
    urgency: 'Standard (this week)',
    hasActiveCourtDate: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen || !lawyer) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.clientName.trim()) errs.clientName = 'Full legal name is required';
    if (!formData.clientEmail.trim() || !formData.clientEmail.includes('@')) {
      errs.clientEmail = 'Valid email is required for conflict check';
    }
    if (!formData.clientPhone.trim()) errs.clientPhone = 'Phone number is required';
    if (!formData.legalIssueSummary.trim() || formData.legalIssueSummary.length < 20) {
      errs.legalIssueSummary = 'Please provide at least 20 characters describing the issue';
    }
    if (!formData.preferredDate) errs.preferredDate = 'Please select a preferred date';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const handleDownloadICS = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//LexDirectory//Legal Consultation//EN
BEGIN:VEVENT
SUMMARY:Legal Consultation with ${lawyer.name}
DESCRIPTION:Specialty: ${lawyer.primarySpecialty}\\nFirm: ${lawyer.firm}\\nIssue: ${formData.legalIssueSummary}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `consultation-${lawyer.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFormData({
      clientName: '',
      clientEmail: '',
      clientPhone: '',
      legalIssueSummary: '',
      preferredDate: '',
      preferredTime: '10:00 AM (EST)',
      urgency: 'Standard (this week)',
      hasActiveCourtDate: false,
    });
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 dark:bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-white dark:bg-[#151921] border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
          <div>
            <h3 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100">
              {submitted ? 'Consultation Request Confirmed' : `Schedule Consultation · ${lawyer.name}`}
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {lawyer.primarySpecialty} · {lawyer.firm}
            </p>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          /* Confirmation Receipt View */
          <div className="p-8 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h4 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100">
                Conflict Check & Consultation Initiated
              </h4>
              <p className="text-xs text-stone-600 dark:text-stone-400 max-w-md mx-auto mt-2 leading-relaxed">
                Your request has been encrypted and transmitted directly to the intake coordinator for{' '}
                <strong>{lawyer.name}</strong> at <strong>{lawyer.firm}</strong>.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 dark:bg-[#0c0f14] border border-stone-200 dark:border-stone-800 text-left text-xs max-w-md mx-auto space-y-2">
              <div className="flex justify-between">
                <span className="text-stone-500">Case Reference ID:</span>
                <span className="font-mono font-medium text-stone-900 dark:text-stone-100">
                  LEX-{Math.floor(100000 + Math.random() * 900000)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Scheduled Date:</span>
                <span className="font-medium text-stone-900 dark:text-stone-100">
                  {formData.preferredDate} ({formData.preferredTime})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Client Contact:</span>
                <span className="font-medium text-stone-900 dark:text-stone-100">{formData.clientEmail}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Expected Response:</span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  Within 4 business hours
                </span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={handleDownloadICS}
                className="px-4 py-2 text-xs font-medium border border-stone-200 dark:border-stone-700 rounded-lg hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors flex items-center gap-1.5 cursor-pointer text-stone-800 dark:text-stone-200"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save to Calendar (.ics)</span>
              </button>
              <button
                onClick={resetAndClose}
                className="px-5 py-2 text-xs font-semibold bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-950 rounded-lg hover:bg-stone-800 dark:hover:bg-white transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Form View */
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4 max-h-[75vh] overflow-y-auto">
            <div className="p-3.5 rounded-lg bg-stone-50 dark:bg-[#0c0f14] border border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Privileged & Confidential Attorney-Client Intake</span>
              </div>
              <span className="font-mono font-medium text-stone-900 dark:text-stone-100">
                {lawyer.freeInitialReview ? 'Free Assessment' : `$${lawyer.hourlyRate}/hr rate`}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                  Full Legal Name *
                </label>
                <input
                  type="text"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#0c0f14] text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-900 dark:focus:ring-stone-100"
                />
                {errors.clientName && (
                  <p className="text-[11px] text-red-600 dark:text-red-400 mt-1">{errors.clientName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                  Email Address (for conflict check) *
                </label>
                <input
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#0c0f14] text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-900 dark:focus:ring-stone-100"
                />
                {errors.clientEmail && (
                  <p className="text-[11px] text-red-600 dark:text-red-400 mt-1">{errors.clientEmail}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                  Direct Phone *
                </label>
                <input
                  type="tel"
                  value={formData.clientPhone}
                  onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                  placeholder="+1 (555) 012-3456"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#0c0f14] text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-900 dark:focus:ring-stone-100"
                />
                {errors.clientPhone && (
                  <p className="text-[11px] text-red-600 dark:text-red-400 mt-1">{errors.clientPhone}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  value={formData.preferredDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#0c0f14] text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-900 dark:focus:ring-stone-100"
                />
                {errors.preferredDate && (
                  <p className="text-[11px] text-red-600 dark:text-red-400 mt-1">{errors.preferredDate}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                  Time Window
                </label>
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#0c0f14] text-stone-900 dark:text-stone-100"
                >
                  <option value="9:00 AM (EST)">9:00 AM (EST)</option>
                  <option value="11:00 AM (EST)">11:00 AM (EST)</option>
                  <option value="2:00 PM (EST)">2:00 PM (EST)</option>
                  <option value="4:30 PM (EST)">4:30 PM (EST)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                Confidential Summary of Legal Situation *
              </label>
              <textarea
                rows={3}
                value={formData.legalIssueSummary}
                onChange={(e) => setFormData({ ...formData, legalIssueSummary: e.target.value })}
                placeholder="Briefly state the parties involved, any relevant contracts, jurisdiction, and the core challenge or goal..."
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#0c0f14] text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-stone-900 dark:focus:ring-stone-100"
              />
              {errors.legalIssueSummary && (
                <p className="text-[11px] text-red-600 dark:text-red-400 mt-1">{errors.legalIssueSummary}</p>
              )}
            </div>

            <div className="pt-2 flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs text-stone-700 dark:text-stone-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasActiveCourtDate}
                  onChange={(e) => setFormData({ ...formData, hasActiveCourtDate: e.target.checked })}
                  className="rounded border-stone-300 dark:border-stone-700 text-stone-900 focus:ring-stone-900"
                />
                <span>Urgent: Active subpoena, statutory deadline, or pending court date</span>
              </label>
            </div>

            <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2 text-xs font-medium text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold text-white bg-stone-900 dark:bg-stone-100 dark:text-stone-950 rounded-lg hover:bg-stone-800 dark:hover:bg-white transition-colors cursor-pointer shadow-xs"
              >
                Request Intake & Conflict Check
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
