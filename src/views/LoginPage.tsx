"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useMediSafe } from "@/src/context/MediSafeContext";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";

export function LoginPage() {
  const { navigate, setUserSession } = useMediSafe();
  const [email, setEmail] = useState("claire.bennett@example.org");
  const [password, setPassword] = useState("••••••••••••");
  const [role, setRole] = useState<"Patient" | "Pharmacist / Admin">("Patient");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 6) {
      setError("Enter a valid email address and a password of at least 6 characters.");
      return;
    }
    setError("");
    const displayName =
      role === "Pharmacist / Admin" ? "Dr. M. Alverez" : "Claire Bennett";
    setUserSession({ name: displayName, role, email });
    navigate(role === "Pharmacist / Admin" ? "/admin" : "/medicines");
  };

  return (
    <div className="flex min-h-[calc(100vh-14rem)] items-center justify-center bg-background px-4 py-14">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Log in to MediSafe
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Access your saved patient safety profile or open the clinical verification console.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label>Account workspace</Label>
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-secondary p-1">
              {(["Patient", "Pharmacist / Admin"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setRole(option)}
                  className={`rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    role === option
                      ? "bg-card text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="login-email">Email address</Label>
            <Input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="login-password">Password</Label>
            <Input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-red-700" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" className="w-full">
            Continue as {role}
          </Button>
        </form>

        <div className="mt-6 border-t border-border pt-4 text-center text-xs text-muted-foreground">
          New to MediSafe?{" "}
          <Link href="/signup" className="font-medium text-primary hover:underline">
            Create a patient safety profile
          </Link>
        </div>
      </div>
    </div>
  );
}
