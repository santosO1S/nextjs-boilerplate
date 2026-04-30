import { motion } from "framer-motion";
import { Instagram, MapPin, Mail, Phone, ArrowUpRight } from "lucide-react";
import { SITE } from "../lib/site-data";

const items = [
  {
    icon: Phone,
    label: "WhatsApp",
    value: SITE.phoneDisplay,
    href: SITE.whatsappUrl,
    testId: "contact-whatsapp-link",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: SITE.instagramHandle,
    href: SITE.instagramUrl,
    testId: "contact-instagram-link",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    testId: "contact-email-link",
  },
  {
    icon: MapPin,
    label: "Localização",
    value: SITE.address.street,
    href: SITE.address.mapsUrl,
    testId: "contact-address-link",
  },
];

export default function Contact() {
  return (
    <section
      id="contato"
      className="relative bg-[#2A2725] text-[#F8F6F4] py-24 md:py-40 overflow-hidden noise-texture"
      data-testid="contact-section"
    >
      {/* Glow */}
      <div className="absolute top-1/3 left-1/4 h-[400px] w-[400px] rounded-full bg-[#9F8271]/20 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.3em] text-[#C8B0A1] mb-8 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-[#C8B0A1]" />
          Vamos conversar
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] font-light tracking-tighter leading-[0.95] mb-16 md:mb-24 max-w-5xl"
        >
          Pronta para realçar a sua{" "}
          <span className="italic text-[#C8B0A1]">melhor versão?</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="group flex items-center justify-between gap-6 p-6 md:p-8 rounded-[1.5rem] border border-[#F8F6F4]/10 hover:border-[#C8B0A1]/60 hover:bg-[#F8F6F4]/5 transition-all duration-500"
                data-testid={item.testId}
              >
                <div className="flex items-center gap-5">
                  <span className="flex items-center justify-center h-12 w-12 rounded-full border border-[#F8F6F4]/15 group-hover:border-[#C8B0A1] group-hover:bg-[#C8B0A1]/10 transition-colors duration-500">
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#C8B0A1] mb-1">
                      {item.label}
                    </p>
                    <p className="font-serif text-xl md:text-2xl font-light tracking-tight">
                      {item.value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={22}
                  strokeWidth={1.5}
                  className="text-[#F8F6F4]/60 group-hover:text-[#C8B0A1] group-hover:rotate-45 transition-all duration-500 shrink-0"
                />
              </motion.a>
            );
          })}
        </div>

        {/* Schedule note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 md:mt-24 pt-10 border-t border-[#F8F6F4]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <p className="font-serif italic text-2xl md:text-3xl font-light text-[#F8F6F4]/80 max-w-xl">
            "Organize-se com antecedência — meu agendamento costuma encher
            rápido."
          </p>
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#C8B0A1] text-[#2A2725] hover:bg-[#F8F6F4] transition-all duration-500 shrink-0"
            data-testid="contact-cta-whatsapp"
          >
            <span className="text-sm uppercase tracking-[0.2em] font-medium">
              Reservar horário
            </span>
            <span className="flex items-center justify-center h-11 w-11 rounded-full bg-[#2A2725] text-[#F8F6F4] group-hover:rotate-45 transition-transform duration-500">
              <ArrowUpRight size={18} strokeWidth={1.5} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
