import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  Building2,
  Phone,
  Calendar,
  UserCheck,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import {
  getAllLawyers,
  getBookingsForLawyer,
  updateBookingStatus,
  Lawyer,
  Booking,
  BookingStatus,
} from '../database';

interface LawyerDashboardTabProps {
  onNavigateToRegister: () => void;
}

export const LawyerDashboardTab: React.FC<LawyerDashboardTabProps> = ({
  onNavigateToRegister,
}) => {
  const [lawyers, setLawyers] = useState<Lawyer[]>([]);
  const [selectedLawyerId, setSelectedLawyerId] = useState<string>('');
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const loadedLawyers = getAllLawyers();
    setLawyers(loadedLawyers);
    if (loadedLawyers.length > 0) {
      const initialId = loadedLawyers[0].id;
      setSelectedLawyerId(initialId);
      setBookings(getBookingsForLawyer(initialId));
    }
  }, []);

  const handleSelectLawyer = (lawyerId: string) => {
    setSelectedLawyerId(lawyerId);
    setBookings(getBookingsForLawyer(lawyerId));
  };

  const handleUpdateStatus = (bookingId: string, newStatus: BookingStatus) => {
    updateBookingStatus(bookingId, newStatus);
    if (selectedLawyerId) {
      setBookings(getBookingsForLawyer(selectedLawyerId));
    }
  };

  const selectedLawyer = lawyers.find((l) => l.id === selectedLawyerId);
  const pendingBookings = bookings.filter((b) => b.status === 'PENDING');
  const reviewedBookings = bookings.filter((b) => b.status !== 'PENDING');

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 text-[11px] font-mono tracking-wider uppercase text-white/80 mb-2">
          <Briefcase className="w-3.5 h-3.5 text-white" />
          <span>Advocate Chambers &amp; Approval Console</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
          Lawyer Dashboard
        </h2>
        <p className="text-xs sm:text-sm text-white/60 mt-2 max-w-2xl leading-relaxed">
          Select your registered advocate profile to review incoming client booking requests, inspect case summaries, and Accept or Decline pending consultations.
        </p>
      </div>

      {lawyers.length === 0 ? (
        <div className="p-8 rounded-3xl bg-[#0c0c0c] border border-white/20 max-w-2xl text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white/70">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-serif font-bold text-white">
              No Registered Lawyers Found Yet
            </h3>
            <p className="text-xs text-white/60 max-w-md mx-auto mt-2 leading-relaxed">
              The lawyers table is currently empty. Register an advocate profile first so you can view and manage incoming client booking requests.
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateToRegister}
            className="px-6 py-3 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <span>Register As a Lawyer</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Profile Selector Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0c0c0c] border border-white/20 shadow-xl space-y-5">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-2">
                Select Registered Advocate Profile
              </label>
              <select
                value={selectedLawyerId}
                onChange={(e) => handleSelectLawyer(e.target.value)}
                className="w-full px-4 py-3 text-xs rounded-xl bg-black border border-white/20 text-white cursor-pointer focus:outline-none focus:border-white"
              >
                {lawyers.map((lawyer) => (
                  <option key={lawyer.id} value={lawyer.id} className="bg-black text-white">
                    {lawyer.full_name} · {lawyer.city.toUpperCase()} · {lawyer.bar_council_id} ({lawyer.court_name})
                  </option>
                ))}
              </select>
            </div>

            {selectedLawyer && (
              <div className="p-5 rounded-2xl bg-black border border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-[10px] font-mono text-white/40 uppercase block">
                    Advocate
                  </span>
                  <span className="font-serif font-bold text-white text-sm">
                    {selectedLawyer.full_name}
                  </span>
                  <div className="text-[11px] font-mono text-white/60 mt-0.5">
                    {selectedLawyer.bar_council_id}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-white/40 uppercase block">
                    City &amp; Court
                  </span>
                  <div className="flex items-center gap-1.5 text-white capitalize mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-white/50 shrink-0" />
                    <span>{selectedLawyer.city}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-white/60 mt-0.5">
                    <Building2 className="w-3.5 h-3.5 text-white/40 shrink-0" />
                    <span className="truncate">{selectedLawyer.court_name}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-white/40 uppercase block">
                    Specialization &amp; Fee
                  </span>
                  <div className="flex items-center gap-1.5 text-white mt-0.5">
                    <UserCheck className="w-3.5 h-3.5 text-white/50 shrink-0" />
                    <span className="truncate">{selectedLawyer.specialization}</span>
                  </div>
                  <div className="font-mono text-white/70 mt-0.5">
                    ₹{selectedLawyer.consultation_fee.toLocaleString('en-IN')} / session
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-white/40 uppercase block">
                    Booking Queue Summary
                  </span>
                  <div className="flex items-center gap-3 mt-1 font-mono">
                    <span className="text-amber-400 font-bold">
                      {pendingBookings.length} Pending
                    </span>
                    <span className="text-white/30">·</span>
                    <span className="text-white/70">
                      {bookings.length} Total
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Pending Bookings Queue */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-serif font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-400" />
                <span>Pending Booking Requests ({pendingBookings.length})</span>
              </h3>
            </div>

            {pendingBookings.length === 0 ? (
              <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/15 text-xs text-white/60">
                No pending booking requests for this advocate yet. When a client books this advocate, the request will appear here with status <span className="font-mono text-amber-400">PENDING</span>.
              </div>
            ) : (
              <div className="space-y-4">
                {pendingBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-6 rounded-2xl bg-[#0c0c0c] border border-white/20 space-y-4 shadow-lg"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-white/10 pb-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-base font-serif font-bold text-white">
                            {booking.client_name}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-950/80 border border-amber-500/30 text-amber-400 font-mono text-[10px]">
                            {booking.status}
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-white/40 mt-1">
                          Booking ID: {booking.id}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleUpdateStatus(booking.id, 'CONFIRMED')}
                          className="px-4 py-2 text-xs font-bold text-black bg-white rounded-xl hover:bg-neutral-200 transition-colors cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Accept</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateStatus(booking.id, 'DECLINED')}
                          className="px-4 py-2 text-xs font-semibold text-white bg-black border border-white/25 rounded-xl hover:bg-white/10 transition-colors cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Decline</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/70">
                      <div className="flex items-center gap-2 font-mono">
                        <Phone className="w-3.5 h-3.5 text-white/40" />
                        <span>{booking.client_phone}</span>
                      </div>
                      <div className="flex items-center gap-2 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-white/40" />
                        <span>Preferred Date: {booking.preferred_date}</span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-black border border-white/10 text-xs text-white/80 leading-relaxed">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block mb-1">
                        Case Summary
                      </span>
                      {booking.case_summary}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Processed / Historical Bookings */}
          {reviewedBookings.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-white/15">
              <h3 className="text-lg font-serif font-bold text-white">
                Reviewed Bookings ({reviewedBookings.length})
              </h3>

              <div className="space-y-3">
                {reviewedBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-5 rounded-2xl bg-[#090909] border border-white/15 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="font-serif font-bold text-white text-sm">
                          {booking.client_name}
                        </span>
                        <span className="text-xs font-mono text-white/50 ml-3">
                          {booking.client_phone} · Date: {booking.preferred_date}
                        </span>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-full font-mono text-[10px] border self-start ${
                          booking.status === 'CONFIRMED'
                            ? 'bg-emerald-950/80 border-emerald-500/30 text-emerald-400'
                            : 'bg-red-950/80 border-red-500/30 text-red-400'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed">
                      {booking.case_summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
