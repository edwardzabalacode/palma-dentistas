"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ScanLine,
  Monitor,
  Camera,
  Glasses,
  Users,
  Award,
  HeartHandshake,
  Cpu,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const techFeatures = [
  {
    icon: ScanLine,
    title: "TAC 3D",
    desc: "Diagnósticos con la máxima precisión en una sola sesión, obteniendo los mejores resultados posibles en los tratamientos.",
  },
  {
    icon: Monitor,
    title: "Radiología Digital",
    desc: "Imágenes de alta resolución que permiten diagnósticos más rápidos, precisos y con menor exposición radiológica.",
  },
  {
    icon: Camera,
    title: "Cámaras Intraorales",
    desc: "Visualización detallada del interior de la boca en tiempo real para un diagnóstico más certero.",
  },
  {
    icon: Glasses,
    title: "Imagen Estereoscópica",
    desc: "Gafas de imagen estereoscópica que permiten realizar procedimientos con la máxima precisión.",
  },
];

const values = [
  {
    icon: Users,
    title: "Profesionales Expertos",
    desc: "Especialistas de renombre en cada una de las ramas de la odontología avanzada.",
  },
  {
    icon: Award,
    title: "Calidad y Confianza",
    desc: "Nuestro principal interés es la satisfacción de nuestros clientes y amigos, y del trabajo bien hecho.",
  },
  {
    icon: HeartHandshake,
    title: "Atención Personalizada",
    desc: "Un enfoque profesional, cálido y cercano en cada visita a nuestra clínica.",
  },
  {
    icon: Cpu,
    title: "Tecnología de Vanguardia",
    desc: "Equipamiento tecnológico de última generación que nos sitúa a la vanguardia en Mallorca.",
  },
];

export default function LaClinicaPage() {
  return (
    <>
      <Navbar variant="light" />

      {/* ═══════════════════ HERO BANNER ═══════════════════ */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 px-6 lg:px-16 bg-bg-deep overflow-hidden">
        <div className="absolute -right-[200px] top-0 w-[600px] h-[600px] bg-aqua/4 rounded-full blur-[150px]" />
        <div className="absolute -left-[100px] bottom-0 w-[400px] h-[400px] bg-mint/4 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-4">
              LA CLÍNICA
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading text-pearl leading-tight">
              Bienvenidos a
              <br />
              <span className="italic text-gradient-aqua">Palma Dentistas</span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-body text-lg text-pearl-muted font-light leading-relaxed mt-6 max-w-2xl"
            >
              El Dr. Ruslan Caula y su equipo de profesionales expertos en
              odontología avanzada, les da la bienvenida a la clínica dental
              Palma Dentistas.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ ABOUT ═══════════════════ */}
      <section className="relative py-20 lg:py-28 px-6 lg:px-16 bg-bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden aspect-[4/3]"
          >
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80"
              alt="Interior de la clínica dental Palma Dentistas"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pearl/20 to-transparent" />
            <div className="absolute inset-0 rounded-3xl border border-aqua/10" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-heading text-pearl leading-tight">
              ¿Necesita un dentista en{" "}
              <span className="italic text-gradient-aqua">Palma de Mallorca?</span>
            </h2>

            <p className="font-body text-base text-pearl-muted font-light leading-relaxed">
              En Palma Dentistas usted encontrará lo que estaba buscando,
              auténticos profesionales de la odontología avanzada, cuyo principal
              interés es la satisfacción de sus clientes y amigos, y del trabajo
              bien hecho.
            </p>

            <p className="font-body text-base text-pearl-muted font-light leading-relaxed">
              Sabemos lo importante que es para usted y la de sus seres queridos
              la salud de su boca, por eso, en Palma Dentistas, no hemos
              escatimado en medios y nos hemos rodeado de los mejores
              profesionales del sector, especialistas de renombre en cada una de
              sus especialidades odontológicas, y del equipamiento tecnológico
              más avanzado, como el TAC 3D, que nos sitúa hoy en día a la
              vanguardia en servicios de calidad y tecnología dentro de las
              clínicas dentales en Mallorca.
            </p>

            <p className="font-body text-base text-pearl-muted font-light leading-relaxed">
              Esto nos permite ofrecer servicios de odontología avanzada, como
              Endodoncia, Ortodoncia, Estética dental, Implantes dentales, etc. a
              precios de mercado totalmente competitivos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ VALORES ═══════════════════ */}
      <section className="relative py-20 lg:py-28 px-6 lg:px-16 bg-bg-deep overflow-hidden">
        <div className="absolute -left-[100px] top-1/3 w-[400px] h-[400px] bg-aqua/4 rounded-full blur-[150px]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-4">
            NUESTROS VALORES
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading text-pearl leading-tight">
            Lo que nos{" "}
            <span className="italic text-gradient-aqua">Diferencia</span>
          </h2>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 group hover:border-aqua/25 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-aqua/10 flex items-center justify-center mb-4 group-hover:bg-aqua/20 transition-colors duration-300">
                <v.icon className="w-6 h-6 text-aqua" />
              </div>
              <h3 className="font-heading text-lg text-pearl mb-2 group-hover:text-aqua transition-colors duration-300">
                {v.title}
              </h3>
              <p className="font-body text-sm text-pearl-muted font-light leading-relaxed">
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ TECNOLOGÍA ═══════════════════ */}
      <section className="relative py-20 lg:py-28 px-6 lg:px-16 bg-bg-surface overflow-hidden">
        <div className="absolute -right-[100px] top-1/4 w-[500px] h-[500px] bg-mint/5 rounded-full blur-[150px]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-4">
            EQUIPAMIENTO
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading text-pearl leading-tight">
            Diagnósticos de precisión con la{" "}
            <span className="italic text-gradient-aqua">más alta tecnología</span>
          </h2>
          <p className="text-base font-body font-light text-pearl-muted max-w-2xl mx-auto mt-4">
            Nuestro equipamiento tecnológico es de última generación, lo que nos
            permite realizar diagnósticos con la máxima precisión y obtener los
            mejores resultados posibles.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {techFeatures.map((tech, i) => (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="glass-card rounded-3xl p-8 group hover:border-aqua/25 hover:shadow-[0_0_40px_rgba(42,157,143,0.06)] transition-all duration-300"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-aqua/10 flex items-center justify-center flex-shrink-0 group-hover:bg-aqua/20 transition-colors duration-300">
                  <tech.icon className="w-7 h-7 text-aqua" />
                </div>
                <div>
                  <h3 className="font-heading text-xl text-pearl mb-2 group-hover:text-aqua transition-colors duration-300">
                    {tech.title}
                  </h3>
                  <p className="font-body text-base text-pearl-muted font-light leading-relaxed">
                    {tech.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ CTA ═══════════════════ */}
      <section className="relative py-20 lg:py-28 px-6 lg:px-16 bg-bg-deep overflow-hidden">
        <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-aqua/4 rounded-full blur-[150px]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="glass-aqua rounded-3xl p-10 lg:p-16 max-w-4xl mx-auto text-center aqua-glow relative z-10"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading text-pearl leading-tight mb-4">
            ¿Busca dentistas en{" "}
            <span className="italic text-gradient-aqua">Palma de Mallorca?</span>
          </h2>
          <p className="font-body text-base text-pearl-muted font-light max-w-xl mx-auto mb-8">
            Pida una cita ahora y compruebe la calidad de nuestros servicios de
            odontología avanzada a precios totalmente competitivos.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+34971244600"
              className="group bg-aqua hover:bg-aqua-light text-white rounded-full px-8 py-4 text-base font-medium font-body transition-all duration-300 hover:shadow-[0_0_30px_rgba(42,157,143,0.4)] flex items-center gap-2"
            >
              Tlf. 971 244 600
            </a>
            <a
              href="tel:+34636562588"
              className="rounded-full px-8 py-4 text-base font-medium text-pearl font-body border border-aqua/20 bg-white/40 hover:bg-white/60 transition-all duration-300"
            >
              Móvil: 636 562 588
            </a>
          </div>
        </motion.div>
      </section>

      <Footer />
    </>
  );
}
