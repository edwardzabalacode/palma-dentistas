"use client";

import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";
import {
  Phone,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

/* ─────────────────────────── WORD REVEAL ─────────────────────────── */
function WordReveal({
  text,
  className = "",
  startDelay = 0,
}: {
  text: string;
  className?: string;
  startDelay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          initial={{ opacity: 0, y: 60, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.7,
            delay: startDelay + i * 0.08,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/* ─────────────────────────── DATA ─────────────────────────── */
const navLinks = [
  { label: "Inicio", href: "#hero" },
  { label: "La Clínica", href: "#clinica" },
  { label: "Tratamientos", href: "#tratamientos" },
  { label: "Dr. Ruslan", href: "#doctor" },
  { label: "Preguntas", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

/* ═══════════════════════════ MAIN PAGE ═══════════════════════════ */
export default function PalmaDentistas() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const sections = ["#contacto", "#faq", "#doctor", "#tratamientos", "#clinica", "#hero"];
      for (const id of sections) {
        const el = document.querySelector(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ═══════════════════ NAVBAR ═══════════════════ */}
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
              : "mt-5 px-6 lg:px-8 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/15"
          }`}
        >
          {/* Logo */}
          <a href="#hero" className="flex flex-col leading-tight">
            <span
              className={`font-heading text-[1.1rem] tracking-[0.3em] transition-colors duration-500 ${
                scrolled ? "text-pearl" : "text-white"
              }`}
            >
              PALMA
            </span>
            <span
              className={`font-body text-[0.55rem] tracking-[0.5em] uppercase font-light transition-colors duration-500 ${
                scrolled ? "text-aqua" : "text-white/60"
              }`}
            >
              DENTISTAS
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => {
              const isActive = activeSection === l.href;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className={`font-body text-sm font-medium px-4 py-1.5 rounded-full transition-all duration-300 tracking-wide ${
                    isActive
                      ? scrolled
                        ? "text-aqua bg-aqua/8"
                        : "text-white bg-white/15"
                      : scrolled
                        ? "text-pearl-muted hover:text-aqua hover:bg-aqua/5"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {l.label}
                </a>
              );
            })}
          </div>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium font-body bg-aqua text-white hover:bg-aqua-light hover:shadow-[0_0_20px_rgba(42,157,143,0.25)] transition-all duration-300"
            >
              <Phone className="w-3.5 h-3.5" />
              Pide tu Cita
            </a>
            <button
              className={`lg:hidden transition-colors duration-500 ${
                scrolled ? "text-pearl" : "text-white"
              }`}
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menú"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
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
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="text-3xl font-heading italic text-pearl hover:text-aqua transition-colors"
              >
                {l.label}
              </motion.a>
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

      {/* ═══════════════════ HERO ═══════════════════ */}
      <section
        id="hero"
        className="relative h-screen h-[100dvh] w-full overflow-hidden flex items-center justify-center"
      >
        {/* bg video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/hero-poster.jpeg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* gradient overlay — dark top → light bottom */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,20,20,0.65) 0%, rgba(10,20,20,0.45) 30%, rgba(10,20,20,0.3) 50%, rgba(247,250,250,0.95) 100%)",
          }}
        />

        {/* silver sheen — diagonal light reflection */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, transparent 0%, transparent 10%, rgba(255,255,255,0.15) 25%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.15) 75%, transparent 90%, transparent 100%)",
          }}
        />

        {/* aqua ambient glow */}
        <div className="absolute -top-[10%] right-[20%] w-[600px] h-[600px] bg-aqua/5 rounded-full blur-[120px] z-[3]" />

        {/* content */}
        <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center text-center px-8 py-10 md:px-14 md:py-14 lg:px-20 lg:py-16 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/25"
            style={{
              boxShadow:
                "inset 0 1px 1px rgba(255,255,255,0.08), 0 16px 48px rgba(0,0,0,0.1)",
            }}
          >
            {/* badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-full px-5 py-2.5 inline-flex items-center gap-3 bg-white/15 backdrop-blur-md border border-white/30 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-aqua-light animate-pulse" />
              <span className="text-xs font-body font-medium text-white/90 tracking-wider uppercase">
                Dentistas de confianza en Palma
              </span>
            </motion.div>

            {/* heading */}
            <h1
              className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-heading font-normal text-white leading-[0.95] tracking-tight mb-5"
              style={{
                textShadow:
                  "0 2px 8px rgba(192,192,192,0.3), 0 0 40px rgba(255,255,255,0.1)",
              }}
            >
              <WordReveal text="Tu Sonrisa," startDelay={0.3} />
              <br />
              <span className="italic text-aqua-light">
                <WordReveal text="Nuestra Pasión" startDelay={0.8} />
              </span>
            </h1>

            {/* subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="text-sm sm:text-base md:text-lg font-body font-normal text-white/75 leading-relaxed max-w-xl mb-8"
              style={{ textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}
            >
              Clínica dental dirigida por el Dr. Ruslan Caula — tecnología de
              última generación y atención personalizada en Palma de Mallorca.
            </motion.p>

            {/* ctas */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 1.6 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <a
                href="#contacto"
                className="group bg-aqua hover:bg-aqua-light text-white rounded-full px-8 py-4 text-base font-medium font-body transition-all duration-300 hover:shadow-[0_0_30px_rgba(42,157,143,0.4)] flex items-center gap-2"
              >
                Reserva tu Consulta
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#tratamientos"
                className="rounded-full px-8 py-4 text-base font-medium text-white font-body border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300"
                style={{ textShadow: "0 1px 3px rgba(0,0,0,0.3)" }}
              >
                Conozca Nuestros Tratamientos
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
        >
          <div className="relative w-[1px] h-12 bg-gradient-to-b from-aqua/50 to-transparent">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-aqua absolute -left-[2.5px]"
              animate={{ y: [0, 32] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
                repeatType: "reverse",
              }}
            />
          </div>
          <span className="text-xs font-body text-pearl-muted mt-3 tracking-widest uppercase">
            Descubre más
          </span>
        </motion.div>
      </section>

      {/* placeholder for remaining sections */}
      <section className="h-screen bg-bg-deep flex items-center justify-center">
        <p className="font-body text-pearl-muted text-lg">Secciones adicionales próximamente...</p>
      </section>
    </>
  );
}
