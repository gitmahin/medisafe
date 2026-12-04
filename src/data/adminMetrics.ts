export const REGISTRY_ACTIVITY_MONTHLY = [
  { month: "Jun", monographsVerified: 1420, safetyChecks: 18400, ocrScans: 6200 },
  { month: "Jul", monographsVerified: 1590, safetyChecks: 21300, ocrScans: 7450 },
  { month: "Aug", monographsVerified: 1710, safetyChecks: 24900, ocrScans: 8900 },
  { month: "Sep", monographsVerified: 1840, safetyChecks: 28100, ocrScans: 10300 },
  { month: "Oct", monographsVerified: 2050, safetyChecks: 33400, ocrScans: 12100 },
  { month: "Nov", monographsVerified: 2290, safetyChecks: 38600, ocrScans: 14800 },
];

export const INTERACTION_SEVERITY_BY_CLASS = [
  { category: "Anticoagulants", majorAlerts: 412, moderateAlerts: 690 },
  { category: "Beta-Lactams", majorAlerts: 185, moderateAlerts: 520 },
  { category: "Statins", majorAlerts: 238, moderateAlerts: 440 },
  { category: "PPIs", majorAlerts: 164, moderateAlerts: 380 },
  { category: "ARBs / ACEi", majorAlerts: 279, moderateAlerts: 510 },
];

export const REGIONAL_PHARMACY_COVERAGE = [
  { region: "North America", verifiedPharmacies: 4820, stockSyncRate: 97.4 },
  { region: "Europe", verifiedPharmacies: 6140, stockSyncRate: 96.8 },
  { region: "South Asia", verifiedPharmacies: 3910, stockSyncRate: 92.1 },
  { region: "East Asia", verifiedPharmacies: 2840, stockSyncRate: 95.3 },
  { region: "Middle East", verifiedPharmacies: 1420, stockSyncRate: 93.7 },
];

export interface MonographReviewItem {
  id: string;
  medicineName: string;
  atcCode: string;
  region: string;
  regulatorySource: string;
  submittedBy: string;
  status: "Verified" | "Pending Review" | "Flagged Update";
  updatedAt: string;
}

export const MONOGRAPH_REVIEW_QUEUE: MonographReviewItem[] = [
  {
    id: "REV-1094",
    medicineName: "Amoxicillin / Clavulanate 500/125 mg",
    atcCode: "J01CR02",
    region: "Global",
    regulatorySource: "EMA SmPC + WHO EML",
    submittedBy: "Dr. M. Alverez, PharmD",
    status: "Verified",
    updatedAt: "2026-12-03",
  },
  {
    id: "REV-1093",
    medicineName: "Apixaban 5 mg",
    atcCode: "B01AF02",
    region: "North America / EU",
    regulatorySource: "FDA DailyMed Rev 2026",
    submittedBy: "Dr. H. Lindqvist",
    status: "Pending Review",
    updatedAt: "2026-12-03",
  },
  {
    id: "REV-1092",
    medicineName: "Metformin HCl 500 mg",
    atcCode: "A10BA02",
    region: "Global",
    regulatorySource: "WHO Essential Medicines",
    submittedBy: "Dr. R. Subramanian",
    status: "Verified",
    updatedAt: "2026-12-02",
  },
  {
    id: "REV-1091",
    medicineName: "Azithromycin 500 mg",
    atcCode: "J01FA10",
    region: "Asia-Pacific / EU",
    regulatorySource: "PMDA Safety Bulletin",
    submittedBy: "K. Takahashi, RPh",
    status: "Flagged Update",
    updatedAt: "2026-12-01",
  },
  {
    id: "REV-1090",
    medicineName: "Enoxaparin Sodium 40 mg / 0.4 mL",
    atcCode: "B01AB05",
    region: "Europe / Middle East",
    regulatorySource: "EMA EPAR",
    submittedBy: "Dr. L. Moreau",
    status: "Pending Review",
    updatedAt: "2026-11-30",
  },
];
