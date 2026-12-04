"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Building2,
  HelpCircle,
} from "lucide-react";
import {
  COMMON_ALLERGY_OPTIONS,
  COMMON_CONDITION_OPTIONS,
  MEDICINES,
} from "@/src/data/medicines";
import { PHARMACIES } from "@/src/data/pharmacies";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { evaluateMedicineSafety } from "@/src/lib/safetyEngine";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Switch } from "@/src/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";

interface MedicineDetailPageProps {
  medicineId: string;
}

export function MedicineDetailPage({ medicineId }: MedicineDetailPageProps) {
  const { navigate, safetyProfile, setSafetyProfile } = useMediSafe();
  const medicine = MEDICINES.find((m) => m.id === medicineId) ?? MEDICINES[0];
  const safety = evaluateMedicineSafety(medicine, safetyProfile);
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState<number>(0);

  const toggleItem = (list: string[], value: string) =>
    list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

  const explainerTopics = [
    {
      question: "Why is this medicine prescribed?",
      answer: medicine.plainLanguageSummary.whyPrescribed,
    },
    {
      question: "What are its common side effects?",
      answer: medicine.plainLanguageSummary.commonSideEffects,
    },
    {
      question: "Why might this medicine be harmful to certain patients?",
      answer: `${medicine.plainLanguageSummary.whoShouldAvoid} ${medicine.potentialHarmReasons[0] ?? ""}`,
    },
    {
      question: "What precautions should a patient know?",
      answer: medicine.plainLanguageSummary.keyPrecautions,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate("/medicines")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Back to Worldwide Registry</span>
          </button>

          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <Badge variant="secondary" className="tabular-nums">
                  ATC {medicine.atcCode}
                </Badge>
                <Badge variant="outline">{medicine.prescriptionStatus}</Badge>
                <span>{medicine.therapeuticClass}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Verified {medicine.lastVerified}</span>
              </div>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {medicine.primaryBrand} ({medicine.primaryStrength})
              </h1>
              <p className="mt-1 text-base text-muted-foreground">
                Generic: <span className="text-foreground font-medium">{medicine.genericName}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                Global brands: {medicine.brandNames.join(", ")}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background p-4 lg:w-96 shrink-0">
              <div className="flex items-center gap-2 text-sm font-medium">
                {safety.overallStatus === "high" ? (
                  <Badge variant="destructive">
                    <ShieldAlert className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Safety Alert for Active Profile
                  </Badge>
                ) : safety.overallStatus === "moderate" ? (
                  <Badge variant="warning">
                    <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Caution Advisory for Active Profile
                  </Badge>
                ) : (
                  <Badge variant="success">
                    <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    No Direct Conflict Found
                  </Badge>
                )}
              </div>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                {safety.findings[0]?.title}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-8">
        <Tabs defaultValue="monograph">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="monograph">Clinical Monograph</TabsTrigger>
            <TabsTrigger value="safety-checker">Personalized Safety Checker</TabsTrigger>
            <TabsTrigger value="plain-language">Plain-Language Explainer</TabsTrigger>
            <TabsTrigger value="pharmacy-stock">Local Pharmacy Stock</TabsTrigger>
          </TabsList>

          <TabsContent value="monograph" className="mt-6 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="text-xs text-muted-foreground">Active Ingredients &amp; Strength</div>
                <div className="mt-2 space-y-1">
                  {medicine.activeIngredients.map((ing) => (
                    <div key={ing.name} className="text-sm font-medium text-foreground">
                      {ing.name}{" "}
                      <span className="tabular-nums text-muted-foreground">
                        ({ing.strength})
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <div className="text-xs text-muted-foreground">Manufacturer &amp; GMP</div>
                <div className="mt-2 text-sm font-medium text-foreground">
                  {medicine.manufacturer.name} ({medicine.manufacturer.country})
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {medicine.manufacturer.gmpStatus}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <div className="text-xs text-muted-foreground">Form &amp; Route</div>
                <div className="mt-2 text-sm font-medium text-foreground">
                  {medicine.dosageForm}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Route: {medicine.routeOfAdministration} · {medicine.pregnancyCategory}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <div className="text-xs text-muted-foreground">Regulatory Approvals</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {medicine.regulatoryApprovals.map((body) => (
                    <Badge key={body} variant="outline">
                      {body}
                    </Badge>
                  ))}
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  Regions: {medicine.regionsAvailable.slice(0, 3).join(", ")}
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-border bg-card p-6 lg:col-span-7 space-y-5">
                <div>
                  <h2 className="text-base font-semibold text-foreground">
                    Why this medicine is prescribed
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {medicine.whyPrescribed}
                  </p>
                </div>

                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-medium text-foreground">
                    Diseases and medical conditions treated
                  </h3>
                  <ul className="mt-2 grid gap-1.5 sm:grid-cols-2 text-sm text-muted-foreground list-disc pl-5">
                    {medicine.treatedConditions.map((cond) => (
                      <li key={cond}>{cond}</li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-medium text-foreground">
                      Suitable candidates
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                      {medicine.suitableCandidates}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-foreground">
                      Who should avoid or use with caution
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                      {medicine.avoidOrCaution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 lg:col-span-5 space-y-4">
                <h2 className="text-base font-semibold text-foreground">
                  Dosage &amp; Administration Reference
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="border-b border-border pb-3">
                    <div className="text-xs font-medium text-muted-foreground">Adult dosing</div>
                    <p className="mt-1 text-foreground leading-relaxed">
                      {medicine.dosageAdministration.adult}
                    </p>
                  </div>
                  <div className="border-b border-border pb-3">
                    <div className="text-xs font-medium text-muted-foreground">Pediatric dosing</div>
                    <p className="mt-1 text-foreground leading-relaxed">
                      {medicine.dosageAdministration.pediatric}
                    </p>
                  </div>
                  <div className="border-b border-border pb-3">
                    <div className="text-xs font-medium text-muted-foreground">Renal adjustment</div>
                    <p className="mt-1 text-foreground leading-relaxed">
                      {medicine.dosageAdministration.renalAdjustment}
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Source: {medicine.dosageAdministration.referenceSource}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-6 space-y-4">
                <h2 className="text-base font-semibold text-foreground">
                  Side Effects &amp; Adverse Reactions
                </h2>
                <div>
                  <h3 className="text-sm font-medium text-foreground">Common side effects</h3>
                  <ul className="mt-1.5 space-y-1 text-sm text-muted-foreground list-disc pl-5">
                    {medicine.sideEffects.common.map((ef) => (
                      <li key={ef}>{ef}</li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-medium text-red-700">
                    Serious adverse reactions (seek urgent medical evaluation)
                  </h3>
                  <ul className="mt-1.5 space-y-1 text-sm text-muted-foreground list-disc pl-5">
                    {medicine.sideEffects.serious.map((ef) => (
                      <li key={ef}>{ef}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 space-y-4">
                <h2 className="text-base font-semibold text-foreground">
                  Contraindications, Precautions &amp; Potential Harm Reasons
                </h2>
                <div>
                  <h3 className="text-sm font-medium text-foreground">Contraindications</h3>
                  <ul className="mt-1.5 space-y-1 text-sm text-muted-foreground list-disc pl-5">
                    {medicine.contraindications.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-medium text-foreground">Clinical precautions</h3>
                  <ul className="mt-1.5 space-y-1 text-sm text-muted-foreground list-disc pl-5">
                    {medicine.precautions.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-medium text-foreground">
                    Why this medicine can be harmful in specific patients
                  </h3>
                  <ul className="mt-1.5 space-y-1 text-sm text-muted-foreground list-disc pl-5">
                    {medicine.potentialHarmReasons.map((reason) => (
                      <li key={reason}>{reason}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-border bg-card p-6 lg:col-span-7">
                <h2 className="text-base font-semibold text-foreground mb-4">
                  Documented Drug-to-Drug Interactions
                </h2>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Interacting Agent</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Mechanism &amp; Guidance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {medicine.drugInteractions.map((inter) => (
                      <TableRow key={inter.drug}>
                        <TableCell className="font-medium text-foreground align-top">
                          {inter.drug}
                        </TableCell>
                        <TableCell className="align-top">
                          <Badge
                            variant={
                              inter.severity === "Major"
                                ? "destructive"
                                : inter.severity === "Moderate"
                                  ? "warning"
                                  : "secondary"
                            }
                          >
                            {inter.severity}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground leading-relaxed">
                          <p>{inter.mechanism}</p>
                          <p className="mt-1 font-medium text-foreground">
                            {inter.clinicalAdvice}
                          </p>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 lg:col-span-5">
                <h2 className="text-base font-semibold text-foreground mb-4">
                  Available Generic Alternatives
                </h2>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Region</TableHead>
                      <TableHead className="text-right">Strength</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {medicine.genericAlternatives.map((alt) => (
                      <TableRow key={alt.name}>
                        <TableCell>
                          <div className="font-medium text-foreground">{alt.name}</div>
                          <div className="text-xs text-muted-foreground">{alt.manufacturer}</div>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {alt.region}
                        </TableCell>
                        <TableCell className="text-right text-xs tabular-nums text-foreground">
                          {alt.strength}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="safety-checker" className="mt-6">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="rounded-xl border border-border bg-card p-6 lg:col-span-5 space-y-5">
                <h2 className="text-base font-semibold text-foreground">
                  Your Patient Safety Profile
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="detail-age">Age (years)</Label>
                    <Input
                      id="detail-age"
                      type="number"
                      value={safetyProfile.age}
                      onChange={(e) =>
                        setSafetyProfile((p) => ({ ...p, age: e.target.value }))
                      }
                      className="tabular-nums"
                    />
                  </div>
                  <div className="flex items-end pb-2">
                    <div className="flex items-center gap-2.5">
                      <Switch
                        id="detail-preg"
                        checked={safetyProfile.pregnantOrNursing}
                        onCheckedChange={(checked) =>
                          setSafetyProfile((p) => ({
                            ...p,
                            pregnantOrNursing: checked,
                          }))
                        }
                      />
                      <Label htmlFor="detail-preg" className="cursor-pointer">
                        Pregnant / nursing
                      </Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Allergies</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {COMMON_ALLERGY_OPTIONS.map((allergy) => (
                      <label
                        key={allergy}
                        className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs cursor-pointer hover:bg-secondary/60"
                      >
                        <Checkbox
                          checked={safetyProfile.allergies.includes(allergy)}
                          onCheckedChange={() =>
                            setSafetyProfile((p) => ({
                              ...p,
                              allergies: toggleItem(p.allergies, allergy),
                            }))
                          }
                        />
                        <span className="truncate">{allergy}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Medical conditions</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {COMMON_CONDITION_OPTIONS.map((cond) => (
                      <label
                        key={cond}
                        className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs cursor-pointer hover:bg-secondary/60"
                      >
                        <Checkbox
                          checked={safetyProfile.conditions.includes(cond)}
                          onCheckedChange={() =>
                            setSafetyProfile((p) => ({
                              ...p,
                              conditions: toggleItem(p.conditions, cond),
                            }))
                          }
                        />
                        <span className="truncate">{cond}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="detail-meds">Current medications (comma separated)</Label>
                  <Input
                    id="detail-meds"
                    value={safetyProfile.currentMedications.join(", ")}
                    onChange={(e) =>
                      setSafetyProfile((p) => ({
                        ...p,
                        currentMedications: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="rounded-xl border border-border bg-card p-6">
                  <h2 className="text-base font-semibold text-foreground">
                    Safety Screening Assessment for {medicine.primaryBrand}
                  </h2>
                  <div className="mt-4 space-y-3">
                    {safety.findings.map((f, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-border bg-background p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-sm font-medium">
                            {f.level === "high" ? (
                              <ShieldAlert className="h-4 w-4 text-red-700" strokeWidth={1.5} />
                            ) : f.level === "moderate" ? (
                              <AlertTriangle className="h-4 w-4 text-amber-700" strokeWidth={1.5} />
                            ) : (
                              <CheckCircle2 className="h-4 w-4 text-emerald-700" strokeWidth={1.5} />
                            )}
                            <span className="text-foreground">{f.title}</span>
                          </div>
                          <Badge variant="outline">{f.sourceCategory}</Badge>
                        </div>
                        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                          {f.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="plain-language" className="mt-6">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-border bg-card p-6 lg:col-span-5 space-y-2">
                <h2 className="text-base font-semibold text-foreground mb-3">
                  Ask About {medicine.primaryBrand}
                </h2>
                {explainerTopics.map((topic, idx) => (
                  <button
                    key={topic.question}
                    type="button"
                    onClick={() => setSelectedQuestionIdx(idx)}
                    className={`flex w-full items-center gap-2.5 rounded-lg border px-3.5 py-3 text-left text-sm transition-colors cursor-pointer ${
                      selectedQuestionIdx === idx
                        ? "border-primary bg-secondary text-foreground font-medium"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <HelpCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    <span>{topic.question}</span>
                  </button>
                ))}
              </div>

              <div className="rounded-xl border border-border bg-card p-6 lg:col-span-7 space-y-5">
                <div>
                  <span className="text-xs text-muted-foreground">
                    Plain-language summary grounded in verified monograph
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-foreground">
                    {explainerTopics[selectedQuestionIdx].question}
                  </h3>
                  <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                    {explainerTopics[selectedQuestionIdx].answer}
                  </p>
                </div>

                <div className="border-t border-border pt-4">
                  <h4 className="text-sm font-medium text-foreground">
                    What to ask your doctor or pharmacist
                  </h4>
                  <ul className="mt-2 space-y-2 text-sm text-muted-foreground list-disc pl-5">
                    {medicine.plainLanguageSummary.questionsForDoctor.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="pharmacy-stock" className="mt-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-2 text-base font-semibold text-foreground">
                  <Building2 className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>Local Pharmacy Availability for {medicine.primaryBrand}</span>
                </div>
                <Button variant="outline" size="sm" onClick={() => navigate("/")}>
                  View Urgent Dispatch Network
                </Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pharmacy</TableHead>
                    <TableHead>Distance</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Units</TableHead>
                    <TableHead className="text-right">Delivery ETA</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {PHARMACIES.map((p) => {
                    const st = p.stockByMedicineId[medicine.id] ?? {
                      status: "Out of stock",
                      units: 0,
                      etaMinutes: 0,
                    };
                    return (
                      <TableRow key={p.id}>
                        <TableCell>
                          <div className="font-medium text-foreground">{p.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {p.city} · Open {p.openUntil}
                          </div>
                        </TableCell>
                        <TableCell className="tabular-nums text-muted-foreground">
                          {p.distanceKm.toFixed(1)} km
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              st.status === "In stock"
                                ? "success"
                                : st.status === "Low stock"
                                  ? "warning"
                                  : "destructive"
                            }
                          >
                            {st.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {st.units}
                        </TableCell>
                        <TableCell className="text-right tabular-nums text-muted-foreground">
                          {st.etaMinutes > 0 ? `${st.etaMinutes} min` : "—"}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
