"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
    alt: "Sala de tratamiento dental con equipamiento moderno",
  },
  {
    src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80",
    alt: "Pantallas de diagnóstico digital en la clínica",
  },
  {
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80",
    alt: "Sillón dental de última generación",
  },
  {
    src: "https://images.unsplash.com/photo-1631549916768-4a8f01b36da2?w=800&q=80",
    alt: "Recepción y sala de espera de la clínica",
  },
  {
    src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80",
    alt: "Equipamiento tecnológico avanzado",
  },
  {
    src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80",
    alt: "Interior luminoso de la clínica dental",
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

      {/* ═══════════════════ GALERÍA ═══════════════════ */}
      <section className="relative py-16 lg:py-20 px-6 lg:px-16 bg-bg-deep overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pearl/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 rounded-2xl border border-aqua/10" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
