"use client";

import React from "react";
import { Search, SlidersHorizontal, ScanLine, X } from "lucide-react";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { PrescriptionStatus } from "@/src/types/medicine";

export interface MedicineFilterState {
  query: string;
  prescriptionStatus: "All" | PrescriptionStatus;
  stockFilter: "All" | "In stock nearby" | "Limited stock";
  sortBy: "name-asc" | "atc-asc" | "verified-desc";
  therapeuticClasses: string[];
  dosageForms: string[];
  routes: string[];
  regulatoryBodies: string[];
  regions: string[];
  pregnancyCategories: string[];
  manufacturers: string[];
  onlyWithGenerics: boolean;
  hideProfileConflicts: boolean;
}

interface MedicineHeaderFiltersProps {
  filters: MedicineFilterState;
  onChange: (updater: (prev: MedicineFilterState) => MedicineFilterState) => void;
  totalCount: number;
  filteredCount: number;
  onReset: () => void;
  onOpenMobileSidebar: () => void;
  onOpenScanner: () => void;
}

export function MedicineHeaderFilters({
  filters,
  onChange,
  totalCount,
  filteredCount,
  onReset,
  onOpenMobileSidebar,
  onOpenScanner,
}: MedicineHeaderFiltersProps) {
  const activeTokens: { label: string; onRemove: () => void }[] = [];

  if (filters.query) {
    activeTokens.push({
      label: `Search: "${filters.query}"`,
      onRemove: () => onChange((p) => ({ ...p, query: "" })),
    });
  }
  if (filters.prescriptionStatus !== "All") {
    activeTokens.push({
      label: `Status: ${filters.prescriptionStatus}`,
      onRemove: () => onChange((p) => ({ ...p, prescriptionStatus: "All" })),
    });
  }
  if (filters.stockFilter !== "All") {
    activeTokens.push({
      label: filters.stockFilter,
      onRemove: () => onChange((p) => ({ ...p, stockFilter: "All" })),
    });
  }
  filters.therapeuticClasses.forEach((c) =>
    activeTokens.push({
      label: c,
      onRemove: () =>
        onChange((p) => ({
          ...p,
          therapeuticClasses: p.therapeuticClasses.filter((x) => x !== c),
        })),
    })
  );
  filters.dosageForms.forEach((f) =>
    activeTokens.push({
      label: f,
      onRemove: () =>
        onChange((p) => ({
          ...p,
          dosageForms: p.dosageForms.filter((x) => x !== f),
        })),
    })
  );
  filters.routes.forEach((r) =>
    activeTokens.push({
      label: `Route: ${r}`,
      onRemove: () =>
        onChange((p) => ({ ...p, routes: p.routes.filter((x) => x !== r) })),
    })
  );
  filters.regulatoryBodies.forEach((b) =>
    activeTokens.push({
      label: `Approved: ${b}`,
      onRemove: () =>
        onChange((p) => ({
          ...p,
          regulatoryBodies: p.regulatoryBodies.filter((x) => x !== b),
        })),
    })
  );
  filters.regions.forEach((reg) =>
    activeTokens.push({
      label: reg,
      onRemove: () =>
        onChange((p) => ({ ...p, regions: p.regions.filter((x) => x !== reg) })),
    })
  );
  filters.pregnancyCategories.forEach((cat) =>
    activeTokens.push({
      label: `Pregnancy ${cat}`,
      onRemove: () =>
        onChange((p) => ({
          ...p,
          pregnancyCategories: p.pregnancyCategories.filter((x) => x !== cat),
        })),
    })
  );
  filters.manufacturers.forEach((mfg) =>
    activeTokens.push({
      label: mfg,
      onRemove: () =>
        onChange((p) => ({
          ...p,
          manufacturers: p.manufacturers.filter((x) => x !== mfg),
        })),
    })
  );
  if (filters.onlyWithGenerics) {
    activeTokens.push({
      label: "Generics available",
      onRemove: () => onChange((p) => ({ ...p, onlyWithGenerics: false })),
    });
  }
  if (filters.hideProfileConflicts) {
    activeTokens.push({
      label: "Safe for my profile only",
      onRemove: () => onChange((p) => ({ ...p, hideProfileConflicts: false })),
    });
  }

  return (
    <div className="border-b border-border bg-card">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Worldwide Medicine Registry
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Showing <span className="font-medium tabular-nums text-foreground">{filteredCount}</span> of{" "}
              <span className="font-medium tabular-nums text-foreground">{totalCount}</span> curated global monographs
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden"
              onClick={onOpenMobileSidebar}
            >
              <SlidersHorizontal className="h-4 w-4" strokeWidth={1.5} />
              <span>Filters</span>
            </Button>
            <Button variant="outline" size="sm" onClick={onOpenScanner}>
              <ScanLine className="h-4 w-4" strokeWidth={1.5} />
              <span>Identify Packaging</span>
            </Button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              strokeWidth={1.5}
            />
            <Input
              value={filters.query}
              onChange={(e) =>
                onChange((p) => ({ ...p, query: e.target.value }))
              }
              placeholder="Search brand, generic, ingredient, ATC, or condition"
              aria-label="Search medicines registry"
              className="pl-9"
            />
          </div>

          <div className="md:col-span-4 flex items-center rounded-lg bg-secondary p-1 overflow-x-auto">
            {(["All", "Rx Only", "OTC", "Controlled"] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() =>
                  onChange((p) => ({ ...p, prescriptionStatus: status }))
                }
                className={`flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  filters.prescriptionStatus === status
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="md:col-span-3 grid grid-cols-2 gap-2">
            <Select
              value={filters.stockFilter}
              onValueChange={(val: "All" | "In stock nearby" | "Limited stock") =>
                onChange((p) => ({ ...p, stockFilter: val }))
              }
            >
              <SelectTrigger aria-label="Filter by local stock">
                <SelectValue placeholder="Stock" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All availability</SelectItem>
                <SelectItem value="In stock nearby">In stock nearby</SelectItem>
                <SelectItem value="Limited stock">Limited stock</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={filters.sortBy}
              onValueChange={(val: "name-asc" | "atc-asc" | "verified-desc") =>
                onChange((p) => ({ ...p, sortBy: val }))
              }
            >
              <SelectTrigger aria-label="Sort medicines">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">Name A–Z</SelectItem>
                <SelectItem value="atc-asc">ATC Code</SelectItem>
                <SelectItem value="verified-desc">Recently Verified</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {activeTokens.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-muted-foreground">Active filters:</span>
            {activeTokens.map((token) => (
              <button
                key={token.label}
                type="button"
                onClick={token.onRemove}
                className="cursor-pointer"
              >
                <Badge variant="outline" className="hover:bg-secondary">
                  <span>{token.label}</span>
                  <X className="h-3 w-3 text-muted-foreground" strokeWidth={1.5} />
                </Badge>
              </button>
            ))}
            <button
              type="button"
              onClick={onReset}
              className="ml-1 text-xs font-medium text-primary hover:underline cursor-pointer"
            >
              Reset all
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
