"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ScanLine,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

export function HeroSection() {
  const { navigate, setOcrOpen } = useMediSafe();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/medicines?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/medicines");
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-border bg-card">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="default" className="px-3 py-1">
            Worldwide Medicine Registry &amp; Safety Platform
          </Badge>

          <h1 className="mt-5 text-[clamp(2.35rem,4.5vw,3.85rem)] font-semibold leading-[1.07] tracking-tight text-foreground [text-wrap:balance]">
            Understand every medicine before you take it
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Verify packaging strips worldwide, screen medicines against your personal health profile, read plain-language clinical guidance, and find nearby pharmacy stock in seconds.
          </p>

          {/* Clean Hero Search + Primary Actions */}
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-2.5 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                strokeWidth={1.5}
              />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search any medicine, active ingredient, or brand"
                aria-label="Search medicines"
                className="h-12 pl-10 text-sm"
              />
            </div>
            <Button type="submit" size="lg" className="h-12 px-6">
              <span>Explore Registry</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Button>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm">
            <Button
              type="button"
              variant="outline"
              size="default"
              onClick={() => setOcrOpen(true)}
            >
              <ScanLine className="h-4 w-4" strokeWidth={1.5} />
              <span>Identify a Strip or Box</span>
            </Button>
            <button
              type="button"
              onClick={() => navigate("/about")}
              className="inline-flex items-center gap-1.5 px-2 py-2 font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <span>How clinical verification works</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Visual Showcase Preview Frame (Clean Product Presentation, not raw software controls) */}
        <div className="mx-auto mt-14 max-w-5xl rounded-2xl border border-border bg-background p-4 sm:p-6">
          <div className="grid gap-4 md:grid-cols-3">
            {/* Showcase Card 1: Identified Packaging */}
            <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    1. Strip Identification
                  </span>
                  <Badge variant="success">Verified Match</Badge>
                </div>
                <div className="mt-4 rounded-lg border border-border bg-slate-50 p-3.5">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                    <span>Augmentin 625</span>
                    <span className="tabular-nums">500 / 125 mg</span>
                  </div>
                  <div className="mt-3 grid grid-cols-4 gap-2">
                    {[0, 1, 2, 3].map((slot) => (
                      <div
                        key={slot}
                        className="flex h-6 items-center justify-center rounded-full border border-slate-300 bg-white"
                      >
                        <div className="h-2 w-3.5 rounded-full bg-slate-200" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
                Matches imprint codes and strength labels to verified monographs, confirming uncertain scans before showing results.
              </p>
            </div>

            {/* Showcase Card 2: Personal Safety Check */}
            <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    2. Personal Safety Screen
                  </span>
                  <Badge variant="outline">Profile Aware</Badge>
                </div>
                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-xs">
                    <span className="text-muted-foreground">Allergy screening</span>
                    <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Checked
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-xs">
                    <span className="text-muted-foreground">Drug interactions</span>
                    <span className="inline-flex items-center gap-1 font-medium text-amber-700">
                      <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                      1 Advisory
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-xs">
                    <span className="text-muted-foreground">Renal &amp; pregnancy rules</span>
                    <span className="font-medium text-foreground">Verified</span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
                Compares documented contraindications against your age, allergies, conditions, and active prescriptions.
              </p>
            </div>

            {/* Showcase Card 3: Plain-Language Summary */}
            <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    3. Plain-Language Guide
                  </span>
                  <Badge variant="secondary">Monograph Grounded</Badge>
                </div>
                <div className="mt-4 rounded-lg border border-border bg-background p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
                    <span>Why is this prescribed?</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Combines amoxicillin with clavulanate so bacteria resistant to standard penicillin can still be cleared effectively.
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
                Clear explanations of side effects, precautions, and exact questions to ask your doctor or pharmacist.
              </p>
            </div>
          </div>
        </div>

        {/* Authoritative Reference Strip */}
        <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-muted-foreground">
          <span>WHO Essential Medicines</span>
          <span aria-hidden="true">·</span>
          <span>FDA DailyMed</span>
          <span aria-hidden="true">·</span>
          <span>EMA Regulatory Monographs</span>
          <span aria-hidden="true">·</span>
          <span>PMDA &amp; TGA Safety Advisories</span>
        </div>
      </div>
    </section>
  );
}
