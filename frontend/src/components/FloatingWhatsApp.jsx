import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { SITE } from "../lib/site-data";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={SITE.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 group"
      data-testid="floating-wa-btn"
      aria-label="Falar no WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-[#C8B0A1] opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-500" />
      <span className="relative flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#2A2725] text-[#F8F6F4] shadow-2xl border border-[#F8F6F4]/10">
        <span className="hidden sm:inline text-xs uppercase tracking-[0.2em] font-medium">
          Agendar
        </span>
        <span className="flex items-center justify-center h-12 w-12 rounded-full bg-[#C8B0A1] text-[#2A2725] relative">
          <MessageCircle size={20} strokeWidth={1.8} />
          <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-500 border-2 border-[#2A2725] animate-pulse" />
        </span>
      </span>
    </motion.a>
  );
}
