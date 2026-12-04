"use client";

import React, { createContext, useContext, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { PatientSafetyProfile } from "@/src/types/medicine";

interface MediSafeContextValue {
  pathname: string;
  navigate: (path: string) => void;
  safetyProfile: PatientSafetyProfile;
  setSafetyProfile: React.Dispatch<React.SetStateAction<PatientSafetyProfile>>;
  userSession: { name: string; role: "Patient" | "Pharmacist / Admin"; email: string } | null;
  setUserSession: React.Dispatch<
    React.SetStateAction<{ name: string; role: "Patient" | "Pharmacist / Admin"; email: string } | null>
  >;
  ocrOpen: boolean;
  setOcrOpen: (open: boolean) => void;
}

const MediSafeContext = createContext<MediSafeContextValue | null>(null);

export function MediSafeProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const [ocrOpen, setOcrOpen] = useState(false);

  const [safetyProfile, setSafetyProfile] = useState<PatientSafetyProfile>({
    age: "38",
    pregnantOrNursing: false,
    allergies: [],
    conditions: [],
    currentMedications: ["Warfarin"],
  });

  const [userSession, setUserSession] = useState<{
    name: string;
    role: "Patient" | "Pharmacist / Admin";
    email: string;
  } | null>(null);

  const navigate = (path: string) => {
    router.push(path);
  };

  return (
    <MediSafeContext.Provider
      value={{
        pathname,
        navigate,
        safetyProfile,
        setSafetyProfile,
        userSession,
        setUserSession,
        ocrOpen,
        setOcrOpen,
      }}
    >
      {children}
    </MediSafeContext.Provider>
  );
}

export function useMediSafe() {
  const ctx = useContext(MediSafeContext);
  if (!ctx) throw new Error("useMediSafe must be used inside MediSafeProvider");
  return ctx;
}
