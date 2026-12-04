"use client";

import React from "react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-primary shrink-0"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.75" />
                <path d="M12 7v10M7 12h10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
              <span className="text-base font-semibold tracking-tight text-foreground">
                MediSafe
              </span>
            </div>
            <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
              Worldwide medicine registry and safety reference. Information is curated from WHO Essential Medicines, FDA DailyMed, and EMA regulatory monographs for educational awareness and does not replace clinical diagnosis or prescribing.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/medicines" className="hover:text-foreground transition-colors">
                  Medicine Registry
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">
                  Clinical Methodology
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-foreground transition-colors">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">Account</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/login" className="hover:text-foreground transition-colors">
                  Log in
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-foreground transition-colors">
                  Create Patient Profile
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MediSafe Global Registry Concept. For informational and safety awareness use only.</p>
          <p className="tabular-nums">Sources: WHO EML · FDA DailyMed · EMA EPAR · PMDA</p>
        </div>
      </div>
    </footer>
  );
}
