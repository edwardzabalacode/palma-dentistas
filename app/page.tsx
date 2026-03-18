"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
  AnimatePresence,
} from "framer-motion";
import {
  Phone,
  Menu,
  X,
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
  ScanLine,
  Monitor,
  Camera,
  Glasses,
  Quote,
  ChevronDown,
  CheckCircle,
  MapPin,
  Clock,
  Send,
  Facebook,
  Youtube,
} from "lucide-react";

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
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) => Math.round(v));
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (isInView) {
      const controls = animate(motionVal, target, {
        duration,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, motionVal, target, duration]);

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

/* ─────────────────────────── 3D TILT CARD ─────────────────────────── */
function TiltCard({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotateX(-y * 10);
    setRotateY(x * 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay }}
      style={{
        perspective: "1000px",
        transformStyle: "preserve-3d",
        transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: "transform 0.15s ease-out",
      }}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────── FAQ ITEM ─────────────────────────── */
function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${
        open ? "border-aqua/20" : ""
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full p-6 text-left cursor-pointer"
      >
        <span className="font-heading text-lg text-pearl pr-4">{question}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-5 h-5 text-aqua flex-shrink-0" />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6">
              <p className="font-body text-sm text-pearl-muted font-light leading-relaxed">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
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

const techCards = [
  {
    icon: ScanLine,
    title: "TAC 3D",
    desc: "Diagnósticos de máxima precisión con tomografía computarizada en 3D en una sola sesión",
  },
  {
    icon: Monitor,
    title: "Radiología Digital",
    desc: "Imágenes digitales de alta resolución para diagnósticos más rápidos y precisos",
  },
  {
    icon: Camera,
    title: "Cámaras Intraorales",
    desc: "Visualización detallada del interior de la boca para mejor diagnóstico",
  },
  {
    icon: Glasses,
    title: "Imagen Estereoscópica",
    desc: "Gafas de imagen estereoscópica para procedimientos de alta precisión",
  },
];

const treatments = [
  { icon: Zap, title: "Endodoncia Avanzada", desc: "Tratamiento de conductos con tecnología de última generación" },
  { icon: AlignCenter, title: "Ortodoncia", desc: "Corrección dental para niños y adultos con las mejores técnicas" },
  { icon: Eye, title: "Invisalign", desc: "Ortodoncia invisible para una sonrisa perfecta sin brackets visibles" },
  { icon: Anchor, title: "Implantes Dentales", desc: "Soluciones permanentes con implantes de titanio de alta calidad" },
  { icon: Layers, title: "Prótesis Dentales", desc: "Prótesis personalizadas para restaurar función y estética" },
  { icon: Shield, title: "Tratamientos Periodontales", desc: "Cuidado especializado de encías y tejidos de soporte" },
  { icon: Sparkles, title: "Estética Dental", desc: "Transformamos tu sonrisa con tratamientos de vanguardia" },
  { icon: HeartPulse, title: "Higienista Dental", desc: "Limpieza profesional y prevención bucodental" },
  { icon: Sun, title: "Blanqueamiento Dental", desc: "Sonrisa más blanca y luminosa con técnicas seguras" },
  { icon: Lock, title: "Tratamiento del Bruxismo", desc: "Soluciones para el rechinar nocturno y tensión mandibular" },
  { icon: ShieldCheck, title: "Tratamiento de Caries", desc: "Detección temprana y restauraciones mínimamente invasivas" },
  { icon: Wrench, title: "Reconstrucción Dental", desc: "Restauración completa tras accidentes o traumatismos" },
  { icon: Wind, title: "Tratamiento Halitosis", desc: "Diagnóstico y solución del mal aliento desde su origen" },
  { icon: AlertCircle, title: "Urgencias Dentales", desc: "Atención inmediata para emergencias bucodentales" },
  { icon: Scan, title: "TAC 3D", desc: "Diagnósticos de precisión con tomografía computarizada tridimensional" },
];

const stats = [
  { target: 2500, suffix: "+", label: "Sonrisas Transformadas" },
  { target: 15, suffix: "+", label: "Años de Experiencia" },
  { target: 98, suffix: "%", label: "Satisfacción del Paciente" },
  { target: 15, suffix: "+", label: "Tratamientos Especializados" },
];

const faqItems = [
  {
    q: "¿Cuánto cuesta una primera consulta?",
    a: "La primera consulta de valoración tiene un coste muy accesible. Contacte con nosotros para conocer las tarifas actualizadas. Nuestro compromiso es ofrecer la máxima calidad a precios competitivos.",
  },
  {
    q: "¿Qué es el TAC 3D y para qué sirve?",
    a: "El TAC 3D es una tomografía computarizada que nos permite obtener imágenes tridimensionales de su boca con la máxima precisión en una sola sesión, facilitando diagnósticos más exactos y tratamientos más efectivos.",
  },
  {
    q: "¿Ofrecen facilidades de pago?",
    a: "Sí, ofrecemos diferentes opciones de financiación para que pueda realizar su tratamiento de forma cómoda. Consulte con nuestro equipo las condiciones disponibles.",
  },
  {
    q: "¿Cuánto dura un tratamiento de Invisalign?",
    a: "La duración del tratamiento de ortodoncia invisible Invisalign varía según cada caso, generalmente entre 6 y 18 meses. En su primera consulta evaluaremos su caso particular.",
  },
  {
    q: "¿Atienden urgencias dentales?",
    a: "Sí, disponemos de servicio de urgencias dentales. Llame al 971 244 600 o al móvil 636 562 588 y le atenderemos lo antes posible.",
  },
  {
    q: "¿Qué horario tiene la clínica?",
    a: "Nuestro horario de atención es de lunes a viernes. Contacte con nosotros para confirmar disponibilidad y reservar su cita en el horario que mejor le convenga.",
  },
];

const teamMembers = [
  {
    name: "Dr. Ruslan Caula",
    role: "Director Médico",
    specialty: "Estomatología General",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
  },
  {
    name: "Dra. Elena Martínez",
    role: "Ortodoncista",
    specialty: "Ortodoncia e Invisalign",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
  },
  {
    name: "Dr. Carlos Vega",
    role: "Implantólogo",
    specialty: "Implantes y Cirugía Oral",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80",
  },
  {
    name: "Laura Sánchez",
    role: "Higienista Dental",
    specialty: "Prevención y Limpieza",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964ac31?w=400&q=80",
  },
];

/* ═══════════════════════════ MAIN PAGE ═══════════════════════════ */
export default function PalmaDentistas() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      const sections = [
        "#contacto",
        "#equipo",
        "#faq",
        "#doctor",
        "#tratamientos",
        "#clinica",
        "#hero",
      ];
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

      {/* ═══════════════════ 1 · HERO ═══════════════════ */}
      <section
        id="hero"
        className="relative h-screen h-[100dvh] w-full overflow-hidden flex items-center justify-center"
      >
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
            className="flex flex-col items-center text-center px-6 py-10 md:px-14 md:py-14 lg:px-20 lg:py-16 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/25 max-w-5xl w-full"
            style={{
              boxShadow:
                "inset 0 1px 1px rgba(255,255,255,0.08), 0 16px 48px rgba(0,0,0,0.1)",
            }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-full px-5 py-2.5 inline-flex items-center gap-3 bg-white/15 backdrop-blur-md border border-white/30 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-aqua-light animate-pulse" />
              <span className="text-xs font-body font-medium text-white/90 tracking-wider uppercase">
                Clínica Dental en Palma de Mallorca
              </span>
            </motion.div>

            {/* Clinic name */}
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-normal text-white leading-[1.1] tracking-tight mb-4"
              style={{
                textShadow:
                  "0 2px 8px rgba(192,192,192,0.3), 0 0 40px rgba(255,255,255,0.1)",
              }}
            >
              <WordReveal text="Clínica dental Palma Dentistas" startDelay={0.3} />
              <br />
              <span className="italic text-aqua-light">
                <WordReveal text="Dr. Ruslan Caula" startDelay={0.7} />
              </span>
            </h1>

            {/* Quote */}
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="font-heading italic text-base sm:text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mb-6"
              style={{ textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}
            >
              &ldquo;La sonrisa de un cliente satisfecho, es una de las mejores
              recompensas al esfuerzo por el trabajo bien hecho.&rdquo;
            </motion.p>

            {/* Tech highlight */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 px-6 py-4 mb-8 max-w-2xl"
            >
              <p className="font-body text-sm sm:text-base font-medium text-aqua-light mb-1">
                Diagnósticos de precisión con la más alta tecnología
              </p>
              <p className="font-body text-xs sm:text-sm text-white/60 font-light">
                Disponemos de TAC 3D, radiología digital, cámaras intraorales,
                gafas de imagen estereoscópica, etc.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 1.8 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <a
                href="#contacto"
                className="group bg-aqua hover:bg-aqua-light text-white rounded-full px-8 py-4 text-base font-medium font-body transition-all duration-300 hover:shadow-[0_0_30px_rgba(42,157,143,0.4)] flex items-center gap-2"
              >
                Pida una Cita Ahora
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

      {/* ═══════════════════ 2 · LA CLÍNICA ═══════════════════ */}
      <section
        id="clinica"
        className="relative py-24 lg:py-32 px-6 lg:px-16 bg-bg-deep overflow-hidden"
      >
        <div className="absolute -right-[100px] top-1/4 w-[500px] h-[500px] bg-aqua/4 rounded-full blur-[150px]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-4">
            NUESTRA CLÍNICA
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading text-pearl leading-tight">
            Tecnología de
            <br />
            <span className="italic text-gradient-aqua">Última Generación</span>
          </h2>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — Quote + text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass-card rounded-3xl p-8 mb-8">
              <Quote className="w-8 h-8 text-aqua/30 mb-4" />
              <p className="font-heading italic text-xl lg:text-2xl text-pearl/80 leading-relaxed">
                &ldquo;La sonrisa de un cliente satisfecho, es una de las mejores
                recompensas al esfuerzo por el trabajo bien hecho.&rdquo;
              </p>
              <p className="font-body text-sm text-pearl-muted mt-4">
                — Dr. Ruslan Caula
              </p>
            </div>

            <div className="space-y-4">
              <p className="font-body text-base text-pearl-muted font-light leading-relaxed">
                La clínica dental Palma Dentistas está dirigida por el Dr. Ruslan
                Caula, que acompañado por un amplio equipo de especialistas
                experimentados en las distintas ramas de la odontología, y un
                equipamiento tecnológico de última generación, ofrece servicios
                dentales de la máxima calidad a precios competitivos a la amplia
                población de Palma de Mallorca.
              </p>
              <p className="font-body text-base text-pearl-muted font-light leading-relaxed">
                Nuestra clínica dental está situada muy cerca del centro de Palma,
                junto a la calle Aragón, donde ofrecemos nuestros servicios con un
                enfoque profesional, cálido y cercano.
              </p>
              <p className="font-body text-base text-pearl-muted font-light leading-relaxed">
                Nuestro equipamiento tecnológico es de última generación, donde
                entre otras ayudas técnicas, contamos con el recientemente
                incorporado TAC 3D, que nos permite realizar diagnósticos con la
                máxima precisión en una sola sesión.
              </p>
            </div>
          </motion.div>

          {/* Right — Tech cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {techCards.map((card, i) => (
              <TiltCard
                key={card.title}
                delay={i * 0.15}
                className="glass-card rounded-2xl p-6 hover:border-aqua/25 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-aqua/10 flex items-center justify-center mb-4 group-hover:bg-aqua/20 transition-colors duration-300">
                  <card.icon className="w-6 h-6 text-aqua" />
                </div>
                <h3 className="font-heading text-lg text-pearl mb-2 group-hover:text-aqua transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="font-body text-sm text-pearl-muted font-light leading-relaxed">
                  {card.desc}
                </p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ 3 · TRATAMIENTOS ═══════════════════ */}
      <section
        id="tratamientos"
        className="relative py-24 lg:py-32 px-6 lg:px-16 bg-bg-surface overflow-hidden"
      >
        <div className="absolute -left-[80px] top-1/3 w-[400px] h-[400px] bg-mint/5 rounded-full blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-4">
            NUESTROS TRATAMIENTOS
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading text-pearl leading-tight">
            Excelencia en Cada
            <br />
            <span className="italic text-gradient-aqua">Procedimiento</span>
          </h2>
          <p className="text-lg font-body font-light text-pearl-muted mt-6 max-w-xl mx-auto">
            Somos dentistas con una dilatada experiencia en el cuidado dental de
            niños y adultos, siempre a la vanguardia en los últimos avances.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {treatments.map((t, i) => (
            <TiltCard
              key={t.title}
              delay={i * 0.06}
              className="glass-card rounded-2xl p-6 group cursor-pointer hover:border-aqua/25 hover:shadow-[0_0_30px_rgba(42,157,143,0.06)] transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-aqua/10 flex items-center justify-center mb-4 group-hover:bg-aqua/20 transition-colors duration-300">
                <t.icon className="w-5 h-5 text-aqua" />
              </div>
              <h3 className="font-heading text-lg text-pearl mb-2 group-hover:text-aqua transition-colors duration-300">
                {t.title}
              </h3>
              <p className="font-body text-sm text-pearl-muted font-light leading-relaxed">
                {t.desc}
              </p>
              <p className="font-body text-xs text-aqua/60 mt-4 flex items-center gap-1 group-hover:text-aqua transition-colors">
                Saber más
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </p>
            </TiltCard>
          ))}
        </div>

        {/* Stats */}
        <div className="max-w-7xl mx-auto mt-20 pt-12 border-t border-aqua/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-heading text-4xl lg:text-5xl text-aqua">
                <AnimatedCounter target={s.target} suffix={s.suffix} />
              </p>
              <p className="font-body text-sm text-pearl-muted font-light mt-2">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ 4 · DR. RUSLAN CAULA ═══════════════════ */}
      <section
        id="doctor"
        className="relative py-24 lg:py-32 px-6 lg:px-16 bg-bg-deep overflow-hidden"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden aspect-[3/4] max-w-md mx-auto lg:mx-0"
          >
            <Image
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80"
              alt="Dr. Ruslan Caula"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pearl/30 to-transparent" />
            <div className="absolute inset-0 rounded-3xl border border-aqua/15" />
            <div className="absolute bottom-6 left-6 right-6 glass-aqua rounded-2xl p-4">
              <p className="font-body text-sm font-medium text-pearl">
                Colegiado n.° 892
              </p>
              <p className="font-body text-xs text-pearl-muted">
                Especialista en Estomatología
              </p>
            </div>
          </motion.div>

          {/* Right — Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-4">
              DIRECTOR MÉDICO
            </p>
            <h2 className="font-heading text-4xl md:text-5xl text-pearl mb-2">
              Dr. Ruslan Caula
            </h2>
            <p className="font-heading italic text-xl text-aqua mb-8">
              Especialista en Estomatología
            </p>

            <div className="space-y-4">
              <p className="font-body text-base text-pearl-muted font-light leading-relaxed">
                Visítanos y comprueba la calidad de los servicios de nuestra
                clínica dental dirigida por el Dr. Ruslan Caula, colegiado n.°
                892, con especialidad en estomatología.
              </p>
              <p className="font-body text-base text-pearl-muted font-light leading-relaxed">
                Con estudios en La Habana, Cuba (1995) y en la Universidad
                Europea de Madrid (2009), el Dr. Caula combina una formación
                internacional con una dilatada experiencia en el cuidado dental
                de niños y adultos.
              </p>
              <p className="font-body text-base text-pearl-muted font-light leading-relaxed">
                Su formación está siempre en continuo desarrollo para estar a la
                vanguardia en los últimos avances en odontología, y conseguir con
                ello el reto más difícil: ser sus dentistas de confianza en Palma
                de Mallorca.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-8">
              <span className="glass-card rounded-full px-4 py-2 font-body text-xs text-pearl-muted">
                La Habana, Cuba — 1995
              </span>
              <span className="glass-card rounded-full px-4 py-2 font-body text-xs text-pearl-muted">
                Univ. Europea de Madrid — 2009
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ 5 · PREGUNTAS FRECUENTES ═══════════════════ */}
      <section
        id="faq"
        className="relative py-24 lg:py-32 px-6 lg:px-16 bg-bg-surface overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-4">
            PREGUNTAS FRECUENTES
          </p>
          <h2 className="text-4xl md:text-5xl font-heading text-pearl leading-tight">
            Resolvemos tus
            <br />
            <span className="italic text-gradient-aqua">Dudas</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <FaqItem question={item.q} answer={item.a} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ 6 · NUESTRO EQUIPO ═══════════════════ */}
      <section
        id="equipo"
        className="relative py-24 lg:py-32 px-6 lg:px-16 bg-bg-deep overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-4">
            NUESTRO EQUIPO
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading text-pearl leading-tight">
            Especialistas en Cada
            <br />
            <span className="italic text-gradient-aqua">Rama Odontológica</span>
          </h2>
          <p className="text-base font-body font-light text-pearl-muted max-w-2xl mx-auto mt-4">
            Contamos con un equipo de profesionales experimentados en cada
            especialidad de la odontología, dedicados a ofrecer la mejor
            atención a nuestros pacientes.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, i) => (
            <TiltCard
              key={member.name}
              delay={i * 0.12}
              className="glass-card rounded-3xl overflow-hidden group"
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg text-pearl">
                  {member.name}
                </h3>
                <p className="font-body text-sm text-aqua font-medium">
                  {member.role}
                </p>
                <p className="font-body text-xs text-pearl-muted font-light mt-1">
                  {member.specialty}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* ═══════════════════ 7 · CONTACTO ═══════════════════ */}
      <section
        id="contacto"
        className="relative py-24 lg:py-32 px-6 lg:px-16 bg-bg-deep overflow-hidden"
      >
        <div className="absolute -right-[100px] top-1/4 w-[400px] h-[400px] bg-aqua/4 rounded-full blur-[150px]" />
        <div className="absolute -left-[80px] bottom-1/4 w-[300px] h-[300px] bg-mint/4 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-4">
              CONTACTO
            </p>
            <h2 className="font-heading text-4xl md:text-5xl text-pearl leading-tight mb-4">
              Tu Nueva Sonrisa
              <br />
              Está a una Cita
              <br />
              de Distancia
            </h2>
            <p className="font-body text-base text-pearl-muted font-light mt-4">
              Pida una cita ahora y compruebe la calidad de nuestros servicios
              dentales. Le atenderemos con un enfoque profesional, cálido y
              cercano.
            </p>

            <div className="space-y-3 mt-8">
              {[
                "Diagnóstico personalizado en primera visita",
                "Tecnología TAC 3D de última generación",
                "Equipo de especialistas certificados",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-mint flex-shrink-0" />
                  <span className="font-body text-sm text-pearl-muted font-light">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-4 mt-8 pt-8 border-t border-aqua/10">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-aqua mt-0.5 flex-shrink-0" />
                <div className="font-body text-sm text-pearl">
                  <a href="tel:+34971244600" className="hover:text-aqua transition-colors">
                    (+34) 971 244 600
                  </a>
                  <span className="text-pearl-muted"> — </span>
                  <a href="tel:+34636562588" className="hover:text-aqua transition-colors">
                    (+34) 636 562 588
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-aqua mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-pearl">
                  Calle Fausto Morell, 21 - bajo, 07005 Palma de Mallorca
                  (Baleares)
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-aqua mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-pearl">
                  Lunes a Viernes — Horario de consulta
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-aqua rounded-3xl p-8 lg:p-10 aqua-glow"
          >
            <h3 className="font-heading text-2xl text-pearl mb-6">
              Solicite su Cita
            </h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Nombre completo"
                className="w-full bg-white/60 border border-aqua/15 rounded-xl px-4 py-3 font-body text-sm text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-aqua/40 focus:ring-2 focus:ring-aqua/10 transition-all duration-300"
              />
              <input
                type="tel"
                placeholder="Teléfono"
                className="w-full bg-white/60 border border-aqua/15 rounded-xl px-4 py-3 font-body text-sm text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-aqua/40 focus:ring-2 focus:ring-aqua/10 transition-all duration-300"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-white/60 border border-aqua/15 rounded-xl px-4 py-3 font-body text-sm text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-aqua/40 focus:ring-2 focus:ring-aqua/10 transition-all duration-300"
              />
              <select className="w-full bg-white/60 border border-aqua/15 rounded-xl px-4 py-3 font-body text-sm text-pearl-muted/70 focus:outline-none focus:border-aqua/40 focus:ring-2 focus:ring-aqua/10 transition-all duration-300 appearance-none">
                <option value="">Seleccione tratamiento</option>
                {treatments.map((t) => (
                  <option key={t.title} value={t.title}>
                    {t.title}
                  </option>
                ))}
              </select>
              <textarea
                rows={4}
                placeholder="Mensaje (opcional)"
                className="w-full bg-white/60 border border-aqua/15 rounded-xl px-4 py-3 font-body text-sm text-pearl placeholder:text-pearl-muted/50 focus:outline-none focus:border-aqua/40 focus:ring-2 focus:ring-aqua/10 transition-all duration-300 resize-none"
              />
              <button
                type="submit"
                className="w-full bg-aqua text-white font-body text-sm font-medium py-3.5 rounded-full mt-2 hover:bg-aqua-light hover:shadow-[0_0_30px_rgba(42,157,143,0.3)] transition-all duration-300 flex items-center justify-center gap-2"
              >
                Enviar Solicitud
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="flex items-center justify-center gap-2 mt-4">
              <Lock className="w-3 h-3 text-pearl-muted/40" />
              <span className="font-body text-[11px] text-pearl-muted/40">
                Tu información está protegida
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ FOOTER ═══════════════════ */}
      <footer className="border-t border-aqua/10 bg-bg-deep py-12 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Logo + Copyright */}
          <div className="text-center lg:text-left">
            <div className="flex flex-col leading-tight">
              <span className="font-heading text-[1rem] tracking-[0.3em] text-pearl">
                PALMA
              </span>
              <span className="font-body text-[0.5rem] tracking-[0.5em] uppercase font-light text-aqua">
                DENTISTAS
              </span>
            </div>
            <p className="font-body text-xs text-pearl-muted/60 mt-2">
              © 2026 Palma Dentistas. Todos los derechos reservados.
            </p>
          </div>

          {/* Legal links */}
          <div className="hidden lg:flex gap-8">
            {["Aviso Legal", "Política de Privacidad", "Política de Cookies"].map(
              (link) => (
                <a
                  key={link}
                  href="#"
                  className="font-body text-xs text-pearl-muted/50 hover:text-aqua transition-colors"
                >
                  {link}
                </a>
              )
            )}
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-pearl-muted/40 hover:text-aqua transition-colors duration-300"
              aria-label="Facebook"
            >
              <Facebook className="w-[18px] h-[18px]" />
            </a>
            <a
              href="#"
              className="text-pearl-muted/40 hover:text-aqua transition-colors duration-300"
              aria-label="YouTube"
            >
              <Youtube className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
