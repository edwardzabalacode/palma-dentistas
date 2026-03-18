"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "La Clínica", href: "/la-clinica" },
  { label: "Tratamientos", href: "/tratamientos" },
  { label: "Preguntas Frecuentes", href: "/preguntas-frecuentes" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
];

export default function Navbar({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const useDarkText = variant === "light" || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 px-4 lg:px-8"
      >
        <div
          className={`flex items-center justify-between max-w-6xl mx-auto w-full transition-all duration-500 ease-out ${
            scrolled
              ? "mt-3 px-6 lg:px-8 py-3 rounded-full bg-white/80 backdrop-blur-xl border border-pearl/8 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
              : variant === "dark"
                ? "mt-5 px-6 lg:px-8 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/15"
                : "mt-5 px-6 lg:px-8 py-3 rounded-full bg-transparent"
          }`}
        >
          <Link href="/" className="flex flex-col leading-tight">
            <span
              className={`font-heading text-[1.1rem] tracking-[0.3em] transition-colors duration-500 ${
                useDarkText ? "text-pearl" : "text-white"
              }`}
            >
              PALMA
            </span>
            <span
              className={`font-body text-[0.55rem] tracking-[0.5em] uppercase font-light transition-colors duration-500 ${
                useDarkText ? "text-aqua" : "text-white/60"
              }`}
            >
              DENTISTAS
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => {
              const isActive = pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href));
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`font-body text-sm font-medium px-4 py-1.5 rounded-full transition-all duration-300 tracking-wide ${
                    isActive
                      ? useDarkText
                        ? "text-aqua bg-aqua/8"
                        : "text-white bg-white/15"
                      : useDarkText
                        ? "text-pearl-muted hover:text-aqua hover:bg-aqua/5"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/contacto"
              className="hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium font-body bg-aqua text-white hover:bg-aqua-light hover:shadow-[0_0_20px_rgba(42,157,143,0.25)] transition-all duration-300"
            >
              <Phone className="w-3.5 h-3.5" />
              Pide tu Cita
            </Link>
            <button
              className={`lg:hidden transition-colors duration-500 ${
                useDarkText ? "text-pearl" : "text-white"
              }`}
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menú"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-cream/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            <button
              className="absolute top-6 right-6 text-pearl"
              onClick={() => setMobileOpen(false)}
              aria-label="Cerrar menú"
            >
              <X className="w-7 h-7" />
            </button>
            {navLinks.map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}>
                <Link
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-3xl font-heading italic text-pearl hover:text-aqua transition-colors"
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <motion.a
              href="tel:+34971244600"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + navLinks.length * 0.08 }}
              className="mt-4 flex items-center gap-2 text-aqua font-body text-lg font-medium"
            >
              <Phone className="w-5 h-5" />
              971 244 600
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
