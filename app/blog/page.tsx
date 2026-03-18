"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Calendar,
  Tag,
  Search,
  Microscope,
  AlertTriangle,
  ScanLine,
  ShieldAlert,
  Wind,
  Anchor,
  HeartPulse,
  Sparkles,
  AlignCenter,
  Sun,
  Wrench,
  Layers,
  Zap,
  Globe,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/* ─────────────────────────── DATA ─────────────────────────── */
const blogPosts = [
  {
    title: "Cirugía dental realizada con microscopio 3D",
    date: "11 Feb 2020",
    tags: ["3D", "Cirugía", "Microscopio"],
    icon: Microscope,
    excerpt:
      "Cirugía oral realizada por el Dr. Raúl Cuesta utilizando tecnología TAC Rx 3D y microscopio digital 3D. Un ejemplo del compromiso de la clínica con el flujo de trabajo dental digital y la implantología moderna.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&q=80",
    featured: true,
  },
  {
    title: "Fractura vertical dental",
    date: "9 Ene 2020",
    tags: ["Fracturas dentales", "Urgencias"],
    icon: AlertTriangle,
    excerpt:
      "Identificación y tratamiento de fracturas verticales dentales. Diagnóstico mediante radiografías en 2D (ortopantografía) y 3D (TAC), con la importancia de la experiencia profesional y herramientas de visualización especializadas.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80",
    featured: true,
  },
  {
    title: "Nuevo escáner intraoral CS 3600 y el flujo digital dental",
    date: "30 May 2019",
    tags: ["Escáner intraoral", "Flujo digital"],
    icon: ScanLine,
    excerpt:
      "Incorporación del escáner intraoral Carestream Dental CS 3600. El flujo digital dental elimina procesos de impresión manual y mejora la precisión en prótesis, ortodoncia y cirugía guiada.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80",
  },
  {
    title: "Alergias en la piel, alimentarias, al polen",
    date: "30 Abr 2019",
    tags: ["Alergias", "Salud"],
    icon: ShieldAlert,
    excerpt:
      "Guía completa sobre condiciones alérgicas: alergias cutáneas, alimentarias, al polen, ácaros, exposición solar y picaduras de insectos. Reacciones ante elementos que el organismo categoriza como extraños.",
    image:
      "https://images.unsplash.com/photo-1631549916768-4a8f01b36da2?w=600&q=80",
  },
  {
    title: "Halitosis: ¿Cuál es su origen, qué tratamiento tiene?",
    date: "29 Mar 2019",
    tags: ["Halitosis", "Higiene bucodental"],
    icon: Wind,
    excerpt:
      "La halitosis afecta a casi el 50% de la población. Distinguimos entre causas orales (90% de los casos) y extraorales, detallando compuestos bacterianos y recomendaciones de tratamiento.",
    image:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&q=80",
  },
  {
    title: "Implantes dentales: Preguntas frecuentes",
    date: "28 Feb 2019",
    tags: ["Implantes dentales", "FAQ"],
    icon: Anchor,
    excerpt:
      "Preguntas comunes sobre implantes: costes, manejo del dolor, reacciones alérgicas, reincorporación al trabajo y longevidad. Los implantes duran típicamente 25 años con materiales de calidad y mantenimiento adecuado.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
  },
  {
    title: "Enfermedades bucodentales, efecto en el resto del organismo",
    date: "11 Ene 2019",
    tags: ["Enfermedades bucodentales", "Salud"],
    icon: HeartPulse,
    excerpt:
      "Conexiones sistémicas entre enfermedades orales y salud general. Las infecciones dentales pueden causar problemas cardíacos, respiratorios y de otros órganos a través de vías bacterianas.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80",
  },
  {
    title: "¿Qué es el sarro? 5 consejos para prevenirlo y eliminarlo",
    date: "5 Dic 2018",
    tags: ["Sarro", "Prevención"],
    icon: Sparkles,
    excerpt:
      "Formación del sarro a partir de placa bacteriana endurecida con depósitos minerales. Estrategias de prevención y eliminación profesional mediante curetaje para prevenir periodontitis.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80",
  },
  {
    title: "Odontología general conservadora, ¿qué tratamientos realiza?",
    date: "27 Jul 2018",
    tags: ["Odontología general", "Tratamientos"],
    icon: HeartPulse,
    excerpt:
      "La odontología conservadora se centra en tratar caries en distintas etapas preservando los dientes naturales. Incluye empastes, extracciones y limpiezas, con revisiones cada seis meses.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
  },
  {
    title: "Coronas, carillas, puentes y otros elementos de la estética dental",
    date: "29 Jun 2018",
    tags: ["Estética dental", "Coronas", "Carillas"],
    icon: Sparkles,
    excerpt:
      "Soluciones cosméticas dentales: coronas (porcelana, metal-cerámica), carillas para restauración superficial y puentes para dientes ausentes. Resultados duraderos e indoloros.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80",
  },
  {
    title: "Prótesis dentales y estética dental en Palma de Mallorca",
    date: "29 May 2018",
    tags: ["Prótesis dentales", "Estética dental"],
    icon: Layers,
    excerpt:
      "Comparativa entre prótesis removibles y fijas. Las removibles ofrecen precio accesible pero menor estabilidad; las fijas sobre dientes naturales o implantes ofrecen funcionalidad superior y permanencia.",
    image:
      "https://images.unsplash.com/photo-1631549916768-4a8f01b36da2?w=600&q=80",
  },
  {
    title: "Endodoncia: salva tus piezas dentales",
    date: "19 Abr 2018",
    tags: ["Endodoncia"],
    icon: Zap,
    excerpt:
      "Tratamiento de conductos: causas de daño en la pulpa, procedimientos diagnósticos y proceso en tres fases. La endodoncia moderna con anestesia local es indolora y esencial para salvar dientes comprometidos.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80",
  },
  {
    title: "Ortodoncia: Tipos y procedimientos de ortodoncia correctiva",
    date: "16 Mar 2018",
    tags: ["Ortodoncia", "Invisalign", "Brackets"],
    icon: AlignCenter,
    excerpt:
      "Opciones ortodónticas: brackets metálicos, sistema Damon autoligable, brackets de zafiro e invisibles (Invisalign y lingual). Ventajas y desventajas de cada método según estética, velocidad y coste.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
  },
  {
    title: "El blanqueamiento dental dentro de la estética dental",
    date: "16 Feb 2018",
    tags: ["Blanqueamiento", "Estética dental"],
    icon: Sun,
    excerpt:
      "Blanqueamiento profesional: factores que afectan resultados (genética, edad, hábitos), mecanismos con peróxido de hidrógeno y compatibilidad con tratamientos previos. No daña el esmalte.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80",
  },
  {
    title: "Implantes dentales, solución funcional y estética",
    date: "15 Ene 2018",
    tags: ["Implantes dentales", "Estética"],
    icon: Anchor,
    excerpt:
      "Composición y técnicas de colocación de implantes de titanio: carga inmediata y en dos fases. Ventajas de estabilidad, función natural y duración permanente.",
    image:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&q=80",
  },
  {
    title: "Implantes dentales y TAC 3D",
    date: "23 Ago 2017",
    tags: ["Implantes dentales", "TAC 3D"],
    icon: ScanLine,
    excerpt:
      "La tecnología TAC 3D Carestream 8100 mejora la planificación de implantes con máxima precisión milimétrica, visualización 3D y entre un 80% y 90% menos de radiaciones que la radiografía tradicional.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&q=80",
  },
  {
    title: "Estrenamos página web",
    date: "14 Jul 2017",
    tags: ["Noticias"],
    icon: Globe,
    excerpt:
      "Lanzamiento de la nueva página web de Palma Dentistas con nuevos contenidos sobre salud bucodental. Nuestro compromiso con la información más actual para nuestros pacientes.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
  },
];

const allTags = Array.from(new Set(blogPosts.flatMap((p) => p.tags))).sort();

/* ═══════════════════════════ PAGE ═══════════════════════════ */
export default function BlogPage() {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const filtered = blogPosts.filter((post) => {
    const matchTag = activeTag ? post.tags.includes(activeTag) : true;
    const matchSearch = searchQuery
      ? post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchTag && matchSearch;
  });

  const featured = blogPosts.filter((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured || activeTag || searchQuery);

  return (
    <>
      <Navbar variant="light" />

      <main className="bg-bg-deep">
        {/* ═══════════════════ HERO ═══════════════════ */}
        <section
          ref={heroRef}
          className="relative pt-28 lg:pt-36 pb-16 lg:pb-20 px-6 lg:px-16 overflow-hidden"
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
                {blogPosts.length} artículos publicados
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-heading text-pearl leading-tight mb-6"
            >
              Nuestro <span className="text-gradient-aqua">Blog</span>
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
              Artículos sobre salud bucodental, tratamientos y las últimas
              novedades de nuestra clínica dental.
            </motion.p>
          </motion.div>
        </section>

        {/* ═══════════════════ FEATURED (only when no filter) ═══════════════════ */}
        {!activeTag && !searchQuery && (
          <section className="px-6 lg:px-16 pb-12">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {featured.map((post, i) => (
                  <motion.article
                    key={post.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="relative rounded-2xl overflow-hidden"
                  >
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-pearl/80 via-pearl/30 to-transparent" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 bg-aqua/90 text-white text-xs font-body font-medium">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </span>
                        {post.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-body"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h2 className="font-heading text-xl md:text-2xl text-white mb-2">
                        {post.title}
                      </h2>
                      <p className="font-body text-sm text-white/70 font-light leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══════════════════ SEARCH + FILTER ═══════════════════ */}
        <section className="px-6 lg:px-16 pb-8">
          <div className="max-w-6xl mx-auto">
            {/* Search bar */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="mb-6"
            >
              <div className="relative max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-pearl-muted/40" />
                <input
                  type="text"
                  placeholder="Buscar artículos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/60 border border-aqua/10 font-body text-sm text-pearl placeholder:text-pearl-muted/40 focus:outline-none focus:border-aqua/30 focus:bg-white transition-all"
                />
              </div>
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="flex flex-wrap gap-2"
            >
              <button
                onClick={() => setActiveTag(null)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-body font-medium transition-all duration-300 cursor-pointer ${
                  activeTag === null
                    ? "bg-aqua text-white shadow-[0_0_16px_rgba(42,157,143,0.2)]"
                    : "bg-white/60 text-pearl-muted hover:bg-white border border-aqua/10"
                }`}
              >
                Todos
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() =>
                    setActiveTag(activeTag === tag ? null : tag)
                  }
                  className={`rounded-full px-3.5 py-1.5 text-xs font-body font-medium transition-all duration-300 cursor-pointer ${
                    activeTag === tag
                      ? "bg-aqua text-white shadow-[0_0_16px_rgba(42,157,143,0.2)]"
                      : "bg-white/60 text-pearl-muted hover:bg-white border border-aqua/10"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════ POSTS LIST ═══════════════════ */}
        <section className="py-8 lg:py-12 px-6 lg:px-16 relative">
          <div className="absolute left-1/2 top-1/4 -translate-x-1/2 w-[600px] h-[600px] bg-aqua/3 rounded-full blur-[200px] pointer-events-none" />

          <div className="max-w-6xl mx-auto relative">
            {rest.length === 0 && (
              <div className="text-center py-20">
                <p className="font-body text-pearl-muted font-light">
                  No se encontraron artículos.
                </p>
              </div>
            )}

            <div className="space-y-3">
              {rest.map((post, i) => (
                <motion.article
                  key={post.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.03 }}
                >
                  <div className="flex gap-5 md:gap-6 glass-card rounded-xl p-4 md:p-5">
                    {/* Image thumbnail */}
                    <div className="relative w-20 h-20 md:w-28 md:h-24 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-6 h-6 rounded-md bg-aqua/8 flex items-center justify-center shrink-0">
                          <post.icon className="w-3.5 h-3.5 text-aqua" />
                        </div>
                        <span className="font-body text-xs text-pearl-muted/60 font-light flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </span>
                      </div>

                      <h3 className="font-heading text-base md:text-lg text-pearl mb-1.5 leading-snug line-clamp-1">
                        {post.title}
                      </h3>

                      <p className="font-body text-xs md:text-sm text-pearl-muted font-light leading-relaxed line-clamp-2 hidden sm:block">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center gap-2 mt-2.5">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 bg-aqua/5 text-[10px] font-body text-aqua-dark font-medium"
                          >
                            <Tag className="w-2.5 h-2.5" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
