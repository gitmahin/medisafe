import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { AppChrome } from "@/src/components/layout/AppChrome";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "MediSafe — Worldwide Medicine Registry & Safety Reference",
  description:
    "Worldwide digital medicine registry with packaging identification, personal contraindication screening, plain-language medical explanations, and live local pharmacy stock.",
  openGraph: {
    title: "MediSafe — Worldwide Medicine Registry & Safety Reference",
    description:
      "Verify medicines worldwide, check drug interactions and personal contraindications, and locate live pharmacy stock.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body className="bg-background text-foreground antialiased font-sans selection:bg-teal-900/10 selection:text-teal-950">
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
