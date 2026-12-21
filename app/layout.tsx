import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Sandeep Dewan — Critical Care & ECMO, Fortis Memorial Research Institute, Gurugram",
  description:
    "Dr. Sandeep Dewan is Senior Director & Head of Critical Care at Fortis Memorial Research Institute, Gurugram, and Chairman of the ECMO Program, Fortis Healthcare (Delhi NCR).",
};

export const viewport: Viewport = { themeColor: "#1767d6" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${instrument.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
