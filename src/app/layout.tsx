import type { Metadata } from "next";
import { Cormorant_Garamond, Aboreto } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const aboreto = Aboreto({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-aboreto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ellis Family Law — Divorce & Family Law Attorneys | Durham, Raleigh, Cary",
  description:
    "Board-certified family law specialists serving the Triangle. Compassionate, strategic representation for divorce, custody, and estate planning.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${aboreto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
