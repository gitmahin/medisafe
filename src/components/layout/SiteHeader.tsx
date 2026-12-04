"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ScanLine,
  ShieldAlert,
  BookOpen,
  Building2,
  Droplets,
  Menu,
  LogOut,
  UserCheck,
  LayoutDashboard,
} from "lucide-react";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { Button } from "@/src/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/src/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/src/components/ui/sheet";
import { Separator } from "@/src/components/ui/separator";

export function SiteHeader() {
  const { pathname, navigate, userSession, setUserSession, setOcrOpen } = useMediSafe();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-primary shrink-0"
          >
            <rect
              x="2"
              y="2"
              width="20"
              height="20"
              rx="5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M12 7v10M7 12h10"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-lg font-semibold tracking-tight text-foreground">
            MediSafe
          </span>
        </Link>

        {/* Shadcn NavigationMenu (Desktop) */}
        <div className="hidden lg:flex items-center">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Registry</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[480px] gap-2 p-4 md:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => handleNav("/medicines")}
                      className="flex flex-col items-start gap-1 rounded-lg p-3 text-left transition-colors hover:bg-secondary cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <BookOpen className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                        <span>Browse Worldwide Registry</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Search by generic name, brand, ATC code, regulatory authority, and therapeutic class.
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setOcrOpen(true)}
                      className="flex flex-col items-start gap-1 rounded-lg p-3 text-left transition-colors hover:bg-secondary cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <ScanLine className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                        <span>Identify Strip or Box</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Upload packaging imagery to match imprint codes, active strengths, and verified monographs.
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav("/medicines?class=Beta-Lactam%20Antibiotic")}
                      className="flex flex-col items-start gap-1 rounded-lg p-3 text-left transition-colors hover:bg-secondary cursor-pointer"
                    >
                      <span className="text-sm font-medium text-foreground">Antibiotics &amp; Anti-Infectives</span>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Beta-lactams, macrolides, and renal dosing adjustments.
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleNav("/medicines?class=Direct%20Factor%20Xa%20Inhibitor%20(Anticoagulant)")
                      }
                      className="flex flex-col items-start gap-1 rounded-lg p-3 text-left transition-colors hover:bg-secondary cursor-pointer"
                    >
                      <span className="text-sm font-medium text-foreground">Cardiovascular &amp; Anticoagulants</span>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        High-alert bleeding checks, statins, and blood pressure therapies.
                      </p>
                    </button>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Safety &amp; Relay</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[460px] gap-2 p-4">
                    <button
                      type="button"
                      onClick={() => {
                        if (pathname !== "/") {
                          handleNav("/#safety-checker-section");
                        } else {
                          document.getElementById("safety-checker-section")?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="flex items-start gap-3 rounded-lg p-3 text-left transition-colors hover:bg-secondary cursor-pointer"
                    >
                      <ShieldAlert className="mt-0.5 h-4 w-4 text-muted-foreground shrink-0" strokeWidth={1.5} />
                      <div>
                        <div className="text-sm font-medium text-foreground">Personal Safety Screener</div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Compare allergies, chronic conditions, and current medications against documented contraindications.
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (pathname !== "/") {
                          handleNav("/#pharmacy-network-section");
                        } else {
                          document.getElementById("pharmacy-network-section")?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="flex items-start gap-3 rounded-lg p-3 text-left transition-colors hover:bg-secondary cursor-pointer"
                    >
                      <Building2 className="mt-0.5 h-4 w-4 text-muted-foreground shrink-0" strokeWidth={1.5} />
                      <div>
                        <div className="text-sm font-medium text-foreground">Local Pharmacy Stock</div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Check real-time dispensary availability and courier dispatch windows nearby.
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (pathname !== "/") {
                          handleNav("/#pharmacy-network-section");
                        } else {
                          document.getElementById("pharmacy-network-section")?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="flex items-start gap-3 rounded-lg p-3 text-left transition-colors hover:bg-secondary cursor-pointer"
                    >
                      <Droplets className="mt-0.5 h-4 w-4 text-muted-foreground shrink-0" strokeWidth={1.5} />
                      <div>
                        <div className="text-sm font-medium text-foreground">Urgent Blood &amp; Critical Relay</div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Hospital blood component dispatch and urgent cold-chain pharmacy couriers.
                        </p>
                      </div>
                    </button>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link
                    href="/medicines"
                    className={
                      pathname.startsWith("/medicines") ? "text-foreground bg-secondary" : ""
                    }
                  >
                    Medicines
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link
                    href="/about"
                    className={pathname === "/about" ? "text-foreground bg-secondary" : ""}
                  >
                    About
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link
                    href="/admin"
                    className={pathname === "/admin" ? "text-foreground bg-secondary" : ""}
                  >
                    Admin Console
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Auth & Primary CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          {userSession ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  handleNav(userSession.role === "Pharmacist / Admin" ? "/admin" : "/medicines")
                }
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <UserCheck className="h-4 w-4" strokeWidth={1.5} />
                <span>{userSession.name}</span>
              </button>
              <Button variant="outline" size="sm" onClick={() => setUserSession(null)}>
                <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Sign out</span>
              </Button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap shrink-0"
              >
                Log in
              </Link>
              <Button size="sm" onClick={() => handleNav("/medicines")}>
                Explore Registry
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open navigation menu">
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>MediSafe Navigation</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-2">
                <Button
                  variant={pathname === "/" ? "secondary" : "ghost"}
                  className="justify-start"
                  onClick={() => handleNav("/")}
                >
                  Overview
                </Button>
                <Button
                  variant={pathname.startsWith("/medicines") ? "secondary" : "ghost"}
                  className="justify-start"
                  onClick={() => handleNav("/medicines")}
                >
                  <BookOpen className="h-4 w-4" strokeWidth={1.5} />
                  Medicine Registry
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start"
                  onClick={() => {
                    setMobileOpen(false);
                    setOcrOpen(true);
                  }}
                >
                  <ScanLine className="h-4 w-4" strokeWidth={1.5} />
                  Identify Strip or Box
                </Button>
                <Button
                  variant={pathname === "/about" ? "secondary" : "ghost"}
                  className="justify-start"
                  onClick={() => handleNav("/about")}
                >
                  About &amp; Sources
                </Button>
                <Button
                  variant={pathname === "/admin" ? "secondary" : "ghost"}
                  className="justify-start"
                  onClick={() => handleNav("/admin")}
                >
                  <LayoutDashboard className="h-4 w-4" strokeWidth={1.5} />
                  Admin Dashboard
                </Button>
                <Separator className="my-3" />
                {userSession ? (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setUserSession(null);
                      setMobileOpen(false);
                    }}
                  >
                    Sign out ({userSession.name})
                  </Button>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Button variant="outline" onClick={() => handleNav("/login")}>
                      Log in
                    </Button>
                    <Button onClick={() => handleNav("/signup")}>
                      Create Patient Profile
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
