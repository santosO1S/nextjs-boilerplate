import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SITE } from "../lib/site-data";

const NAV_LINKS = [
  { label: "Sobre", href: "#sobre", testId: "nav-about-link" },
  { label: "Serviços", href: "#servicos", testId: "nav-services-link" },
  { label: "Comprimentos", href: "#comprimentos", testId: "nav-lengths-link" },
  { label: "Galeria", href: "#galeria", testId: "nav-gallery-link" },
  { label: "Contato", href: "#contato", testId: "nav-contact-link" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-xl bg-[#F8F6F4]/80 border-b border-[#2A2725]/5"
            : "bg-transparent"
        }`}
        data-testid="site-navbar"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#top"
            className="flex items-baseline gap-2 group"
            data-testid="nav-logo"
          >
            <span className="font-serif text-3xl font-light tracking-tight text-[#2A2725]">
              Viviane
            </span>
            <span className="font-serif italic text-xl font-light text-[#9F8271]">
              Almeida
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-reveal text-sm uppercase tracking-[0.18em] text-[#2A2725]/80 hover:text-[#2A2725] transition-colors"
                data-testid={link.testId}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA desktop */}
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2A2725] text-[#F8F6F4] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#9F8271] transition-colors duration-500"
            data-testid="nav-whatsapp-btn"
          >
            Agendar
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8B0A1]" />
          </a>

          {/* Mobile burger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 -mr-2 text-[#2A2725]"
            aria-label="Abrir menu"
            data-testid="mobile-menu-open"
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </div>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] bg-[#F8F6F4]/98 backdrop-blur-2xl"
            data-testid="mobile-menu-overlay"
          >
            <div className="flex flex-col h-full px-6 py-6">
              <div className="flex items-center justify-between h-20">
                <span className="font-serif text-2xl font-light">
                  Viviane <span className="italic text-[#9F8271]">Almeida</span>
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Fechar menu"
                  data-testid="mobile-menu-close"
                >
                  <X size={24} strokeWidth={1.5} />
                </button>
              </div>
              <nav className="flex flex-col gap-6 mt-16">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                    className="font-serif text-4xl font-light tracking-tight text-[#2A2725]"
                    data-testid={`mobile-${link.testId}`}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>
              <div className="mt-auto">
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-3 w-full py-5 rounded-full bg-[#2A2725] text-[#F8F6F4] text-sm uppercase tracking-[0.2em]"
                  data-testid="mobile-whatsapp-btn"
                >
                  Agendar no WhatsApp
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8B0A1] animate-pulse" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
