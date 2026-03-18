"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import {
  ArrowRight,
  Phone,
  MapPin,
  Clock,
  HelpCircle,
  Users,
  Stethoscope,
  Smartphone,
  Zap,
  AlignCenter,
  Eye,
  Anchor,
  Sparkles,
  Sun,
  Scan,
  AlertCircle,
} from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

/* ─────────────────────────── ANIMATED COUNTER ─────────────────────────── */
function AnimatedCounter({
  target,
  suffix = "",
  duration = 2,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef(null);
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) => Math.round(v));
  const [display, setDisplay] = useState("0");
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animate(motionVal, target, { duration, ease: "easeOut" });
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasAnimated, motionVal, target, duration]);

  useEffect(() => {
    const unsub = rounded.on("change", (v) => setDisplay(String(v)));
    return unsub;
  }, [rounded]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/* ─────────────────────────── WORD REVEAL ─────────────────────────── */
function WordReveal({
  text,
  startDelay = 0,
}: {
  text: string;
  className?: string;
  startDelay?: number;
}) {
  const words = text.split(" ");
  return (
    <>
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
    </>
  );
}

/* ─────────────────────────── DATA ─────────────────────────── */
const stats = [
  { target: 2500, suffix: "+", label: "Sonrisas Transformadas" },
  { target: 15, suffix: "+", label: "Años de Experiencia" },
  { target: 98, suffix: "%", label: "Satisfacción del Paciente" },
  { target: 15, suffix: "+", label: "Tratamientos Especializados" },
];

const featuredTreatments = [
  { icon: Zap, name: "Endodoncia avanzada", desc: "Tratamiento de conductos con tecnología de última generación" },
  { icon: AlignCenter, name: "Ortodoncia", desc: "Corrección dental para niños y adultos con las mejores técnicas" },
  { icon: Eye, name: "Invisalign", desc: "Ortodoncia invisible para una sonrisa perfecta sin brackets" },
  { icon: Anchor, name: "Implantes dentales", desc: "Soluciones permanentes con implantes de titanio de alta calidad" },
  { icon: Sparkles, name: "Estética dental", desc: "Transformamos tu sonrisa con tratamientos de vanguardia" },
  { icon: Sun, name: "Blanqueamiento", desc: "Sonrisa más blanca y luminosa con técnicas seguras" },
  { icon: Scan, name: "TAC 3D", desc: "Diagnósticos de máxima precisión con tomografía 3D" },
  { icon: AlertCircle, name: "Urgencias dentales", desc: "Atención inmediata para emergencias bucodentales" },
];

const quickLinks = [
  {
    icon: HelpCircle,
    title: "Preguntas frecuentes",
    description:
      "Te ayudamos a resolver las preguntas más frecuentes en odontología.",
    href: "/preguntas-frecuentes",
  },
  {
    icon: Users,
    title: "Nuestro equipo",
    description:
      "Contamos con un equipo de especialistas en cada rama de la odontología.",
    href: "/la-clinica",
  },
  {
    icon: Stethoscope,
    title: "Tratamientos",
    description:
      "Conozca nuestros servicios profesionales de odontología.",
    href: "/tratamientos",
  },
];

/* ─────────────────── ANIMATION VARIANTS ─────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ═══════════════════════════ MAIN PAGE ═══════════════════════════ */
export default function PalmaDentistas() {
  return (
    <>
      <Navbar />

      {/* ═══════════════════ 1 · HERO ═══════════════════ */}
      <section className="relative h-screen h-[100dvh] w-full overflow-hidden flex items-center justify-center">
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
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,20,20,0.65) 0%, rgba(10,20,20,0.45) 30%, rgba(10,20,20,0.3) 50%, rgba(247,250,250,0.95) 100%)",
          }}
        />
        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, transparent 0%, transparent 10%, rgba(255,255,255,0.15) 25%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.15) 75%, transparent 90%, transparent 100%)",
          }}
        />
        <div className="absolute -top-[10%] right-[20%] w-[600px] h-[600px] bg-aqua/5 rounded-full blur-[120px] z-[3]" />

        <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center text-center px-6 py-10 md:px-14 md:py-14 lg:px-20 lg:py-16 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/25 max-w-5xl w-full [text-shadow:0_1px_6px_rgba(0,0,0,0.35)]"
            style={{
              boxShadow:
                "inset 0 1px 1px rgba(255,255,255,0.08), 0 16px 48px rgba(0,0,0,0.1)",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-full px-5 py-2.5 inline-flex items-center gap-3 bg-white/15 backdrop-blur-md border border-white/30 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-aqua-light animate-pulse" />
              <span className="text-xs font-body font-medium text-white tracking-wider uppercase">
                Clínica Dental en Palma de Mallorca
              </span>
            </motion.div>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-normal text-white leading-[1.1] tracking-tight mb-4"
              style={{
                textShadow:
                  "0 2px 8px rgba(0,0,0,0.3), 0 0 40px rgba(255,255,255,0.1)",
              }}
            >
              <WordReveal text="Clínica dental Palma Dentistas" startDelay={0.3} />
              <br />
              <span className="text-aqua-light">
                <WordReveal text="Dr. Ruslan Caula" startDelay={0.7} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="font-heading text-base sm:text-lg md:text-xl text-white leading-relaxed max-w-2xl mb-6"
              style={{ textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}
            >
              &ldquo;La sonrisa de un cliente satisfecho, es una de las mejores
              recompensas al esfuerzo por el trabajo bien hecho.&rdquo;
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Link
                href="/contacto"
                className="group bg-aqua hover:bg-aqua-light text-white rounded-full px-8 py-4 text-base font-medium font-body transition-all duration-300 hover:shadow-[0_0_30px_rgba(42,157,143,0.4)] flex items-center gap-2"
              >
                Pida una Cita Ahora
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/tratamientos"
                className="rounded-full px-8 py-4 text-base font-medium text-white font-body border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300"
                style={{ textShadow: "0 1px 3px rgba(0,0,0,0.3)" }}
              >
                Conozca Nuestros Tratamientos
              </Link>
            </motion.div>
          </motion.div>
        </div>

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

      {/* ═══════════════════ 2 · STATS ═══════════════════ */}
      <section className="py-16 lg:py-20 px-6 bg-bg-deep">
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-4xl md:text-5xl font-heading text-aqua mb-2">
                <AnimatedCounter target={s.target} suffix={s.suffix} />
              </p>
              <p className="font-body text-sm text-pearl-muted font-light">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ 3 · CLÍNICA DESCRIPTION ═══════════════════ */}
      <section className="relative py-24 lg:py-32 px-6 lg:px-16 bg-bg-deep overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute -left-[200px] top-1/3 w-[500px] h-[500px] bg-aqua/3 rounded-full blur-[160px]" />
        <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-mint/5 rounded-full blur-[120px]" />

        <div className="max-w-4xl mx-auto relative">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <span className="inline-block text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase">
              Conózcanos
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-heading text-pearl leading-tight mb-3"
          >
            Clínica dental{" "}
            <span className="text-gradient-aqua">Palma Dentistas.</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-xl md:text-2xl font-heading text-aqua-dark/70 mb-10"
          >
            ¿Necesita un dentista en Palma de Mallorca?
          </motion.p>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-[2px] bg-gradient-to-r from-aqua to-aqua-light mb-10 origin-left"
          />

          {/* Text paragraphs */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
            className="space-y-6 font-body text-base md:text-lg text-pearl-muted font-light leading-relaxed"
          >
            <motion.p variants={fadeUp} custom={0}>
              La clínica dental{" "}
              <strong className="font-medium text-pearl">
                Palma Dentistas
              </strong>{" "}
              está dirigida por el{" "}
              <strong className="font-medium text-pearl">
                Dr. Ruslan Caula
              </strong>
              , que acompañado por un amplio equipo de especialistas
              experimentados en las distintas ramas de la odontología, y un
              equipamiento tecnológico de última generación, ofrece servicios
              dentales de la máxima calidad a precios competitivos, a la amplia
              población de Palma de Mallorca.
            </motion.p>

            <motion.p variants={fadeUp} custom={1}>
              Somos dentistas con una dilatada experiencia en el cuidado dental
              de niños y adultos, cuya formación está siempre en continuo
              desarrollo para estar siempre a la vanguardia en los últimos
              avances en odontología, y conseguir con ello el reto más difícil,
              ser sus dentistas de confianza en Palma de Mallorca.
            </motion.p>

            <motion.p variants={fadeUp} custom={2}>
              Nuestra clínica dental, está situada muy cerca del centro de
              Palma, junto a la calle Aragón, donde ofrecemos nuestros servicios
              con un enfoque profesional, cálido y cercano.
            </motion.p>

            <motion.p variants={fadeUp} custom={3}>
              Nuestro equipamiento tecnológico es de última generación, donde
              entre otras ayudas técnicas, contamos con el recientemente
              incorporado{" "}
              <strong className="font-medium text-aqua-dark">TAC 3D</strong>,
              que nos permite realizar diagnósticos con la máxima precisión en
              una sola sesión, obteniendo así los mejores resultados posibles en
              los tratamientos que aplicamos.
            </motion.p>
          </motion.div>

          {/* ── Featured Treatments Grid ── */}
          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="flex items-end justify-between mb-10"
            >
              <div>
                <span className="inline-block text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-3">
                  Nuestros servicios
                </span>
                <h3 className="font-heading text-2xl md:text-3xl text-pearl">
                  Tratamientos <span className="text-gradient-aqua">destacados</span>
                </h3>
              </div>
              <Link
                href="/tratamientos"
                className="hidden sm:inline-flex items-center gap-2 font-body text-sm font-medium text-aqua hover:text-aqua-dark transition-colors group"
              >
                Ver todos
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredTreatments.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: i * 0.07 }}
                  className="glass-card rounded-2xl p-6 group hover:border-aqua/20 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(42,157,143,0.1)] hover:-translate-y-1"
                >
                  <div className="w-11 h-11 rounded-xl bg-aqua/8 flex items-center justify-center mb-5 group-hover:bg-aqua group-hover:shadow-[0_0_20px_rgba(42,157,143,0.2)] transition-all duration-500">
                    <t.icon className="w-5 h-5 text-aqua group-hover:text-white transition-colors duration-500" />
                  </div>
                  <h4 className="font-heading text-lg text-pearl mb-2 group-hover:text-aqua-dark transition-colors">
                    {t.name}
                  </h4>
                  <p className="font-body text-sm text-pearl-muted font-light leading-relaxed">
                    {t.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 text-center sm:hidden"
            >
              <Link
                href="/tratamientos"
                className="inline-flex items-center gap-2 font-body text-sm font-medium text-aqua hover:text-aqua-dark transition-colors group"
              >
                Ver todos los tratamientos
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* ── CTA Block ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mt-16 glass-aqua rounded-3xl p-8 md:p-12 text-center"
          >
            <h3 className="font-heading text-2xl md:text-3xl text-pearl mb-2">
              ¿Busca dentistas en Palma de Mallorca?
            </h3>
            <p className="font-heading text-lg text-aqua-dark mb-8">
              Pida una cita ahora.
            </p>

            <p className="font-body text-sm text-pearl-muted/70 uppercase tracking-wider mb-4">
              Llame a los teléfonos
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <a
                href="tel:+34971244600"
                className="inline-flex items-center gap-2.5 glass-card rounded-full px-6 py-3 font-body text-base font-medium text-pearl hover:text-aqua transition-colors group"
              >
                <Phone className="w-4 h-4 text-aqua group-hover:scale-110 transition-transform" />
                971 244 600
              </a>
              <a
                href="tel:+34636562588"
                className="inline-flex items-center gap-2.5 glass-card rounded-full px-6 py-3 font-body text-base font-medium text-pearl hover:text-aqua transition-colors group"
              >
                <Smartphone className="w-4 h-4 text-aqua group-hover:scale-110 transition-transform" />
                636 562 588
              </a>
            </div>

            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 bg-aqua hover:bg-aqua-light text-white rounded-full px-8 py-3.5 font-body text-sm font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(42,157,143,0.3)] group"
            >
              O envíe un formulario
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ 4 · DR. RUSLAN CAULA ═══════════════════ */}
      <section className="relative py-24 lg:py-32 px-6 lg:px-16 bg-bg-surface overflow-hidden">
        <div className="absolute right-[10%] top-[10%] w-[400px] h-[400px] bg-aqua/4 rounded-full blur-[150px]" />

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden aqua-glow">
                <Image
                  src="/123.jpeg"
                  alt="Dr. Ruslan Caula — Director de Palma Dentistas"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pearl/40 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <p className="font-heading text-2xl text-white mb-1">
                    Dr. Ruslan Caula
                  </p>
                  <p className="font-body text-sm text-white/70 font-light">
                    Director Médico &middot; Colegiado n.&deg; 892
                  </p>
                </div>
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-aqua/8 border border-aqua/15 -z-10" />
            </motion.div>

            {/* Text */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-4">
                  Nuestro Director
                </span>
                <h2 className="text-3xl md:text-4xl font-heading text-pearl leading-tight mb-8">
                  Dr. Ruslan Caula
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="glass-card rounded-2xl p-6 md:p-8 mb-8"
              >
                <p className="font-body text-base text-pearl-muted font-light leading-relaxed">
                  Visítanos y comprueba la calidad de los servicios de nuestra
                  clínica dental dirigida por el{" "}
                  <strong className="font-medium text-pearl">
                    Dr. Ruslan Caula
                  </strong>
                  , colegiado n.&deg; 892, con especialidad en estomatología y
                  con estudios en{" "}
                  <strong className="font-medium text-pearl">
                    La Habana, Cuba (1995)
                  </strong>{" "}
                  y en la{" "}
                  <strong className="font-medium text-pearl">
                    Universidad Europa de Madrid (2009)
                  </strong>
                  . Visite nuestra clínica y disfrute de una atención cálida y
                  personalizada.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.25 }}
              >
                <h3 className="font-heading text-xl md:text-2xl text-gradient-aqua mb-4">
                  Tus dentistas de confianza en Palma de Mallorca
                </h3>
                <p className="font-body text-base text-pearl-muted font-light leading-relaxed">
                  En la clínica dental{" "}
                  <strong className="font-medium text-pearl">
                    Palma Dentistas
                  </strong>
                  , dirigida por el Dr. Ruslan Caula, encontrará todos los
                  tratamientos odontológicos que usted necesita. Somos
                  especialistas experimentados.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ 5 · QUICK LINK CARDS ═══════════════════ */}
      <section className="py-20 lg:py-28 px-6 lg:px-16 bg-bg-deep">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-block text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-4">
              Descubra más
            </span>
            <h2 className="text-3xl md:text-4xl font-heading text-pearl">
              Explore nuestra clínica
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickLinks.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <Link
                  href={card.href}
                  className="group block glass-card rounded-2xl p-8 h-full hover:border-aqua/25 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(42,157,143,0.1)]"
                >
                  <div className="w-12 h-12 rounded-xl bg-aqua/8 flex items-center justify-center mb-6 group-hover:bg-aqua/15 transition-colors duration-300">
                    <card.icon className="w-5 h-5 text-aqua" />
                  </div>
                  <h3 className="font-heading text-xl text-pearl mb-3 group-hover:text-aqua-dark transition-colors">
                    {card.title}
                  </h3>
                  <p className="font-body text-sm text-pearl-muted font-light leading-relaxed mb-6">
                    {card.description}
                  </p>
                  <span className="inline-flex items-center gap-2 font-body text-sm font-medium text-aqua group-hover:gap-3 transition-all duration-300">
                    Leer más
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ 6 · DÓNDE ESTAMOS ═══════════════════ */}
      <section className="relative py-24 lg:py-32 px-6 lg:px-16 bg-bg-surface overflow-hidden">
        <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-aqua/3 rounded-full blur-[160px]" />

        <div className="max-w-6xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-block text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-4">
              Ubicación
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading text-pearl">
              Dónde estamos
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 flex flex-col justify-center"
            >
              <div className="glass-card rounded-2xl p-8 space-y-7">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-aqua/8 flex items-center justify-center shrink-0">
                    <MapPin className="w-4.5 h-4.5 text-aqua" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-pearl mb-1">
                      Dirección
                    </p>
                    <p className="font-body text-sm text-pearl-muted font-light leading-relaxed">
                      Calle Fausto Morell, 21 - bajo
                      <br />
                      C.P. 07005, Palma de Mallorca
                      <br />
                      (Baleares)
                    </p>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-aqua/8" />

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-aqua/8 flex items-center justify-center shrink-0">
                    <Phone className="w-4.5 h-4.5 text-aqua" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-pearl mb-1">
                      Teléfono
                    </p>
                    <a
                      href="tel:+34971244600"
                      className="block font-body text-sm text-pearl-muted font-light hover:text-aqua transition-colors"
                    >
                      +34 971 244 600
                    </a>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-aqua/8" />

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-aqua/8 flex items-center justify-center shrink-0">
                    <Smartphone className="w-4.5 h-4.5 text-aqua" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-pearl mb-1">
                      Móvil
                    </p>
                    <a
                      href="tel:+34636562588"
                      className="block font-body text-sm text-pearl-muted font-light hover:text-aqua transition-colors"
                    >
                      +34 636 562 588
                    </a>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-aqua/8" />

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-aqua/8 flex items-center justify-center shrink-0">
                    <Clock className="w-4.5 h-4.5 text-aqua" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-pearl mb-1">
                      Horario
                    </p>
                    <p className="font-body text-sm text-pearl-muted font-light">
                      Lunes a Viernes
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-3"
            >
              <div className="rounded-2xl overflow-hidden aqua-glow h-full min-h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3074.5!2d2.6508!3d39.5696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1297924b0e5d7c39%3A0x0!2sCalle+Fausto+Morell+21%2C+Palma+de+Mallorca!5e0!3m2!1ses!2ses!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "400px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Palma Dentistas"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
