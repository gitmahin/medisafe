"use client";

import React from "react";
import { ArrowRight, ShieldAlert, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Medicine } from "@/src/types/medicine";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { evaluateMedicineSafety } from "@/src/lib/safetyEngine";
import { Badge } from "@/src/components/ui/badge";

interface MedicineCardProps {
  medicine: Medicine;
}

export function MedicineCard({ medicine }: MedicineCardProps) {
  const { navigate, safetyProfile } = useMediSafe();
  const safety = evaluateMedicineSafety(medicine, safetyProfile);

  return (
    <article
      onClick={() => navigate(`/medicines/${medicine.id}`)}
      className="group rounded-xl border border-border bg-card p-5 transition-[border-color,background-color] duration-150 hover:border-slate-300 cursor-pointer flex flex-col justify-between"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="secondary" className="tabular-nums">
              ATC {medicine.atcCode}
            </Badge>
            <Badge variant="outline">{medicine.prescriptionStatus}</Badge>
            <span className="text-muted-foreground">{medicine.dosageForm}</span>
          </div>
          <span className="tabular-nums">
            {medicine.regulatoryApprovals.slice(0, 3).join(" / ")}
          </span>
        </div>

        <div className="mt-3 flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
            {medicine.primaryBrand}
          </h3>
          <span className="text-sm font-medium tabular-nums text-foreground shrink-0">
            {medicine.primaryStrength}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          {medicine.genericName} · {medicine.therapeuticClass}
        </p>

        <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {medicine.whyPrescribed}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-border pt-3 text-xs">
          <div>
            <span className="text-muted-foreground">Manufacturer: </span>
            <span className="text-foreground font-medium">{medicine.manufacturer.name}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Pregnancy: </span>
            <span className="text-foreground font-medium">{medicine.pregnancyCategory}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Generics: </span>
            <span className="text-foreground font-medium tabular-nums">
              {medicine.genericAlternatives.length} listed
            </span>
          </div>
          <div>
            <span className="text-muted-foreground">Local stock: </span>
            <span
              className={`font-medium ${
                medicine.localStockStatus === "In stock nearby"
                  ? "text-emerald-700"
                  : "text-amber-700"
              }`}
            >
              {medicine.localStockStatus}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3 text-xs">
        {safety.overallStatus === "high" ? (
          <Badge variant="destructive">
            <ShieldAlert className="h-3.5 w-3.5" strokeWidth={1.5} />
            Profile alert
          </Badge>
        ) : safety.overallStatus === "moderate" ? (
          <Badge variant="warning">
            <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.5} />
            Review caution
          </Badge>
        ) : (
          <Badge variant="success">
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.5} />
            Profile clear
          </Badge>
        )}

        <span className="inline-flex items-center gap-1 font-medium text-primary">
          <span>Read Monograph</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
        </span>
      </div>
    </article>
  );
}
