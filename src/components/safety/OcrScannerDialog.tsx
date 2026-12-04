"use client";

import React, { useState } from "react";
import { Upload, CheckCircle2, AlertTriangle, ArrowRight, ScanLine } from "lucide-react";
import { MEDICINES } from "@/src/data/medicines";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { Badge } from "@/src/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";
import { Button } from "@/src/components/ui/button";

interface ScanPreset {
  id: string;
  label: string;
  extractedText: string;
  extractedStrength: string;
  extractedManufacturer: string;
  confidence: "high" | "uncertain";
  matchedIds: string[];
}

const SCAN_PRESETS: ScanPreset[] = [
  {
    id: "preset-augmentin",
    label: "Silver Blister Strip (AC 625)",
    extractedText: "AUGMENTIN 625 · Amoxicillin / Clavulanate · AC 625",
    extractedStrength: "500 mg / 125 mg",
    extractedManufacturer: "GlaxoSmithKline",
    confidence: "high",
    matchedIds: ["amoxicillin-clavulanate-625"],
  },
  {
    id: "preset-eliquis",
    label: "Calendar Pack (894 / 5)",
    extractedText: "ELIQUIS 5 mg · Apixaban · Imprint 894",
    extractedStrength: "5 mg",
    extractedManufacturer: "Bristol-Myers Squibb / Pfizer",
    confidence: "high",
    matchedIds: ["apixaban-5"],
  },
  {
    id: "preset-uncertain",
    label: "Partially Torn Foil (20 mg tablet)",
    extractedText: "AT... / LO... 20 mg · Film-coated tablet (partial text)",
    extractedStrength: "20 mg",
    extractedManufacturer: "Unreadable label region",
    confidence: "uncertain",
    matchedIds: ["atorvastatin-20", "omeprazole-20"],
  },
];

export function OcrScannerDialog() {
  const { ocrOpen, setOcrOpen, navigate } = useMediSafe();
  const [activePreset, setActivePreset] = useState<ScanPreset>(SCAN_PRESETS[0]);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const lower = file.name.toLowerCase();
    if (lower.includes("eliquis") || lower.includes("apixaban")) {
      setActivePreset(SCAN_PRESETS[1]);
    } else if (lower.includes("blur") || lower.includes("torn") || lower.includes("partial")) {
      setActivePreset(SCAN_PRESETS[2]);
    } else {
      setActivePreset(SCAN_PRESETS[0]);
    }
  };

  const matchedMedicines = activePreset.matchedIds
    .map((id) => MEDICINES.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const openMonograph = (id: string) => {
    setOcrOpen(false);
    navigate(`/medicines/${id}`);
  };

  return (
    <Dialog open={ocrOpen} onOpenChange={setOcrOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ScanLine className="h-5 w-5 text-primary" strokeWidth={1.5} />
            <span>Identify Medicine Packaging (OCR Concept)</span>
          </DialogTitle>
          <DialogDescription>
            Upload a photograph of a medicine strip, carton, or select a sample capture to see how MediSafe extracts imprint codes and handles uncertain matches.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-input bg-background p-6 text-center transition-colors hover:bg-secondary/50 cursor-pointer">
            <Upload className="h-6 w-6 text-muted-foreground" strokeWidth={1.5} />
            <span className="mt-2 text-sm font-medium text-foreground">
              {uploadedFileName
                ? `Selected image: ${uploadedFileName}`
                : "Upload strip or box photograph (JPG, PNG)"}
            </span>
            <span className="mt-1 text-xs text-muted-foreground">
              Client-side preview only — no image leaves your browser
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>

          <div className="space-y-2">
            <div className="text-xs font-medium text-muted-foreground">
              Or test a sample packaging capture
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {SCAN_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setUploadedFileName(null);
                    setActivePreset(preset);
                  }}
                  className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                    activePreset.id === preset.id
                      ? "border-primary bg-secondary font-medium text-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-medium text-foreground">Extracted Packaging Data</span>
              {activePreset.confidence === "high" ? (
                <Badge variant="success">
                  <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Exact registry match
                </Badge>
              ) : (
                <Badge variant="warning">
                  <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Uncertain match — confirmation required
                </Badge>
              )}
            </div>

            <div className="grid gap-2 rounded-lg border border-border bg-card p-3 text-xs">
              <div>
                <span className="text-muted-foreground">OCR Text: </span>
                <span className="font-medium text-foreground">{activePreset.extractedText}</span>
              </div>
              <div className="flex flex-wrap gap-4">
                <div>
                  <span className="text-muted-foreground">Strength: </span>
                  <span className="font-medium tabular-nums text-foreground">
                    {activePreset.extractedStrength}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Manufacturer: </span>
                  <span className="text-foreground">{activePreset.extractedManufacturer}</span>
                </div>
              </div>
            </div>

            {activePreset.confidence === "uncertain" && (
              <p className="text-xs text-amber-800 leading-relaxed">
                Multiple 20 mg medicines match the partial foil imprint. Confirm which packaging matches your strip before reading dosing or safety instructions:
              </p>
            )}

            <div className="space-y-2">
              {matchedMedicines.map((med) => (
                <div
                  key={med.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-3"
                >
                  <div>
                    <div className="text-sm font-medium text-foreground">
                      {med.primaryBrand} ({med.primaryStrength})
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {med.genericName} · {med.manufacturer.name} · Imprint {med.packagingSignature.imprintCode}
                    </div>
                  </div>
                  <Button size="sm" onClick={() => openMonograph(med.id)}>
                    <span>{activePreset.confidence === "uncertain" ? "Confirm" : "Open Monograph"}</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
