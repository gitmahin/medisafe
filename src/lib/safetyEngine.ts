import { Medicine, PatientSafetyProfile } from "@/src/types/medicine";

export interface SafetyFinding {
  level: "high" | "moderate" | "clear";
  title: string;
  explanation: string;
  sourceCategory: "Allergy" | "Medical Condition" | "Drug Interaction" | "Age / Pregnancy" | "Profile Clear";
}

export interface SafetyEvaluation {
  overallStatus: "high" | "moderate" | "clear";
  findings: SafetyFinding[];
}

export function evaluateMedicineSafety(
  medicine: Medicine,
  profile: PatientSafetyProfile
): SafetyEvaluation {
  const findings: SafetyFinding[] = [];
  const ageNum = Number(profile.age);

  // 1. Allergies
  profile.allergies.forEach((allergy) => {
    const normalized = allergy.toLowerCase();
    const matched = medicine.safetyTriggers.allergies.some(
      (trigger) =>
        trigger.toLowerCase().includes(normalized) ||
        normalized.includes(trigger.toLowerCase())
    );
    if (matched) {
      findings.push({
        level: "high",
        title: `Allergy match: ${allergy}`,
        explanation: `${medicine.primaryBrand} (${medicine.genericName}) carries documented hypersensitivity risk for patients allergic to ${allergy}.`,
        sourceCategory: "Allergy",
      });
    }
  });

  // 2. Pregnancy / nursing
  if (profile.pregnantOrNursing) {
    if (medicine.safetyTriggers.pregnancyRisk === "Contraindicated") {
      findings.push({
        level: "high",
        title: `Contraindicated in pregnancy (${medicine.pregnancyCategory})`,
        explanation: `${medicine.genericName} is documented as unsafe during pregnancy or nursing due to fetal developmental risk.`,
        sourceCategory: "Age / Pregnancy",
      });
    } else if (medicine.safetyTriggers.pregnancyRisk === "Use only if clearly needed") {
      findings.push({
        level: "moderate",
        title: `Requires obstetric review (${medicine.pregnancyCategory})`,
        explanation: `Use only if potential clinical benefit justifies potential risk; discuss safer alternatives with your physician.`,
        sourceCategory: "Age / Pregnancy",
      });
    }
  }

  // 3. Existing medical conditions
  profile.conditions.forEach((condition) => {
    const normalized = condition.toLowerCase();
    const matched = medicine.safetyTriggers.conditions.some(
      (trigger) =>
        trigger.toLowerCase().includes(normalized) ||
        normalized.includes(trigger.toLowerCase())
    );
    if (matched) {
      findings.push({
        level: "high",
        title: `Condition precaution: ${condition}`,
        explanation: `Documented precautions or contraindications exist for ${condition}. ${medicine.avoidOrCaution}`,
        sourceCategory: "Medical Condition",
      });
    }
  });

  // 4. Current medications -> drug-to-drug interactions
  profile.currentMedications.forEach((medName) => {
    const norm = medName.trim().toLowerCase();
    if (!norm) return;
    medicine.drugInteractions.forEach((interaction) => {
      if (
        interaction.drug.toLowerCase().includes(norm) ||
        norm.includes(interaction.drug.toLowerCase().split(" ")[0])
      ) {
        findings.push({
          level: interaction.severity === "Major" ? "high" : "moderate",
          title: `${interaction.severity} interaction with ${interaction.drug}`,
          explanation: `${interaction.mechanism} ${interaction.clinicalAdvice}`,
          sourceCategory: "Drug Interaction",
        });
      }
    });
  });

  // 5. Age checks
  if (!Number.isNaN(ageNum) && ageNum > 0) {
    if (medicine.safetyTriggers.minAge && ageNum < medicine.safetyTriggers.minAge) {
      findings.push({
        level: "high",
        title: `Pediatric age restriction (under ${medicine.safetyTriggers.minAge} years)`,
        explanation: `Standard tablet strength (${medicine.primaryStrength}) is intended for patients aged ${medicine.safetyTriggers.minAge} and older; pediatric weight-based formulation required.`,
        sourceCategory: "Age / Pregnancy",
      });
    }
    if (medicine.safetyTriggers.maxAgeCaution && ageNum >= medicine.safetyTriggers.maxAgeCaution) {
      findings.push({
        level: "moderate",
        title: `Older adult dosing review (age ${ageNum})`,
        explanation: `Patients aged ${medicine.safetyTriggers.maxAgeCaution}+ often require renal clearance verification or adjusted dosing: ${medicine.dosageAdministration.renalAdjustment}`,
        sourceCategory: "Age / Pregnancy",
      });
    }
  }

  if (findings.length === 0) {
    findings.push({
      level: "clear",
      title: "No direct conflict found against your entered profile",
      explanation:
        "No matching allergies, listed conditions, or entered medication interactions were triggered. Always confirm final suitability with a pharmacist or prescribing clinician.",
      sourceCategory: "Profile Clear",
    });
  }

  const overallStatus = findings.some((f) => f.level === "high")
    ? "high"
    : findings.some((f) => f.level === "moderate")
      ? "moderate"
      : "clear";

  return { overallStatus, findings };
}
