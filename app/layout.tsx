import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";
import ScrollToTop from "./components/ScrollToTop";

const dmSerif = DM_Serif_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Palma Dentistas | Dr. Ruslan Caula — Clínica Dental en Palma de Mallorca",
  description:
    "Clínica dental en Palma de Mallorca dirigida por el Dr. Ruslan Caula. Implantes, ortodoncia, Invisalign, blanqueamiento y más. Tecnología TAC 3D de última generación.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${dmSerif.variable} ${inter.variable} bg-bg-deep text-pearl font-body antialiased`}
      >
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
