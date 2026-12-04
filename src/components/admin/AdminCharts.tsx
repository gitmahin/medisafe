"use client";

import React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  INTERACTION_SEVERITY_BY_CLASS,
  REGISTRY_ACTIVITY_MONTHLY,
} from "@/src/data/adminMetrics";

export function RegistryActivityChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            Safety Screenings &amp; Packaging Scans
          </h2>
          <p className="text-xs text-muted-foreground">
            Monthly patient safety checks vs OCR strip identifications (Jun–Nov 2026)
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-xs bg-[#0F766E]" />
            Safety checks
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-xs bg-[#64748B]" />
            Packaging OCR scans
          </span>
        </div>
      </div>

      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={REGISTRY_ACTIVITY_MONTHLY}
            margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
          >
            <CartesianGrid
              stroke="rgba(15, 23, 42, 0.08)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fill: "#64748B", fontSize: 12, fontFamily: "inherit" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#64748B", fontSize: 12, fontFamily: "inherit" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                borderColor: "rgba(15, 23, 42, 0.12)",
                borderRadius: "10px",
                fontSize: "12px",
                fontFamily: "inherit",
              }}
            />
            <Area
              type="monotone"
              dataKey="safetyChecks"
              name="Safety checks"
              stroke="#0F766E"
              strokeWidth={2}
              fill="#0F766E"
              fillOpacity={0.08}
            />
            <Area
              type="monotone"
              dataKey="ocrScans"
              name="Packaging OCR scans"
              stroke="#64748B"
              strokeWidth={1.75}
              fill="#64748B"
              fillOpacity={0.06}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function InteractionClassChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div>
        <h2 className="text-base font-semibold text-foreground">
          Interaction Alerts by Class
        </h2>
        <p className="text-xs text-muted-foreground">
          Major vs moderate alerts surfaced during screening
        </p>
      </div>

      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={INTERACTION_SEVERITY_BY_CLASS}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <CartesianGrid
              stroke="rgba(15, 23, 42, 0.08)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="category"
              tick={{ fill: "#64748B", fontSize: 11, fontFamily: "inherit" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#64748B", fontSize: 12, fontFamily: "inherit" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                borderColor: "rgba(15, 23, 42, 0.12)",
                borderRadius: "10px",
                fontSize: "12px",
                fontFamily: "inherit",
              }}
            />
            <Bar
              dataKey="majorAlerts"
              name="Major alerts"
              fill="#0F766E"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="moderateAlerts"
              name="Moderate alerts"
              fill="#CBD5E1"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
