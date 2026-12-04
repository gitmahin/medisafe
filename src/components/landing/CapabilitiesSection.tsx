"use client";

import React from "react";
import { ArrowRight, BookOpen, Globe2, ScanLine, Layers } from "lucide-react";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { Badge } from "@/src/components/ui/badge";

export function CapabilitiesSection() {
  const { navigate, setOcrOpen } = useMediSafe();

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline">Core Capabilities</Badge>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl [text-wrap:balance]">
            One verified registry for brands, ingredients, and packaging worldwide
          </h2>
          <p className="mt-3 text-base text-muted-foreground leading-relaxed">
            Built so patients, caregivers, and pharmacists can read trustworthy medicine details in plain language.
          </p>
        </div>

        {/* Asymmetric Visual Showcase Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Card 1: Global Registry Showcase */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
            <div className="grid gap-6 md:grid-cols-12 items-center">
              <div className="md:col-span-6 space-y-3">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Globe2 className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Worldwide Brand &amp; Generic Mapping
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  See every brand name, active ingredient strength, manufacturer GMP status, regulatory approval, and verified generic alternative across regions.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/medicines")}
                  className="inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-primary hover:underline cursor-pointer"
                >
                  <span>Browse the registry</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              {/* Visual Snippet Card */}
              <div className="md:col-span-6 rounded-xl border border-border bg-background p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-foreground">Metformin HCl</div>
                    <div className="text-xs text-muted-foreground">500 mg · Film-coated tablet</div>
                  </div>
                  <Badge variant="secondary">WHO EML</Badge>
                </div>
                <div className="space-y-1.5 border-t border-border pt-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Global brands</span>
                    <span className="font-medium text-foreground">Glucophage, Diabex</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Approvals</span>
                    <span className="font-medium text-foreground">FDA · EMA · PMDA</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Generics</span>
                    <span className="font-medium text-primary">3 regional options</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: AI Packaging OCR Spotlight */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-primary">
                  <ScanLine className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <Badge variant="warning">Confirmation Guardrail</Badge>
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Photo Packaging Identification
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Upload a photo of a medicine strip or box. MediSafe reads imprint text and strength, and asks you to confirm whenever packaging is torn or uncertain.
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-border bg-background p-3.5 flex items-center justify-between gap-3">
              <div className="text-xs">
                <div className="font-medium text-foreground">Torn label protection</div>
                <div className="text-muted-foreground">Prompts confirmation on ambiguous matches</div>
              </div>
              <button
                type="button"
                onClick={() => setOcrOpen(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline shrink-0 cursor-pointer"
              >
                <span>Try scan</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Card 3: Multi-Faceted Search Showcase */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-primary">
                <Layers className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Deep Clinical Filtering
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Filter across therapeutic class, dosage form, route of administration, pregnancy safety category, regulatory body, and local stock availability.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              <Badge variant="secondary">Therapeutic Class</Badge>
              <Badge variant="secondary">Dosage Form</Badge>
              <Badge variant="secondary">FDA / EMA / WHO</Badge>
              <Badge variant="secondary">Pregnancy Category</Badge>
              <Badge variant="secondary">Rx / OTC</Badge>
            </div>
          </div>

          {/* Card 4: Authoritative Monograph Structure */}
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
            <div className="grid gap-6 md:grid-cols-12 items-center">
              <div className="md:col-span-6 space-y-3">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-primary">
                  <BookOpen className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Complete Safety &amp; Dosage Dossiers
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Read why a medicine is prescribed, suitable candidates, who should avoid it, serious vs common side effects, drug interactions, and renal dosing references.
                </p>
              </div>
              <div className="md:col-span-6 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-lg border border-border bg-background p-3">
                  <div className="font-medium text-foreground">Indications</div>
                  <div className="mt-0.5 text-muted-foreground">Conditions &amp; suitability</div>
                </div>
                <div className="rounded-lg border border-border bg-background p-3">
                  <div className="font-medium text-foreground">Interactions</div>
                  <div className="mt-0.5 text-muted-foreground">Major &amp; moderate pairs</div>
                </div>
                <div className="rounded-lg border border-border bg-background p-3">
                  <div className="font-medium text-foreground">Harm Mechanisms</div>
                  <div className="mt-0.5 text-muted-foreground">Clear risk explanations</div>
                </div>
                <div className="rounded-lg border border-border bg-background p-3">
                  <div className="font-medium text-foreground">Dosing Rules</div>
                  <div className="mt-0.5 text-muted-foreground">Adult, pediatric &amp; renal</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
