"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MediSafeProvider } from "@/src/context/MediSafeContext";
import { SiteHeader } from "@/src/components/layout/SiteHeader";
import { SiteFooter } from "@/src/components/layout/SiteFooter";
import { OcrScannerDialog } from "@/src/components/safety/OcrScannerDialog";

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const isAdmin = pathname.startsWith("/admin");

  return (
    <MediSafeProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        {!isAdmin && <SiteFooter />}
        <OcrScannerDialog />
      </div>
    </MediSafeProvider>
  );
}
