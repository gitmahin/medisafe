"use client";

import React from "react";
import {
  ALL_DOSAGE_FORMS,
  ALL_MANUFACTURERS,
  ALL_REGIONS,
  ALL_REGULATORY_BODIES,
  THERAPEUTIC_CLASSES,
} from "@/src/data/medicines";
import { MedicineFilterState } from "@/src/components/medicines/MedicineHeaderFilters";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Label } from "@/src/components/ui/label";
import { Switch } from "@/src/components/ui/switch";
import { Button } from "@/src/components/ui/button";

interface MedicineSidebarFiltersProps {
  filters: MedicineFilterState;
  onChange: (updater: (prev: MedicineFilterState) => MedicineFilterState) => void;
  onReset: () => void;
}

const ROUTES = ["Oral", "Inhalation", "Intravenous / Subcutaneous"];
const PREGNANCY_CATEGORIES = ["Category A", "Category B", "Category C", "Category D", "Category X"];

export function MedicineSidebarFilters({
  filters,
  onChange,
  onReset,
}: MedicineSidebarFiltersProps) {
  const toggleArrayValue = (
    key:
      | "therapeuticClasses"
      | "dosageForms"
      | "routes"
      | "regulatoryBodies"
      | "regions"
      | "pregnancyCategories"
      | "manufacturers",
    value: string
  ) => {
    onChange((prev) => {
      const list = prev[key];
      return {
        ...prev,
        [key]: list.includes(value)
          ? list.filter((item) => item !== value)
          : [...list, value],
      };
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">Clinical Filters</h2>
        <Button variant="ghost" size="sm" onClick={onReset} className="h-7 px-2 text-xs">
          Clear
        </Button>
      </div>

      <div className="space-y-3 rounded-xl border border-border bg-card p-3.5">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="filter-generics" className="text-xs font-medium cursor-pointer">
            Generics available
          </Label>
          <Switch
            id="filter-generics"
            checked={filters.onlyWithGenerics}
            onCheckedChange={(checked) =>
              onChange((p) => ({ ...p, onlyWithGenerics: checked }))
            }
          />
        </div>
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="filter-safe-profile" className="text-xs font-medium cursor-pointer">
            Safe for my profile
          </Label>
          <Switch
            id="filter-safe-profile"
            checked={filters.hideProfileConflicts}
            onCheckedChange={(checked) =>
              onChange((p) => ({ ...p, hideProfileConflicts: checked }))
            }
          />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card px-4">
        <Accordion
          type="multiple"
          defaultValue={["class", "regulatory", "form", "route"]}
        >
          <AccordionItem value="class">
            <AccordionTrigger>Therapeutic Class</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {THERAPEUTIC_CLASSES.map((cls) => (
                  <label
                    key={cls}
                    className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <Checkbox
                      checked={filters.therapeuticClasses.includes(cls)}
                      onCheckedChange={() => toggleArrayValue("therapeuticClasses", cls)}
                    />
                    <span className="leading-snug">{cls}</span>
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="regulatory">
            <AccordionTrigger>Regulatory Approval</AccordionTrigger>
            <AccordionContent>
              <div className="grid grid-cols-2 gap-2">
                {ALL_REGULATORY_BODIES.map((body) => (
                  <label
                    key={body}
                    className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <Checkbox
                      checked={filters.regulatoryBodies.includes(body)}
                      onCheckedChange={() => toggleArrayValue("regulatoryBodies", body)}
                    />
                    <span>{body}</span>
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="form">
            <AccordionTrigger>Dosage Form</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {ALL_DOSAGE_FORMS.map((form) => (
                  <label
                    key={form}
                    className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <Checkbox
                      checked={filters.dosageForms.includes(form)}
                      onCheckedChange={() => toggleArrayValue("dosageForms", form)}
                    />
                    <span>{form}</span>
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="route">
            <AccordionTrigger>Route of Administration</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {ROUTES.map((route) => (
                  <label
                    key={route}
                    className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <Checkbox
                      checked={filters.routes.includes(route)}
                      onCheckedChange={() => toggleArrayValue("routes", route)}
                    />
                    <span>{route}</span>
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="region">
            <AccordionTrigger>World Region</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {ALL_REGIONS.map((region) => (
                  <label
                    key={region}
                    className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <Checkbox
                      checked={filters.regions.includes(region)}
                      onCheckedChange={() => toggleArrayValue("regions", region)}
                    />
                    <span>{region}</span>
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="pregnancy">
            <AccordionTrigger>Pregnancy Category</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {PREGNANCY_CATEGORIES.map((cat) => (
                  <label
                    key={cat}
                    className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <Checkbox
                      checked={filters.pregnancyCategories.includes(cat)}
                      onCheckedChange={() => toggleArrayValue("pregnancyCategories", cat)}
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="manufacturer" className="border-b-0">
            <AccordionTrigger>Manufacturer</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {ALL_MANUFACTURERS.map((mfg) => (
                  <label
                    key={mfg}
                    className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <Checkbox
                      checked={filters.manufacturers.includes(mfg)}
                      onCheckedChange={() => toggleArrayValue("manufacturers", mfg)}
                    />
                    <span>{mfg}</span>
                  </label>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
