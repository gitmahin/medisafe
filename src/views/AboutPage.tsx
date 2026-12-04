"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { Button } from "@/src/components/ui/button";

const AUTHORITATIVE_SOURCES = [
  {
    name: "WHO Essential Medicines List",
    scope: "Global core therapeutics, pediatric weight-based regimens, and international INN standards",
  },
  {
    name: "FDA DailyMed & Prescribing Labels",
    scope: "US boxed warnings, CYP450 interaction tables, renal dosing tiers, and NDC packaging imprints",
  },
  {
    name: "EMA European Public Assessment Reports",
    scope: "EU SmPC harmonized contraindications, pregnancy risk classification, and pharmacovigilance updates",
  },
  {
    name: "PMDA & TGA Regulatory Bulletins",
    scope: "Asia-Pacific regional safety advisories, excipient disclosures, and bioequivalence listings",
  },
];

export function AboutPage() {
  const { navigate } = useMediSafe();

  return (
    <div className="min-h-screen bg-background pb-20">
      <section className="border-b border-border bg-card py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-primary">About MediSafe</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl [text-wrap:balance]">
              Making verified medicine safety information readable for everyone
            </h1>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed sm:text-lg">
              Millions of patients hold medicine strips printed in unfamiliar brand names or dense clinical terminology. MediSafe bridges verified pharmacological monographs with everyday language, packaging identification, and local dispensary availability.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold text-foreground">
                Clinical Verification Standard
              </h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Every monograph inside MediSafe is structured from peer-reviewed regulatory labeling rather than uncurated web text. Plain-language summaries and safety screening rules strictly interpret documented monograph fields—never inventing off-label prescriptions or diagnostic conclusions.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold text-foreground">
                Authoritative Reference Sources
              </h2>
              <div className="mt-4 divide-y divide-border">
                {AUTHORITATIVE_SOURCES.map((src) => (
                  <div key={src.name} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="text-sm font-medium text-foreground">{src.name}</div>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {src.scope}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold text-foreground">
                Emergency Pharmacy &amp; Blood Relay Network
              </h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Beyond monograph lookup, MediSafe connects verified neighborhood dispensaries with hospital cold-chain couriers so patients and emergency wards can locate critical stock—including urgent blood products and time-sensitive injectables—without calling ten pharmacies by hand.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold text-foreground">
                Important Medical Disclaimer
              </h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                MediSafe is designed strictly for medicine information, packaging verification, and safety awareness. It does not provide independent medical diagnosis, replace pharmacist counseling, or prescribe treatment. Always consult a licensed physician or pharmacist before starting, stopping, or changing any medication.
              </p>
              <div className="mt-5">
                <Button onClick={() => navigate("/medicines")}>
                  <span>Explore Medicine Registry</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
