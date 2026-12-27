/**
 * Likav Relational Database Service
 *
 * Structured relational tables with UUIDs, foreign keys, timestamps, and
 * localStorage persistence. Architected behind clean CRUD helpers so the
 * storage engine can be swapped directly to Supabase / PostgreSQL later
 * without changing any UI components.
 */

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'DECLINED';

export interface Lawyer {
  id: string;
  full_name: string;
  bar_council_id: string;
  city: string; // Always stored lowercase for exact matching
  court_name: string;
  specialization: string;
  consultation_fee: number;
  phone: string;
  is_verified: boolean;
  created_at: string;
  // Extended enrollment metadata
  email?: string;
  state_bar_council?: string;
  enrollment_year?: string;
  chamber_address?: string;
  secondary_specialization?: string;
  years_standing?: string;
  bar_association?: string;
}

export interface Client {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  created_at: string;
}

export interface Booking {
  id: string;
  lawyer_id: string; // Foreign key -> lawyers.id
  client_id: string; // Foreign key -> clients.id
  client_name: string;
  client_phone: string;
  case_summary: string;
  preferred_date: string;
  status: BookingStatus; // Strictly 'PENDING' | 'CONFIRMED' | 'DECLINED'
  created_at: string;
  // Extended intake metadata
  client_email?: string;
  city?: string;
  court_name?: string;
  specialization?: string;
  urgency?: string;
  consultation_mode?: string;
}

export interface AddLawyerInput {
  full_name: string;
  bar_council_id: string;
  city: string;
  court_name: string;
  specialization: string;
  consultation_fee?: number;
  phone: string;
  is_verified?: boolean;
  email?: string;
  state_bar_council?: string;
  enrollment_year?: string;
  chamber_address?: string;
  secondary_specialization?: string;
  years_standing?: string;
  bar_association?: string;
}

export interface CreateBookingInput {
  lawyer_id: string;
  client_name: string;
  client_phone: string;
  client_email: string;
  case_summary: string;
  preferred_date: string;
  city?: string;
  court_name?: string;
  specialization?: string;
  urgency?: string;
  consultation_mode?: string;
}

const STORAGE_KEYS = {
  LAWYERS: 'likav_db_lawyers',
  CLIENTS: 'likav_db_clients',
  BOOKINGS: 'likav_db_bookings',
} as const;

function generateUUID(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function readTable<T>(key: string): T[] {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }
  const raw = window.localStorage.getItem(key);
  if (raw === null) {
    // Initialize empty table on first load
    window.localStorage.setItem(key, JSON.stringify([]));
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeTable<T>(key: string, rows: T[]): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  window.localStorage.setItem(key, JSON.stringify(rows));
}

// Initialize tables as empty ([]) on first load if uninitialized
function ensureTablesInitialized(): void {
  readTable<Lawyer>(STORAGE_KEYS.LAWYERS);
  readTable<Client>(STORAGE_KEYS.CLIENTS);
  readTable<Booking>(STORAGE_KEYS.BOOKINGS);
}

ensureTablesInitialized();

/**
 * Insert a new lawyer into the lawyers table.
 * City is always normalized to lowercase for exact matching.
 */
export function addLawyer(input: AddLawyerInput): Lawyer {
  const lawyers = readTable<Lawyer>(STORAGE_KEYS.LAWYERS);

  const newLawyer: Lawyer = {
    id: generateUUID(),
    full_name: input.full_name.trim(),
    bar_council_id: input.bar_council_id.trim(),
    city: input.city.trim().toLowerCase(),
    court_name: input.court_name.trim(),
    specialization: input.specialization.trim(),
    consultation_fee:
      typeof input.consultation_fee === 'number' && !Number.isNaN(input.consultation_fee)
        ? input.consultation_fee
        : 2000,
    phone: input.phone.trim(),
    is_verified: input.is_verified ?? true,
    created_at: new Date().toISOString(),
    email: input.email?.trim(),
    state_bar_council: input.state_bar_council?.trim(),
    enrollment_year: input.enrollment_year?.trim(),
    chamber_address: input.chamber_address?.trim(),
    secondary_specialization: input.secondary_specialization?.trim(),
    years_standing: input.years_standing?.trim(),
    bar_association: input.bar_association?.trim(),
  };

  lawyers.push(newLawyer);
  writeTable(STORAGE_KEYS.LAWYERS, lawyers);
  return newLawyer;
}

/**
 * Query verified lawyers matching city (exact lowercase match) and optional court name.
 */
export function searchLawyersByCity(city: string, courtName?: string): Lawyer[] {
  const normalizedCity = city.trim().toLowerCase();
  const normalizedCourt = courtName ? courtName.trim().toLowerCase() : '';
  const lawyers = readTable<Lawyer>(STORAGE_KEYS.LAWYERS);

  if (!normalizedCity && (!normalizedCourt || normalizedCourt === 'all courts')) {
    return [];
  }

  return lawyers.filter((lawyer) => {
    if (!lawyer.is_verified) return false;
    const cityMatches = normalizedCity ? lawyer.city === normalizedCity : true;
    const courtMatches =
      normalizedCourt && normalizedCourt !== 'all courts'
        ? lawyer.court_name.toLowerCase().includes(normalizedCourt)
        : true;
    return cityMatches && courtMatches;
  });
}

/**
 * Fetch all verified lawyers currently stored in the lawyers table.
 */
export function getAllLawyers(): Lawyer[] {
  const lawyers = readTable<Lawyer>(STORAGE_KEYS.LAWYERS);
  return lawyers.filter((l) => l.is_verified);
}

/**
 * Fetch a single lawyer by primary key id.
 */
export function getLawyerById(lawyerId: string): Lawyer | undefined {
  const lawyers = readTable<Lawyer>(STORAGE_KEYS.LAWYERS);
  return lawyers.find((l) => l.id === lawyerId);
}

/**
 * Create a client record (or reuse existing by email + phone) and insert a
 * new booking record with status strictly set to 'PENDING'.
 */
export function createBooking(input: CreateBookingInput): {
  booking: Booking;
  client: Client;
  lawyer: Lawyer;
} {
  const lawyers = readTable<Lawyer>(STORAGE_KEYS.LAWYERS);
  const lawyer = lawyers.find((l) => l.id === input.lawyer_id && l.is_verified);
  if (!lawyer) {
    throw new Error('Cannot create booking: selected verified lawyer does not exist.');
  }

  const clients = readTable<Client>(STORAGE_KEYS.CLIENTS);
  const normalizedEmail = input.client_email.trim().toLowerCase();
  const normalizedPhone = input.client_phone.trim();

  let client = clients.find(
    (c) => c.email.toLowerCase() === normalizedEmail && c.phone === normalizedPhone
  );

  if (!client) {
    client = {
      id: generateUUID(),
      full_name: input.client_name.trim(),
      phone: normalizedPhone,
      email: input.client_email.trim(),
      created_at: new Date().toISOString(),
    };
    clients.push(client);
    writeTable(STORAGE_KEYS.CLIENTS, clients);
  }

  const bookings = readTable<Booking>(STORAGE_KEYS.BOOKINGS);
  const newBooking: Booking = {
    id: generateUUID(),
    lawyer_id: lawyer.id,
    client_id: client.id,
    client_name: input.client_name.trim(),
    client_phone: normalizedPhone,
    case_summary: input.case_summary.trim(),
    preferred_date: input.preferred_date,
    status: 'PENDING', // Always starts strictly as PENDING (never auto-confirmed)
    created_at: new Date().toISOString(),
    client_email: input.client_email.trim(),
    city: input.city?.trim().toLowerCase() || lawyer.city,
    court_name: input.court_name?.trim() || lawyer.court_name,
    specialization: input.specialization?.trim() || lawyer.specialization,
    urgency: input.urgency,
    consultation_mode: input.consultation_mode,
  };

  bookings.push(newBooking);
  writeTable(STORAGE_KEYS.BOOKINGS, bookings);

  return { booking: newBooking, client, lawyer };
}

/**
 * Get all bookings linked to a specific lawyer_id, newest first.
 */
export function getBookingsForLawyer(lawyerId: string): Booking[] {
  const bookings = readTable<Booking>(STORAGE_KEYS.BOOKINGS);
  return bookings
    .filter((b) => b.lawyer_id === lawyerId)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

/**
 * Update a booking's status ('PENDING' | 'CONFIRMED' | 'DECLINED').
 */
export function updateBookingStatus(bookingId: string, status: BookingStatus): Booking | null {
  const bookings = readTable<Booking>(STORAGE_KEYS.BOOKINGS);
  const idx = bookings.findIndex((b) => b.id === bookingId);
  if (idx === -1) return null;

  const updated: Booking = {
    ...bookings[idx],
    status,
  };
  bookings[idx] = updated;
  writeTable(STORAGE_KEYS.BOOKINGS, bookings);
  return updated;
}

/**
 * Lookup a booking record by id along with its linked lawyer and client.
 */
export function getBookingById(bookingId: string): {
  booking: Booking;
  lawyer?: Lawyer;
  client?: Client;
} | null {
  const needle = bookingId.trim().toLowerCase();
  if (!needle) return null;

  const bookings = readTable<Booking>(STORAGE_KEYS.BOOKINGS);
  const booking = bookings.find((b) => b.id.toLowerCase() === needle);
  if (!booking) return null;

  const lawyer = getLawyerById(booking.lawyer_id);
  const clients = readTable<Client>(STORAGE_KEYS.CLIENTS);
  const client = clients.find((c) => c.id === booking.client_id);

  return { booking, lawyer, client };
}

/**
 * Return all bookings ordered newest first.
 */
export function getAllBookings(): Booking[] {
  const bookings = readTable<Booking>(STORAGE_KEYS.BOOKINGS);
  return [...bookings].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}
