"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Phone,
  Smartphone,
  ArrowRight,
  Zap,
  AlignCenter,
  Eye,
  Anchor,
  Layers,
  Shield,
  Sparkles,
  HeartPulse,
  Sun,
  Lock,
  ShieldCheck,
  Wrench,
  Wind,
  AlertCircle,
  Scan,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const treatments = [
  { icon: Zap, name: "Endodoncia avanzada", description: "Tratamiento de conductos con tecnología de última generación para salvar piezas dentales dañadas." },
  { icon: AlignCenter, name: "Ortodoncia infantil y adultos", description: "Corrección dental con las técnicas más avanzadas para todas las edades." },
  { icon: Eye, name: 'Ortodoncia invisible "Invisalign"', description: "Alineadores transparentes para una sonrisa perfecta sin brackets visibles." },
  { icon: Anchor, name: "Implantes dentales", description: "Soluciones permanentes con implantes de titanio de alta calidad." },
  { icon: Layers, name: "Prótesis dentales", description: "Prótesis personalizadas para restaurar función y estética dental." },
  { icon: Shield, name: "Tratamientos periodontales", description: "Cuidado especializado de encías y tejidos de soporte dental." },
  { icon: HeartPulse, name: "Prevención bucodental", description: "Prevención y cuidado integral de la salud bucodental." },
  { icon: Sparkles, name: "Estética dental", description: "Transformamos tu sonrisa con tratamientos de vanguardia." },
  { icon: HeartPulse, name: "Higienista dental", description: "Limpieza profesional y programa de prevención bucodental." },
  { icon: Sun, name: "Blanqueamiento dental", description: "Sonrisa más blanca y luminosa con técnicas seguras y efectivas." },
  { icon: Lock, name: "Tratamiento del Bruxismo", description: "Soluciones para el rechinar nocturno y tensión mandibular." },
  { icon: ShieldCheck, name: "Tratamiento de la caries", description: "Detección temprana y restauraciones mínimamente invasivas." },
  { icon: Wrench, name: "Reconstrucción dental", description: "Restauración completa tras traumatismos y accidentes dentales." },
  { icon: Wind, name: "Tratamiento contra la halitosis", description: "Diagnóstico y solución del mal aliento desde su origen." },
  { icon: AlertCircle, name: "Urgencias dentales", description: "Atención inmediata para emergencias bucodentales." },
  { icon: Scan, name: "TAC 3D", description: "Diagnósticos de máxima precisión con tomografía computarizada tridimensional." },
];

/* ─────────────────────────── TREATMENT ROW ─────────────────────────── */
function TreatmentRow({
  treatment,
  index,
}: {
  treatment: (typeof treatments)[number];
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const Icon = treatment.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.03 }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={() => setOpen(!open)}
      className={`bg-cream cursor-pointer transition-colors duration-300 ${
        open ? "bg-white" : "hover:bg-white"
      }`}
    >
      <div className="flex items-center gap-4 md:gap-6 px-5 md:px-8 py-4 md:py-5">
        {/* Number */}
        <span className={`font-heading text-sm w-6 text-right transition-colors duration-300 ${
          open ? "text-aqua" : "text-aqua/30"
        }`}>
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Icon */}
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-400 ${
          open
            ? "bg-aqua shadow-[0_0_20px_rgba(42,157,143,0.2)]"
            : "bg-aqua/8"
        }`}>
          <Icon className={`w-4.5 h-4.5 transition-colors duration-400 ${
            open ? "text-white" : "text-aqua"
          }`} />
        </div>

        {/* Name */}
        <h3 className={`font-heading text-base md:text-lg flex-1 transition-colors duration-300 ${
          open ? "text-aqua-dark" : "text-pearl"
        }`}>
          {treatment.name}
        </h3>

        {/* Arrow indicator */}
        <ArrowRight className={`w-4 h-4 shrink-0 transition-all duration-300 ${
          open
            ? "text-aqua translate-x-0 opacity-100"
            : "text-aqua/0 -translate-x-2 opacity-0"
        }`} />
      </div>

      {/* Expandable description */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 md:px-8 pb-5 pt-0 pl-[4.5rem] md:pl-[6.5rem]">
              <div className="w-8 h-[1px] bg-aqua/20 mb-3" />
              <p className="font-body text-sm text-pearl-muted font-light leading-relaxed">
                {treatment.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function TratamientosPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      <Navbar variant="light" />

      <main className="bg-bg-deep">
        {/* ═══════════════════ HERO ═══════════════════ */}
        <section
          ref={heroRef}
          className="relative pt-28 lg:pt-36 pb-20 lg:pb-28 px-6 lg:px-16 overflow-hidden"
        >
          {/* Background decorations */}
          <div className="absolute inset-0 bg-gradient-to-b from-bg-surface via-bg-deep to-bg-deep" />
          <div className="absolute -right-[200px] -top-[100px] w-[600px] h-[600px] bg-aqua/5 rounded-full blur-[160px]" />
          <div className="absolute -left-[100px] bottom-0 w-[400px] h-[400px] bg-mint/5 rounded-full blur-[140px]" />

          {/* Decorative grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(42,157,143,1) 1px, transparent 1px), linear-gradient(90deg, rgba(42,157,143,1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="max-w-4xl mx-auto relative text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 rounded-full px-5 py-2.5 bg-aqua/8 border border-aqua/15 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-aqua animate-pulse" />
              <span className="text-xs font-body font-medium text-aqua tracking-wider uppercase">
                16 especialidades a su disposición
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-heading text-pearl leading-tight mb-6"
            >
              Tratamientos y servicios{" "}
              <span className="text-gradient-aqua">dentales</span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-20 h-[2px] bg-gradient-to-r from-transparent via-aqua to-transparent mx-auto mb-8"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-body text-lg text-pearl-muted font-light leading-relaxed max-w-2xl mx-auto mb-4"
            >
              En nuestra clínica dental{" "}
              <strong className="font-medium text-pearl">
                Palma Dentistas
              </strong>
              , disponemos de expertos altamente especializados en las
              diferentes ramas de la odontología, lo que nos permite ofrecerle
              tratamientos y servicios dentales de máxima confianza, calidad y
              profesionalidad, a precios de mercado competitivos.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-body text-base text-pearl-muted/70 font-light leading-relaxed max-w-2xl mx-auto"
            >
              No dude en contactar con nosotros si no encuentra el tratamiento
              que estaba buscando, estaremos encantados de atenderle e
              informarle sobre cualquier duda que tenga.
            </motion.p>
          </motion.div>
        </section>

        {/* ═══════════════════ TREATMENTS LIST ═══════════════════ */}
        <section className="py-12 lg:py-20 px-6 lg:px-16 relative">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[800px] bg-aqua/3 rounded-full blur-[200px] pointer-events-none" />

          <div className="max-w-4xl mx-auto relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-14"
            >
              <span className="inline-block text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-3">
                Nuestros servicios
              </span>
              <h2 className="text-2xl md:text-3xl font-heading text-pearl">
                Índice de tratamientos y servicios dentales
              </h2>
            </motion.div>

            {/* List items */}
            <div className="space-y-[1px] bg-aqua/[0.06] rounded-2xl overflow-hidden">
              {treatments.map((t, i) => (
                <TreatmentRow key={t.name} treatment={t} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ CTA FINAL ═══════════════════ */}
        <section className="py-24 lg:py-32 px-6 lg:px-16 relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-bg-deep via-bg-surface to-bg-surface" />
          <div className="absolute -right-[150px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-aqua/5 rounded-full blur-[160px]" />
          <div className="absolute -left-[100px] top-1/3 w-[300px] h-[300px] bg-mint/5 rounded-full blur-[120px]" />

          <div className="max-w-3xl mx-auto text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass-aqua rounded-3xl p-10 md:p-14">
                <span className="inline-block text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-5">
                  Reserve su cita
                </span>
                <h2 className="text-3xl md:text-4xl font-heading text-pearl mb-3">
                  ¿Necesita alguno de estos{" "}
                  <span className="text-gradient-aqua">
                    tratamientos?
                  </span>
                </h2>
                <p className="font-body text-base text-pearl-muted font-light leading-relaxed mb-10 max-w-xl mx-auto">
                  Contacte con nosotros y le asesoraremos sin compromiso.
                  Nuestro equipo de especialistas le atenderá de forma
                  personalizada.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                  <a
                    href="tel:+34971244600"
                    className="inline-flex items-center gap-2.5 glass-card rounded-full px-6 py-3.5 font-body text-base font-medium text-pearl hover:text-aqua transition-colors group"
                  >
                    <Phone className="w-4 h-4 text-aqua group-hover:scale-110 transition-transform" />
                    971 244 600
                  </a>
                  <a
                    href="tel:+34636562588"
                    className="inline-flex items-center gap-2.5 glass-card rounded-full px-6 py-3.5 font-body text-base font-medium text-pearl hover:text-aqua transition-colors group"
                  >
                    <Smartphone className="w-4 h-4 text-aqua group-hover:scale-110 transition-transform" />
                    636 562 588
                  </a>
                </div>

                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-2 bg-aqua hover:bg-aqua-light text-white rounded-full px-8 py-4 font-body text-base font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(42,157,143,0.4)] group"
                >
                  Pida una Cita Ahora
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
