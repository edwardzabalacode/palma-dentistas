"use client";

import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Phone,
  Smartphone,
  MapPin,
  Clock,
  Send,
  User,
  Mail,
  MessageSquare,
  Facebook,
  Youtube,
  Navigation,
  CheckCircle,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactoPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar variant="light" />

      <main className="bg-bg-deep">
        {/* ═══════════════════ HERO ═══════════════════ */}
        <section
          ref={heroRef}
          className="relative pt-28 lg:pt-36 pb-12 lg:pb-16 px-6 lg:px-16 overflow-hidden"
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
                Estamos a su disposición
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-heading text-pearl leading-tight mb-6"
            >
              <span className="text-gradient-aqua">Contacto</span>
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
              Pida su cita o consúltenos cualquier duda. Estaremos encantados
              de atenderle.
            </motion.p>
          </motion.div>
        </section>

        {/* ═══════════════════ FORM + SIDEBAR ═══════════════════ */}
        <section className="py-10 lg:py-16 px-6 lg:px-16 relative">
          <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-aqua/3 rounded-full blur-[180px] pointer-events-none" />

          <div className="max-w-5xl mx-auto relative">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Form — 2/3 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="lg:col-span-2"
              >
                <span className="inline-block text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-3">
                  Formulario
                </span>
                <h2 className="text-2xl md:text-3xl font-heading text-pearl mb-8">
                  Envíenos un{" "}
                  <span className="text-gradient-aqua">mensaje</span>
                </h2>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-aqua rounded-2xl p-12 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-aqua/15 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle className="w-8 h-8 text-aqua" />
                    </div>
                    <h3 className="font-heading text-xl text-pearl mb-2">
                      Mensaje enviado
                    </h3>
                    <p className="font-body text-sm text-pearl-muted font-light">
                      Gracias por contactarnos. Le responderemos lo antes
                      posible.
                    </p>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="glass-card rounded-2xl p-6 md:p-8"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-pearl-muted/30" />
                        <input
                          type="text"
                          placeholder="Nombre completo"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-bg-deep/50 border border-aqua/8 font-body text-sm text-pearl placeholder:text-pearl-muted/40 focus:outline-none focus:border-aqua/25 focus:bg-white focus:shadow-[0_0_20px_rgba(42,157,143,0.06)] transition-all"
                        />
                      </div>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-pearl-muted/30" />
                        <input
                          type="email"
                          placeholder="Correo electrónico"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              email: e.target.value,
                            })
                          }
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-bg-deep/50 border border-aqua/8 font-body text-sm text-pearl placeholder:text-pearl-muted/40 focus:outline-none focus:border-aqua/25 focus:bg-white focus:shadow-[0_0_20px_rgba(42,157,143,0.06)] transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-pearl-muted/30" />
                        <input
                          type="tel"
                          placeholder="Teléfono"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              phone: e.target.value,
                            })
                          }
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-bg-deep/50 border border-aqua/8 font-body text-sm text-pearl placeholder:text-pearl-muted/40 focus:outline-none focus:border-aqua/25 focus:bg-white focus:shadow-[0_0_20px_rgba(42,157,143,0.06)] transition-all"
                        />
                      </div>
                      <div className="relative">
                        <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-pearl-muted/30" />
                        <input
                          type="text"
                          placeholder="Asunto"
                          value={formState.subject}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              subject: e.target.value,
                            })
                          }
                          className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-bg-deep/50 border border-aqua/8 font-body text-sm text-pearl placeholder:text-pearl-muted/40 focus:outline-none focus:border-aqua/25 focus:bg-white focus:shadow-[0_0_20px_rgba(42,157,143,0.06)] transition-all"
                        />
                      </div>
                    </div>

                    <div className="mb-6">
                      <textarea
                        placeholder="Escriba su mensaje aquí..."
                        required
                        rows={5}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            message: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-bg-deep/50 border border-aqua/8 font-body text-sm text-pearl placeholder:text-pearl-muted/40 focus:outline-none focus:border-aqua/25 focus:bg-white focus:shadow-[0_0_20px_rgba(42,157,143,0.06)] transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 bg-aqua hover:bg-aqua-light text-white rounded-full px-8 py-4 font-body text-base font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(42,157,143,0.35)] cursor-pointer group"
                    >
                      <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      Enviar mensaje
                    </button>
                  </form>
                )}
              </motion.div>

              {/* Sidebar — 1/3 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="space-y-4"
              >
                {/* Address */}
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-aqua/8 flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-aqua" />
                    </div>
                    <h3 className="font-heading text-base text-pearl">
                      Dirección
                    </h3>
                  </div>
                  <p className="font-body text-sm text-pearl-muted font-light leading-relaxed mb-3">
                    C/ Fausto Morell, 21 - bajo
                    <br />
                    C.P. 07005, Palma de Mallorca
                    <br />
                    (Baleares)
                  </p>
                  <a
                    href="https://maps.google.com/?q=Calle+Fausto+Morell+21+Palma+de+Mallorca"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-aqua hover:text-aqua-dark transition-colors"
                  >
                    <Navigation className="w-3 h-3" />
                    Cómo llegar
                  </a>
                </div>

                {/* Phones */}
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-aqua/8 flex items-center justify-center">
                      <Phone className="w-4 h-4 text-aqua" />
                    </div>
                    <h3 className="font-heading text-base text-pearl">
                      Llámenos
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    <a
                      href="tel:+34971244600"
                      className="flex items-center gap-2.5 font-body text-sm text-pearl-muted font-light hover:text-aqua transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-aqua/50" />
                      +34 971 244 600
                    </a>
                    <a
                      href="tel:+34636562588"
                      className="flex items-center gap-2.5 font-body text-sm text-pearl-muted font-light hover:text-aqua transition-colors"
                    >
                      <Smartphone className="w-3.5 h-3.5 text-aqua/50" />
                      +34 636 562 588
                    </a>
                  </div>
                </div>

                {/* Schedule */}
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-aqua/8 flex items-center justify-center">
                      <Clock className="w-4 h-4 text-aqua" />
                    </div>
                    <h3 className="font-heading text-base text-pearl">
                      Horario
                    </h3>
                  </div>
                  <p className="font-body text-sm text-pearl-muted font-light">
                    Lunes a Viernes
                  </p>
                </div>

                {/* Social */}
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-aqua/8 flex items-center justify-center">
                      <MessageSquare className="w-4 h-4 text-aqua" />
                    </div>
                    <h3 className="font-heading text-base text-pearl">
                      Síguenos
                    </h3>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <a
                      href="#"
                      className="w-9 h-9 rounded-lg bg-aqua/5 flex items-center justify-center hover:bg-aqua hover:shadow-[0_0_12px_rgba(42,157,143,0.2)] transition-all duration-300 group"
                    >
                      <Facebook className="w-4 h-4 text-aqua group-hover:text-white transition-colors" />
                    </a>
                    <a
                      href="#"
                      className="w-9 h-9 rounded-lg bg-aqua/5 flex items-center justify-center hover:bg-aqua hover:shadow-[0_0_12px_rgba(42,157,143,0.2)] transition-all duration-300 group"
                    >
                      <Youtube className="w-4 h-4 text-aqua group-hover:text-white transition-colors" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══════════════════ MAP ═══════════════════ */}
        <section className="py-16 lg:py-24 px-6 lg:px-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-bg-deep to-bg-surface" />
          <div className="absolute -left-[200px] top-0 w-[500px] h-[500px] bg-aqua/4 rounded-full blur-[180px]" />

          <div className="max-w-5xl mx-auto relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10"
            >
              <span className="inline-block text-xs font-body font-medium tracking-[0.3em] text-aqua uppercase mb-3">
                Ubicación
              </span>
              <h2 className="text-3xl md:text-4xl font-heading text-pearl">
                Dónde{" "}
                <span className="text-gradient-aqua">estamos</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="glass-card rounded-3xl p-3 aqua-glow">
                <div className="rounded-2xl overflow-hidden relative">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1537.2!2d2.6508!3d39.5696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1297924b0e5d7c39%3A0x0!2sCalle+Fausto+Morell+21%2C+Palma+de+Mallorca!5e0!3m2!1ses!2ses!4v1"
                    width="100%"
                    height="420"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de Palma Dentistas"
                    className="w-full"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
