import Link from "next/link";
import { Facebook, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-aqua/10 bg-bg-deep py-12 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="text-center lg:text-left">
          <Link href="/" className="flex flex-col leading-tight">
            <span className="font-heading text-[1rem] tracking-[0.3em] text-pearl">
              PALMA
            </span>
            <span className="font-body text-[0.5rem] tracking-[0.5em] uppercase font-light text-aqua">
              DENTISTAS
            </span>
          </Link>
          <p className="font-body text-xs text-pearl-muted/60 mt-2">
            © 2026 Palma Dentistas. Todos los derechos reservados.
          </p>
        </div>

        <div className="hidden lg:flex gap-8">
          {[
            { label: "Inicio", href: "/" },
            { label: "La Clínica", href: "/la-clinica" },
            { label: "Tratamientos", href: "/tratamientos" },
            { label: "Contacto", href: "/contacto" },
            { label: "Aviso Legal", href: "#" },
            { label: "Política de Privacidad", href: "#" },
            { label: "Política de Cookies", href: "#" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-body text-xs text-pearl-muted/50 hover:text-aqua transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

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
  );
}
