"use client";

import React from "react";
import {
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  MessageSquareText,
  ShieldAlert,
} from "lucide-react";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";

export function InteractiveSafetySection() {
  const { navigate } = useMediSafe();

  return (
    <section
      id="safety-checker-section"
      className="border-y border-border bg-card py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Two-Part Editorial Product Showcase: Safety Checker + Plain-Language Explainer */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <Badge variant="outline">Personalized Safety &amp; AI Explainer</Badge>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl [text-wrap:balance]">
              Tailored risk screening and answers anyone can understand
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Medical leaflets are written for specialists. MediSafe compares your age, allergies, medical conditions, and current medications against verified monograph contraindications—then explains every risk in plain language.
            </p>

            <div className="space-y-3 pt-2 text-sm">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary shrink-0" strokeWidth={1.5} />
                <span className="text-muted-foreground">
                  Highlights allergy cross-reactivity, pregnancy warnings, and drug-to-drug conflicts
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary shrink-0" strokeWidth={1.5} />
                <span className="text-muted-foreground">
                  Translates side effects and precautions strictly from curated medical sources
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary shrink-0" strokeWidth={1.5} />
                <span className="text-muted-foreground">
                  Prepares specific questions to bring to your doctor or pharmacist
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button onClick={() => navigate("/medicines/amoxicillin-clavulanate-625")}>
                <span>Try Live Safety Checker</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Button>
              <Button variant="outline" onClick={() => navigate("/signup")}>
                Set Up Profile
              </Button>
            </div>
          </div>

          {/* Right Visual Showcase Cards */}
          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {/* Showcase Card A: Personalized Risk Screen */}
            <div className="rounded-2xl border border-border bg-background p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">
                  Safety Screen Example
                </span>
                <Badge variant="destructive">
                  <ShieldAlert className="h-3 w-3" strokeWidth={1.5} />
                  Interaction Alert
                </Badge>
              </div>

              <div>
                <div className="text-base font-semibold text-foreground">
                  Eliquis (Apixaban 5 mg)
                </div>
                <div className="text-xs text-muted-foreground">
                  Patient profile: Age 68 · Taking daily Ibuprofen
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-lg border border-border bg-card p-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-red-700">
                    <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Major bleeding interaction</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    Combining apixaban with NSAIDs like ibuprofen increases stomach and systemic bleeding risk.
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-card p-3">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>No allergy conflict</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    Safe relative to documented penicillin allergy.
                  </p>
                </div>
              </div>
            </div>

            {/* Showcase Card B: Plain-Language Explainer */}
            <div className="rounded-2xl border border-border bg-background p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">
                  Plain-Language Assistant
                </span>
                <Badge variant="secondary">Verified Source</Badge>
              </div>

              <div className="rounded-lg border border-border bg-card p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <MessageSquareText className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
                  <span>Why might this medicine be harmful?</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Because apixaban prevents clots, taking over-the-counter ibuprofen or aspirin alongside it can make bruising or internal bleeding more likely.
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-3.5 space-y-1.5">
                <div className="text-xs font-medium text-foreground">
                  Questions for your pharmacist
                </div>
                <ul className="space-y-1 text-xs text-muted-foreground list-disc pl-4">
                  <li>Is acetaminophen safer for my joint pain?</li>
                  <li>Does my kidney lab score affect my dose?</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
