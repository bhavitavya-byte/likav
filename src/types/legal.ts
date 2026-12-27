export type PracticeAreaCategory =
  | 'Corporate, Commercial & Securities'
  | 'Constitutional, Civil & Human Rights'
  | 'Criminal & Prosecution'
  | 'Intellectual Property & Technology'
  | 'Real Estate, Zoning & Construction'
  | 'Energy, Environment & Maritime'
  | 'Family, Estate & Elder Law'
  | 'Labor, Personal Injury & Malpractice'
  | 'Healthcare, Compliance & Bioethics'
  | 'International & Immigration Law'
  | 'Entertainment, Sports & Aviation'
  | 'Appellate, Military & Dispute Resolution';

export interface SpecialtyDefinition {
  id: string;
  name: string;
  category: PracticeAreaCategory;
  shortDescription: string;
  typicalCases: string[];
  regulatoryBodies: string[];
  whenToHire: string;
  recommendedPrep: string;
}

export interface Lawyer {
  id: string;
  name: string;
  title: string;
  firm: string;
  primarySpecialty: string;
  secondarySpecialties: string[];
  practiceArea: PracticeAreaCategory;
  location: string;
  jurisdictionTags: string[];
  barAdmissions: string[];
  experienceYears: number;
  education: string;
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  feeStructure: 'Hourly' | 'Contingency' | 'Flat Retainer' | 'Blended Rate';
  consultationPolicy: string;
  freeInitialReview: boolean;
  bio: string;
  landmarkCases: string[];
  acceptingNewClients: boolean;
  featured?: boolean;
  languages: string[];
  email: string;
  phone: string;
  avatarInitials: string;
  accentColor: string;
}

export interface FilterState {
  searchQuery: string;
  selectedCategory: string; // 'All' or specific category
  selectedSpecialty: string; // 'All' or one of the 42
  selectedLocation: string; // 'All' or city
  feeStructure: string; // 'All' or specific
  minExperience: number; // 0, 5, 10, 15+
  freeReviewOnly: boolean;
  acceptingOnly: boolean;
  sortBy: 'recommended' | 'experience' | 'rating' | 'rate-low' | 'rate-high';
}

export interface ConsultationRequest {
  lawyerId: string;
  lawyerName: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  legalIssueSummary: string;
  preferredDate: string;
  preferredTime: string;
  urgency: 'Immediate (within 24h)' | 'Standard (this week)' | 'Exploratory';
  hasActiveCourtDate: boolean;
}
