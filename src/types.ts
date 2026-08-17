export type Language = 'es' | 'en' | 'pt' | 'fr' | 'de' | 'it' | 'ja' | 'zh' | 'ru' | 'ar' | 'hi';

export type TriageLevel = 'EMERGENCY' | 'URGENT' | 'MODERATE' | 'MILD_HOMECARE';

export type FaunaCategory = 'Arachnid' | 'Reptile' | 'Insect' | 'Marine' | 'Myriapod' | 'Other';

export interface DynamicQuestion {
  id: string;
  question: string;
  type: 'choice' | 'slider' | 'boolean' | 'text';
  options?: string[];
  min?: number;
  max?: number;
  unit?: string;
  helperText?: string;
}

export interface FaunaOrientation {
  category: FaunaCategory;
  possibleSpecies: string[];
  riskLevel: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW';
  keyWarning: string;
  antivenomRecommendation: string;
  specializedDo: string[];
  specializedDont: string[];
  identificationTips: string[];
}

export interface FirstAidAction {
  step: number;
  title: string;
  detail: string;
  urgent?: boolean;
  done?: boolean;
}

export interface PatientProfile {
  name?: string;
  ageGroup: 'infant' | 'child' | 'adult' | 'senior';
  timeElapsedHours: number;
  painScore: number;
  knownAllergies: string;
  bodyLocation: string;
  feverReported: boolean;
  breathingDifficulty: boolean;
}

export interface ClinicalHistoryRecord {
  id: string;
  type: 'TRIAGE_SCAN' | 'CHAT_CONSULTATION';
  timestamp: string;
  dateFormatted: string;
  title: string;
  summary: string;
  triageLevel?: TriageLevel;
  imageDataUrl?: string;
  suspectedCause?: string;
  isFauna?: boolean;
  faunaSpecies?: string[];
  fullResult?: AnalysisResult;
  chatQuery?: string;
  chatResponse?: string;
  patientNotes?: string;
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  triageLevel: TriageLevel;
  visualAssessment: string;
  suspectedCause: string;
  confidenceScore: number;
  isFaunaSuspected: boolean;
  faunaOrientation?: FaunaOrientation;
  firstAidSteps: FirstAidAction[];
  contraindications: string[];
  redFlagSymptoms: string[];
  questionsForDoctor: string[];
  dynamicQuestions: DynamicQuestion[];
  disclaimer: string;
  imageThumbnail?: string;
  imageDataUrl?: string;
  compressedSizeKb?: number;
  originalSizeKb?: number;
  userNotes?: string;
  patientProfile?: PatientProfile;
  followupAnswers?: Record<string, any>;
  reassessedUrgency?: TriageLevel;
  reassessedNotes?: string;
  rawModelName?: string;
}

export interface FaunaSpeciesRecord {
  id: string;
  category: FaunaCategory;
  scientificName: string;
  commonName: Partial<Record<Language, string>> & { es: string };
  riskLevel: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW';
  visualKeyPoints: Partial<Record<Language, string[]>> & { es: string[] };
  characteristicSymptoms: Partial<Record<Language, string[]>> & { es: string[] };
  firstAidDos: Partial<Record<Language, string[]>> & { es: string[] };
  firstAidDonts: Partial<Record<Language, string[]>> & { es: string[] };
  antivenomWindow: Partial<Record<Language, string>> & { es: string };
  regionalOccurrence: Partial<Record<Language, string>> & { es: string };
  dangerTag: Partial<Record<Language, string>> & { es: string };
  emergencyCallRecommended: boolean;
}

export type CurrencyCode = 'MXN' | 'USD' | 'EUR' | 'ARS' | 'COP' | 'CLP' | 'BRL';

export interface CurrencyConfig {
  code: CurrencyCode;
  name: string;
  symbol: string;
  flag: string;
  rateToMxn: number; // 1 unit in Currency = X MXN
  defaultTiers: number[];
}

export interface DonationTier {
  id: string;
  name: Partial<Record<Language, string>> & { es: string };
  amountMxn: number;
  icon: string;
  description: Partial<Record<Language, string>> & { es: string };
  badge: Partial<Record<Language, string>> & { es: string };
  popular?: boolean;
}

export interface EmergencyMedicalProfile {
  fullName: string;
  age: string;
  bloodType: string;
  allergies: string;
  chronicConditions: string;
  currentMedications: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelation: string;
  organDonor: boolean;
  medicalInsuranceNumber: string;
  specialNotes: string;
  lastUpdated: string;
}

export interface WoundEvolutionEntry {
  id: string;
  parentId: string; // record id or lesion id
  timestamp: string;
  dateFormatted: string;
  hoursElapsed: number;
  imageDataUrl: string;
  erythemaDiameterMm?: number;
  painScore: number; // 0 to 10
  swellingLevel: 'NONE' | 'MILD' | 'MODERATE' | 'SEVERE';
  observedSymptoms: string[];
  notes: string;
  aiComparisonFeedback?: string;
  isWorsening?: boolean;
}

export interface PoisonControlCenter {
  country: string;
  countryCode: string;
  flag: string;
  institutionName: string;
  phone: string;
  hours: string;
  isTollFree: boolean;
  specialty: string;
}

export interface MedicalStandardSource {
  title: string;
  organization: string;
  badge: string;
  description: string;
  link?: string;
}

export interface FirstAidKitItem {
  id: string;
  name: string;
  category: 'WOUNDS' | 'MEDICATIONS' | 'IMMOBILIZATION' | 'EQUIPMENT' | 'SPECIALIZED';
  description: string;
  priority: 'ESSENTIAL' | 'RECOMMENDED' | 'OUTDOOR' | 'SPECIALIZED';
  checked: boolean;
  quantity: string;
  expiryNote?: string;
}

export interface CPRMetronomeConfig {
  bpm: number; // 100 to 120
  isPlaying: boolean;
  compressionCount: number;
  cycleCount: number;
}

export interface LifeHelperMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isEmergencyAlert?: boolean;
  engine?: string;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: LifeHelperMessage[];
  category?: string;
}
