"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { Button } from "@/src/components/ui/button";

export function LandingCtaSection() {
  const { navigate } = useMediSafe();

  return (
    <section className="border-t border-border bg-card py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-background p-8 text-center sm:p-12">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl [text-wrap:balance]">
            Ready to look up a medicine or check a prescription
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed">
            Search the worldwide directory, scan a strip from your cabinet, or save your personal health profile for instant safety screening.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" onClick={() => navigate("/medicines")}>
              <span>Open Medicine Registry</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/signup")}>
              Create Safety Profile
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
