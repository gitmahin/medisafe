"use client";

import React from "react";
import { ArrowRight, Building2, Droplets, MapPin, Truck } from "lucide-react";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";

export function PharmacyRelaySection() {
  const { navigate } = useMediSafe();

  return (
    <section id="pharmacy-network-section" className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Visual Cards */}
          <div className="order-2 lg:order-1 lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {/* Local Pharmacy Availability Card */}
            <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Building2 className="h-4 w-4 text-primary" strokeWidth={1.5} />
                  <span>Nearby Stock Check</span>
                </div>
                <Badge variant="success">Live Network</Badge>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-lg border border-border bg-background p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">Central Civic Pharmacy</span>
                    <span className="tabular-nums text-emerald-700 font-medium">42 units</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" strokeWidth={1.5} />
                      0.8 km · Open 24h
                    </span>
                    <span className="tabular-nums">22 min delivery</span>
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-background p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">St. Jude Dispensary</span>
                    <span className="tabular-nums text-emerald-700 font-medium">29 units</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" strokeWidth={1.5} />
                      1.9 km · Open 23:00
                    </span>
                    <span className="tabular-nums">30 min delivery</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Urgent Blood & Critical Medicine Dispatch Card */}
            <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Droplets className="h-4 w-4 text-red-700" strokeWidth={1.5} />
                  <span>Urgent Blood &amp; Relay</span>
                </div>
                <Badge variant="destructive">Priority Dispatch</Badge>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-lg border border-border bg-background p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">O-Negative Red Cells</span>
                    <span className="tabular-nums font-medium text-red-700">ETA 11 min</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Mercy General Trauma Ward · Cold-chain courier en route
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-background p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">Enoxaparin 40 mg</span>
                    <span className="tabular-nums font-medium text-amber-700">ETA 18 min</span>
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <Truck className="h-3 w-3 shrink-0" strokeWidth={1.5} />
                    <span>Dispensary verified, rider dispatched</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="order-1 lg:order-2 lg:col-span-5 space-y-5">
            <Badge variant="outline">Pharmacy Stock &amp; Emergency Delivery</Badge>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl [text-wrap:balance]">
              See live local pharmacy stock and connect urgent medical deliveries
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Once you confirm the right medicine, check which nearby licensed pharmacies hold verified stock—and connect critical needs like urgent blood units or time-sensitive injectables with local medical couriers.
            </p>
            <div>
              <Button variant="outline" onClick={() => navigate("/medicines")}>
                <span>Check Pharmacy Availability in Registry</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
