import { Instagram, Mail, Phone } from "lucide-react";
import { SITE } from "../lib/site-data";

export default function Footer() {
  return (
    <footer
      className="bg-[#2A2725] text-[#F8F6F4]/70 border-t border-[#F8F6F4]/10"
      data-testid="site-footer"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="font-serif text-2xl font-light text-[#F8F6F4]">
              Viviane{" "}
              <span className="italic text-[#C8B0A1]">Almeida</span>
            </p>
            <p className="text-xs uppercase tracking-[0.25em] text-[#F8F6F4]/50 mt-2">
              Studio de Beleza
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-11 w-11 rounded-full border border-[#F8F6F4]/15 hover:border-[#C8B0A1] hover:text-[#C8B0A1] transition-colors duration-500"
              aria-label="Instagram"
              data-testid="footer-instagram-link"
            >
              <Instagram size={16} strokeWidth={1.5} />
            </a>
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-11 w-11 rounded-full border border-[#F8F6F4]/15 hover:border-[#C8B0A1] hover:text-[#C8B0A1] transition-colors duration-500"
              aria-label="WhatsApp"
              data-testid="footer-whatsapp-link"
            >
              <Phone size={16} strokeWidth={1.5} />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center justify-center h-11 w-11 rounded-full border border-[#F8F6F4]/15 hover:border-[#C8B0A1] hover:text-[#C8B0A1] transition-colors duration-500"
              aria-label="E-mail"
              data-testid="footer-email-link"
            >
              <Mail size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-[#F8F6F4]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-[#F8F6F4]/50">
          <p>
            © {new Date().getFullYear()} Viviane Almeida Studio. Todos os
            direitos reservados.
          </p>
          <p className="font-light">
            {SITE.address.street}
          </p>
        </div>
      </div>
    </footer>
  );
}
