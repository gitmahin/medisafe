"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MEDICINES } from "@/src/data/medicines";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { evaluateMedicineSafety } from "@/src/lib/safetyEngine";
import {
  MedicineFilterState,
  MedicineHeaderFilters,
} from "@/src/components/medicines/MedicineHeaderFilters";
import { MedicineSidebarFilters } from "@/src/components/medicines/MedicineSidebarFilters";
import { MedicineCard } from "@/src/components/medicines/MedicineCard";
import { Button } from "@/src/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/src/components/ui/sheet";

const DEFAULT_FILTERS: MedicineFilterState = {
  query: "",
  prescriptionStatus: "All",
  stockFilter: "All",
  sortBy: "name-asc",
  therapeuticClasses: [],
  dosageForms: [],
  routes: [],
  regulatoryBodies: [],
  regions: [],
  pregnancyCategories: [],
  manufacturers: [],
  onlyWithGenerics: false,
  hideProfileConflicts: false,
};

export function MedicinesPage() {
  const searchParams = useSearchParams();
  const { safetyProfile, setOcrOpen } = useMediSafe();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const initialQuery = searchParams.get("q") || "";
  const initialClass = searchParams.get("class") || "";

  const [filters, setFilters] = useState<MedicineFilterState>(() => ({
    ...DEFAULT_FILTERS,
    query: initialQuery,
    therapeuticClasses: initialClass ? [initialClass] : [],
  }));

  useEffect(() => {
    const q = searchParams.get("q") || "";
    const cls = searchParams.get("class") || "";
    setFilters((prev) => ({
      ...prev,
      query: q || prev.query,
      therapeuticClasses: cls ? [cls] : prev.therapeuticClasses,
    }));
  }, [searchParams]);

  const filteredMedicines = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    return MEDICINES.filter((med) => {
      if (q) {
        const haystack = [
          med.primaryBrand,
          ...med.brandNames,
          med.genericName,
          med.atcCode,
          med.therapeuticClass,
          med.manufacturer.name,
          ...med.activeIngredients.map((i) => i.name),
          ...med.treatedConditions,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (
        filters.prescriptionStatus !== "All" &&
        med.prescriptionStatus !== filters.prescriptionStatus
      ) {
        return false;
      }

      if (
        filters.stockFilter !== "All" &&
        med.localStockStatus !== filters.stockFilter
      ) {
        return false;
      }

      if (
        filters.therapeuticClasses.length > 0 &&
        !filters.therapeuticClasses.includes(med.therapeuticClass)
      ) {
        return false;
      }

      if (
        filters.dosageForms.length > 0 &&
        !filters.dosageForms.includes(med.dosageForm)
      ) {
        return false;
      }

      if (
        filters.routes.length > 0 &&
        !filters.routes.includes(med.routeOfAdministration)
      ) {
        return false;
      }

      if (
        filters.regulatoryBodies.length > 0 &&
        !filters.regulatoryBodies.some((body) =>
          med.regulatoryApprovals.includes(body as any)
        )
      ) {
        return false;
      }

      if (
        filters.regions.length > 0 &&
        !filters.regions.some((reg) => med.regionsAvailable.includes(reg))
      ) {
        return false;
      }

      if (
        filters.pregnancyCategories.length > 0 &&
        !filters.pregnancyCategories.includes(med.pregnancyCategory)
      ) {
        return false;
      }

      if (
        filters.manufacturers.length > 0 &&
        !filters.manufacturers.includes(med.manufacturer.name)
      ) {
        return false;
      }

      if (filters.onlyWithGenerics && med.genericAlternatives.length === 0) {
        return false;
      }

      if (filters.hideProfileConflicts) {
        const safety = evaluateMedicineSafety(med, safetyProfile);
        if (safety.overallStatus === "high") return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === "atc-asc") {
        return a.atcCode.localeCompare(b.atcCode);
      }
      if (filters.sortBy === "verified-desc") {
        return b.lastVerified.localeCompare(a.lastVerified);
      }
      return a.primaryBrand.localeCompare(b.primaryBrand);
    });
  }, [filters, safetyProfile]);

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <div className="min-h-screen bg-background">
      <MedicineHeaderFilters
        filters={filters}
        onChange={setFilters}
        totalCount={MEDICINES.length}
        filteredCount={filteredMedicines.length}
        onReset={resetFilters}
        onOpenMobileSidebar={() => setMobileFiltersOpen(true)}
        onOpenScanner={() => setOcrOpen(true)}
      />

      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">
              <MedicineSidebarFilters
                filters={filters}
                onChange={setFilters}
                onReset={resetFilters}
              />
            </div>
          </aside>

          <div className="lg:col-span-9">
            {filteredMedicines.length === 0 ? (
              <div className="rounded-xl border border-border bg-card p-10 text-center">
                <h2 className="text-base font-medium text-foreground">
                  No medicines match your current filter combination
                </h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Try clearing one or more clinical filters or searching by generic active ingredient.
                </p>
                <Button className="mt-5" variant="outline" onClick={resetFilters}>
                  Reset All Filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {filteredMedicines.map((medicine) => (
                  <MedicineCard key={medicine.id} medicine={medicine} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Filter Medicines</SheetTitle>
          </SheetHeader>
          <div className="mt-4">
            <MedicineSidebarFilters
              filters={filters}
              onChange={setFilters}
              onReset={resetFilters}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
