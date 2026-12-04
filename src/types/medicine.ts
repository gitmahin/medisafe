export type RegulatoryBody = "FDA" | "EMA" | "WHO EML" | "PMDA" | "TGA" | "MHRA";

export type PrescriptionStatus = "Rx Only" | "OTC" | "Controlled";

export type DosageForm =
  | "Film-coated tablet"
  | "Capsule"
  | "Oral suspension"
  | "Metered-dose inhaler"
  | "Solution for injection"
  | "Gastro-resistant tablet";

export type RouteOfAdministration =
  | "Oral"
  | "Inhalation"
  | "Intravenous / Subcutaneous";

export type InteractionSeverity = "Major" | "Moderate" | "Minor";

export interface DrugInteraction {
  drug: string;
  severity: InteractionSeverity;
  mechanism: string;
  clinicalAdvice: string;
}

export interface GenericAlternative {
  name: string;
  manufacturer: string;
  region: string;
  strength: string;
}

export interface Medicine {
  id: string;
  atcCode: string;
  brandNames: string[];
  primaryBrand: string;
  genericName: string;
  activeIngredients: { name: string; strength: string }[];
  primaryStrength: string;
  manufacturer: {
    name: string;
    country: string;
    gmpStatus: string;
  };
  therapeuticClass: string;
  dosageForm: DosageForm;
  routeOfAdministration: RouteOfAdministration;
  prescriptionStatus: PrescriptionStatus;
  pregnancyCategory: "Category A" | "Category B" | "Category C" | "Category D" | "Category X";
  regulatoryApprovals: RegulatoryBody[];
  regionsAvailable: string[];
  whyPrescribed: string;
  treatedConditions: string[];
  suitableCandidates: string;
  avoidOrCaution: string;
  sideEffects: {
    common: string[];
    serious: string[];
  };
  contraindications: string[];
  precautions: string[];
  drugInteractions: DrugInteraction[];
  potentialHarmReasons: string[];
  dosageAdministration: {
    adult: string;
    pediatric: string;
    renalAdjustment: string;
    referenceSource: string;
  };
  genericAlternatives: GenericAlternative[];
  plainLanguageSummary: {
    whyPrescribed: string;
    commonSideEffects: string;
    whoShouldAvoid: string;
    keyPrecautions: string;
    questionsForDoctor: string[];
  };
  safetyTriggers: {
    allergies: string[];
    conditions: string[];
    minAge?: number;
    maxAgeCaution?: number;
    pregnancyRisk: "Safe with monitoring" | "Use only if clearly needed" | "Contraindicated";
  };
  localStockStatus: "In stock nearby" | "Limited stock" | "Out of stock";
  lastVerified: string;
  packagingSignature: {
    stripColor: string;
    imprintCode: string;
    barcode: string;
  };
}

export interface PatientSafetyProfile {
  age: string;
  pregnantOrNursing: boolean;
  allergies: string[];
  conditions: string[];
  currentMedications: string[];
}

export interface PharmacyLocation {
  id: string;
  name: string;
  city: string;
  distanceKm: number;
  openUntil: string;
  verifiedDelivery: boolean;
  bloodRelayPartner: boolean;
  stockByMedicineId: Record<string, { status: "In stock" | "Low stock" | "Out of stock"; units: number; etaMinutes: number }>;
}

export interface EmergencyRequest {
  id: string;
  type: "Urgent Blood Relay" | "Critical Medicine Dispatch";
  item: string;
  facility: string;
  city: string;
  urgency: "Critical" | "High";
  courierStatus: string;
  etaMinutes: number;
}
