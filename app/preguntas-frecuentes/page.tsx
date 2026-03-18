"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ChevronDown,
  Phone,
  Smartphone,
  ArrowRight,
  Zap,
  Shield,
  Sparkles,
  BookOpen,
  HeartPulse,
  Anchor,
  AlignCenter,
  AlertCircle,
  Wrench,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/* ─────────────────────────── DATA ─────────────────────────── */
const faqCategories = [
  {
    name: "Endodoncia",
    icon: Zap,
    questions: [
      {
        q: "¿Qué es la Endodoncia?",
        a: "La endodoncia se utiliza cuando se encuentran caries muy profundas. Para ello el endodoncista trata el interior del diente, eliminando la pulpa o nervio y realizando una reconstrucción total de la pieza.",
      },
      {
        q: "¿Cuándo es recomendable hacerse una Endodoncia?",
        a: "Cuando la caries está muy avanzada, afecta a los tejidos blandos, no es viable su reparación con empastes simples, pero su estado general aún permite conservar la pieza dental, la endodoncia es la mejor opción ante la extracción de la pieza.",
      },
    ],
  },
  {
    name: "Enfermedades Periodontales",
    icon: Shield,
    questions: [
      {
        q: "¿Qué es la periodoncia?",
        a: "La periodoncia es una especialidad médico-quirúrgica, se encarga de prevenir, diagnosticar y tratar el periodonto (encías, ligamento periodontal, hueso alveolar y cemento radicular).",
      },
      {
        q: "¿Qué es la gingivitis?",
        a: "La gingivitis es la inflamación y sangrado de las encías. Su origen es provocado generalmente por las bacterias que se generan por la descomposición de los restos de comida que quedan atrapados entre los dientes y encías.",
      },
    ],
  },
  {
    name: "Estética Dental",
    icon: Sparkles,
    questions: [
      {
        q: "¿Qué es un tratamiento interdisciplinario?",
        a: "Existen casos en que para obtener los resultados deseados, deben de realizarse varios tipos de tratamientos, como ortodoncia, periodoncia, implantes, blanqueamiento dental, etc.",
      },
      {
        q: "¿Qué es el blanqueamiento dental?",
        a: "El blanqueamiento dental es una especialidad de la odontología estética, que mediante diversos métodos rebaja en varios tonos el color original de los dientes, con el objetivo de dejarlos más brillantes y blancos.",
      },
    ],
  },
  {
    name: "Glosario de Términos",
    icon: BookOpen,
    questions: [
      {
        q: "¿Qué es la pulpa dentaria o pulpa dental?",
        a: "La pulpa dentaria o pulpa dental es un tejido compuesto por muchos nervios y vasos sanguíneos. Está encerrado dentro de la cámara pulpar, por lo que cuando las lesiones en esta zona terminan casi siempre en dolor y necrosis del tejido.",
      },
      {
        q: "¿Qué es la dentina?",
        a: "La dentina es la capa porosa del diente que recubre el nervio, la exposición de esta capa por la pérdida del esmalte que la protege, suele producir alta sensibilidad al frío y al calor, y dolor.",
      },
      {
        q: "¿Qué es una corona dental?",
        a: "Una corona es una prótesis normalmente cerámica, con forma de diente, destinada a tapar la parte visible de la pieza dental restaurada, cementada en el diente y asumiendo la forma que este tenía anteriormente.",
      },
      {
        q: "¿Qué es la caries?",
        a: "Cuando los ácidos producidos por las bacterias que se encuentran en la placa adherida a la superficie dental, entran en contacto con los tejidos de los dientes, estos ácidos producen la destrucción de los mismos, y se traduce en una caries.",
      },
      {
        q: "¿Qué es un absceso?",
        a: "Cuando tenemos una infección en el interior de la boca, puede provocar hinchazón con contenido de pus. Si este pus no drena, la inflamación será mayor y dolerá más, provocando lo que se conoce como absceso.",
      },
    ],
  },
  {
    name: "Higiene Bucodental",
    icon: HeartPulse,
    questions: [
      {
        q: "¿Para qué sirve la seda dental?",
        a: "La seda dental es un fino hilo que se utiliza normalmente antes del cepillado de los dientes, para acceder a las zonas de difícil acceso (zona interdental) procurando así una correcta higiene bucal.",
      },
      {
        q: "¿Por qué debemos cepillarnos la lengua?",
        a: "La lengua es la parte de la boca en donde se acumulan más bacterias, si no realizamos una correcta limpieza, puede provocar problemas de salud oral, además de mal aliento.",
      },
    ],
  },
  {
    name: "Implantes Dentales",
    icon: Anchor,
    questions: [
      {
        q: "¿Qué son los implantes dentales?",
        a: "Los implantes dentales son una excelente solución para recuperar o sustituir las piezas dentales perdidas. Consiste en insertar en el hueso de la mandíbula, un poste de titanio para sustituir la raíz.",
      },
      {
        q: "¿Para qué se utiliza el injerto óseo?",
        a: "A la hora de realizar un implante dental, existe la posibilidad de que el hueso de la mandíbula sea demasiado delgado o suave para colocar el implante. En ese caso, se realiza un injerto de hueso.",
      },
    ],
  },
  {
    name: "Ortodoncia",
    icon: AlignCenter,
    questions: [
      {
        q: "¿Qué es la ortodoncia?",
        a: "La ortodoncia es un método odontológico por el cual mediante diferentes técnicas y elementos se consigue corregir los defectos e irregularidades en la posición de los dientes.",
      },
      {
        q: "¿Qué es la ortodoncia lingual?",
        a: "La ortodoncia lingual es la técnica de la ortodoncia en la cual los brackets están ubicados en la parte interna de los dientes, que es denominada cara lingual.",
      },
      {
        q: "¿Qué es la ortodoncia invisible o Invisalign?",
        a: "La ortodoncia invisible o Invisalign es una ortodoncia realizada con elementos que consiguen que prácticamente pasen desapercibidos. Se consigue así, que el tratamiento sea menos agresivo estéticamente hablando.",
      },
    ],
  },
  {
    name: "Otras Afecciones Bucodentales",
    icon: AlertCircle,
    questions: [
      {
        q: "¿Qué es la halitosis?",
        a: "La halitosis, también conocida como mal aliento, es un problema normalmente generado por dos tipos de halitosis según donde se genere el problema, la halitosis oral y la halitosis extraoral. La halitosis oral se genera dentro de la cavidad bucal y suele estar provocada por la placa bacteriana, caries, problemas periodontales, tabaco. La halitosis extraoral se desarrolla fuera de la cavidad bucal, normalmente por problemas digestivos y del tracto respiratorio superior e inferior.",
      },
      {
        q: "¿Qué es el Bruxismo?",
        a: "El Bruxismo es el rechinar o apretar los dientes cuando se duerme. Se recomienda visitar al dentista, pues aunque comúnmente se achaca al estrés y la ansiedad, también puede estar provocado por un mal alineamiento de los dientes, o por una enfermedad.",
      },
    ],
  },
  {
    name: "Prótesis Dentales",
    icon: Wrench,
    questions: [
      {
        q: "¿Qué es una prótesis dental?",
        a: "La prótesis dental es la manera más común o tradicional de sustituir o restaurar una o varias piezas dentales. Se realiza utilizando los dientes adyacentes como soporte y es conocida también como puente. Es una restauración protésica dental y es distinta de la solución de implante dental, pues este utiliza el hueso de la mandíbula como soporte.",
      },
    ],
  },
];

/* ─────────────────────────── FAQ ITEM ─────────────────────────── */
function FaqItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
    >
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center gap-4 px-5 md:px-6 py-4 md:py-5 text-left cursor-pointer rounded-xl transition-all duration-300 ${
          open
            ? "bg-white shadow-[0_4px_24px_rgba(42,157,143,0.08)]"
            : "bg-cream hover:bg-white"
        }`}
      >
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
          open ? "bg-aqua rotate-0" : "bg-aqua/8"
        }`}>
          <ChevronDown className={`w-4 h-4 transition-all duration-300 ${
            open ? "text-white rotate-180" : "text-aqua"
          }`} />
        </div>

        <span className={`font-body text-sm md:text-base font-medium flex-1 transition-colors duration-300 ${
          open ? "text-aqua-dark" : "text-pearl"
        }`}>
          {question}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 md:px-6 pb-4 pt-2 pl-[3.75rem] md:pl-[4.25rem]">
              <p className="font-body text-sm text-pearl-muted font-light leading-relaxed">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ═══════════════════════════ PAGE ═══════════════════════════ */
export default function PreguntasFrecuentesPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const filteredCategories = activeCategory
    ? faqCategories.filter((c) => c.name === activeCategory)
    : faqCategories;

  const totalQuestions = faqCategories.reduce((acc, c) => acc + c.questions.length, 0);

  return (
    <>
      <Navbar variant="light" />

      <main className="bg-bg-deep">
        {/* ═══════════════════ HERO ═══════════════════ */}
        <section
          ref={heroRef}
          className="relative pt-28 lg:pt-36 pb-16 lg:pb-24 px-6 lg:px-16 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-bg-surface via-bg-deep to-bg-deep" />
          <div className="absolute -right-[200px] -top-[100px] w-[600px] h-[600px] bg-aqua/5 rounded-full blur-[160px]" />
          <div className="absolute -left-[100px] bottom-0 w-[400px] h-[400px] bg-mint/5 rounded-full blur-[140px]" />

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
                {totalQuestions} preguntas resueltas
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-heading text-pearl leading-tight mb-6"
            >
              Preguntas{" "}
              <span className="text-gradient-aqua">frecuentes</span>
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
              className="font-body text-lg text-pearl-muted font-light leading-relaxed max-w-2xl mx-auto"
            >
              Te ayudamos a resolver las preguntas más frecuentes en
              odontología. Seleccione una categoría o explore todas las
              preguntas.
            </motion.p>
          </motion.div>
        </section>

        {/* ═══════════════════ CATEGORY FILTER ═══════════════════ */}
        <section className="px-6 lg:px-16 pb-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-2"
            >
              <button
                onClick={() => setActiveCategory(null)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-body font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                  activeCategory === null
                    ? "bg-aqua text-white shadow-[0_0_20px_rgba(42,157,143,0.2)]"
                    : "bg-white/60 text-pearl-muted hover:bg-white hover:text-pearl border border-aqua/10"
                }`}
              >
                Todas
              </button>
              {faqCategories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() =>
                    setActiveCategory(
                      activeCategory === cat.name ? null : cat.name
                    )
                  }
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-body font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                    activeCategory === cat.name
                      ? "bg-aqua text-white shadow-[0_0_20px_rgba(42,157,143,0.2)]"
                      : "bg-white/60 text-pearl-muted hover:bg-white hover:text-pearl border border-aqua/10"
                  }`}
                >
                  <cat.icon className="w-3.5 h-3.5" />
                  {cat.name}
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════ FAQ SECTIONS ═══════════════════ */}
        <section className="py-8 lg:py-12 px-6 lg:px-16 relative">
          <div className="absolute left-1/2 top-1/4 -translate-x-1/2 w-[600px] h-[600px] bg-aqua/3 rounded-full blur-[200px] pointer-events-none" />

          <div className="max-w-4xl mx-auto relative space-y-12">
            {filteredCategories.map((category, catIdx) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: catIdx * 0.05 }}
              >
                {/* Category header */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-aqua/8 flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-aqua" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl md:text-2xl text-pearl">
                      {category.name}
                    </h2>
                    <p className="font-body text-xs text-pearl-muted/60 font-light">
                      {category.questions.length}{" "}
                      {category.questions.length === 1
                        ? "pregunta"
                        : "preguntas"}
                    </p>
                  </div>
                </div>

                {/* Questions */}
                <div className="space-y-2">
                  {category.questions.map((faq, i) => (
                    <FaqItem
                      key={faq.q}
                      question={faq.q}
                      answer={faq.a}
                      index={i}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══════════════════ CTA FINAL ═══════════════════ */}
        <section className="py-24 lg:py-32 px-6 lg:px-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-bg-deep via-bg-surface to-bg-surface" />
          <div className="absolute -right-[150px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-aqua/5 rounded-full blur-[160px]" />

          <div className="max-w-3xl mx-auto text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass-aqua rounded-3xl p-10 md:p-14">
                <span className="inline-block text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-5">
                  ¿Tiene más dudas?
                </span>
                <h2 className="text-3xl md:text-4xl font-heading text-pearl mb-3">
                  Estamos aquí para{" "}
                  <span className="text-gradient-aqua">ayudarle</span>
                </h2>
                <p className="font-body text-base text-pearl-muted font-light leading-relaxed mb-10 max-w-xl mx-auto">
                  Si no ha encontrado la respuesta que buscaba, no dude en
                  contactarnos. Estaremos encantados de atenderle.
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
                  Contactar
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
