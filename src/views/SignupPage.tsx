"use client";

import React, { useState } from "react";
import Link from "next/link";
import { COMMON_ALLERGY_OPTIONS, COMMON_CONDITION_OPTIONS } from "@/src/data/medicines";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Checkbox } from "@/src/components/ui/checkbox";

export function SignupPage() {
  const { navigate, safetyProfile, setSafetyProfile, setUserSession } = useMediSafe();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const toggleItem = (list: string[], value: string) =>
    list.includes(value) ? list.filter((x) => x !== value) : [...list, value];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes("@") || password.length < 6) {
      setError("Complete your name, a valid email address, and a password of at least 6 characters.");
      return;
    }
    setError("");
    setUserSession({ name: fullName.trim(), role: "Patient", email });
    navigate("/medicines");
  };

  return (
    <div className="flex min-h-[calc(100vh-14rem)] items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Create your MediSafe profile
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Optional health profile fields pre-screen every medicine you inspect in the registry.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="signup-name">Full name</Label>
              <Input
                id="signup-name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jordan Patel"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="signup-age">Age (optional)</Label>
              <Input
                id="signup-age"
                type="number"
                value={safetyProfile.age}
                onChange={(e) =>
                  setSafetyProfile((p) => ({ ...p, age: e.target.value }))
                }
                className="tabular-nums"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="signup-email">Email address</Label>
              <Input
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jordan@example.org"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="signup-password">Password</Label>
              <Input
                id="signup-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                required
              />
            </div>
          </div>

          <div className="space-y-2 border-t border-border pt-4">
            <Label>Known allergies (optional)</Label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {COMMON_ALLERGY_OPTIONS.slice(0, 6).map((allergy) => (
                <label
                  key={allergy}
                  className="flex items-center gap-2 rounded-lg border border-border px-2.5 py-2 text-xs cursor-pointer hover:bg-secondary/60"
                >
                  <Checkbox
                    checked={safetyProfile.allergies.includes(allergy)}
                    onCheckedChange={() =>
                      setSafetyProfile((p) => ({
                        ...p,
                        allergies: toggleItem(p.allergies, allergy),
                      }))
                    }
                  />
                  <span className="truncate">{allergy}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Existing medical conditions (optional)</Label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {COMMON_CONDITION_OPTIONS.slice(0, 6).map((cond) => (
                <label
                  key={cond}
                  className="flex items-center gap-2 rounded-lg border border-border px-2.5 py-2 text-xs cursor-pointer hover:bg-secondary/60"
                >
                  <Checkbox
                    checked={safetyProfile.conditions.includes(cond)}
                    onCheckedChange={() =>
                      setSafetyProfile((p) => ({
                        ...p,
                        conditions: toggleItem(p.conditions, cond),
                      }))
                    }
                  />
                  <span className="truncate">{cond}</span>
                </label>
              ))}
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-red-700" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" className="w-full">
            Save Safety Profile &amp; Browse Registry
          </Button>
        </form>

        <div className="mt-6 border-t border-border pt-4 text-center text-xs text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}
