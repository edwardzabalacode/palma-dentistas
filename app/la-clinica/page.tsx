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

      <main className="pt-24 lg:pt-28 bg-bg-deep">
        {/* Page title bar */}
        <div className="bg-aqua py-4 px-6">
          <p className="text-center font-body text-sm text-white font-medium tracking-wide">
            Palma Dentistas en Palma de Mallorca
          </p>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 lg:px-16 py-12 lg:py-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-3xl font-heading text-aqua mb-8"
          >
            Bienvenidos a Palma Dentistas.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-5 font-body text-base text-pearl-muted font-light leading-relaxed"
          >
            <p>
              El Dr. Ruslan Caula y su equipo de profesionales expertos en
              odontología avanzada, les da la bienvenida a la clínica dental{" "}
              <strong className="font-medium text-pearl">Palma Dentistas</strong>.
            </p>

            <p>
              En{" "}
              <strong className="font-medium text-pearl">Palma Dentistas</strong>{" "}
              usted encontrará lo que estaba buscando, auténticos profesionales
              de la odontología avanzada, cuyo principal interés es la
              satisfacción de sus clientes y amigos, y del trabajo bien hecho.
            </p>

            <p>
              Sabemos lo importante que es para usted y la de sus seres queridos
              la salud de su boca, por eso, en{" "}
              <strong className="font-medium text-pearl">Palma Dentistas</strong>,
              no hemos escatimado en medios y nos hemos rodeado de los mejores
              profesionales del sector, especialistas de renombre en cada una de
              sus especialidades odontológicas, y del equipamiento tecnológico
              más avanzado, como el TAC 3D, que nos sitúa hoy en día a la
              vanguardia en servicios de calidad y tecnología dentro de las
              clínicas dentales en Mallorca.
            </p>

            <p>
              Esto nos permite ofrecer servicios de odontología avanzada, como;
              Endodoncia, Ortodoncia, Estética dental, Implantes dentales, etc. a
              precios de mercado totalmente competitivos.
            </p>
          </motion.div>

          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className="relative aspect-[4/3] rounded-xl overflow-hidden group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 rounded-xl border border-aqua/10" />
              </div>
            ))}
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}
