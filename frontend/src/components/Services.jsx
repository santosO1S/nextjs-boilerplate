import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_GROUPS, SITE } from "../lib/site-data";

function ServiceRow({ service, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="group relative grid grid-cols-12 gap-4 md:gap-6 items-start py-7 md:py-9 border-b border-[#2A2725]/10 hover:bg-[#EFEBE6]/40 px-4 -mx-4 rounded-2xl transition-colors duration-500"
      data-testid={`service-row-${service.id}`}
    >
      <div className="col-span-12 md:col-span-5">
        <p className="text-xs uppercase tracking-[0.18em] text-[#9F8271] mb-2">
          {service.subtitle}
        </p>
        <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-[#2A2725] leading-tight">
          {service.name}
        </h3>
      </div>
      <div className="col-span-12 md:col-span-5">
        <p className="text-sm md:text-base font-light text-[#2A2725]/75 leading-relaxed">
          {service.description}
        </p>
        {service.note && (
          <p className="mt-2 text-xs text-[#6C655D] italic">{service.note}</p>
        )}
      </div>
      <div className="col-span-12 md:col-span-2 md:text-right">
        <p className="font-serif text-2xl font-light text-[#2A2725]">
          {service.priceFrom}
        </p>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section
      id="servicos"
      className="relative py-24 md:py-40 bg-[#EFEBE6]/40"
      data-testid="services-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-16 md:mb-24 items-end">
          <div className="md:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-xs uppercase tracking-[0.3em] text-[#9F8271] mb-6 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#9F8271]" />
              Serviços & valores
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-tighter leading-[1.05] text-[#2A2725]"
            >
              Cardápio do{" "}
              <span className="italic text-[#9F8271]">studio</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-5 text-sm md:text-base font-light text-[#2A2725]/75 leading-relaxed"
          >
            Valores podem variar conforme o tamanho do cabelo e a condição dos
            fios. A avaliação inicial é sem compromisso — fale comigo no
            WhatsApp para receber seu orçamento personalizado.
          </motion.div>
        </div>

        {/* Service groups */}
        <div className="space-y-20 md:space-y-28">
          {SERVICE_GROUPS.map((group) => (
            <div
              key={group.id}
              className="relative"
              data-testid={`service-group-${group.id}`}
            >
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-12">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#9F8271] mb-3">
                    {group.overline}
                  </p>
                  <h3 className="font-serif text-3xl md:text-4xl font-light tracking-tight text-[#2A2725]">
                    {group.title}
                  </h3>
                </div>
                <p className="md:max-w-md text-sm font-light text-[#2A2725]/70 leading-relaxed">
                  {group.intro}
                </p>
              </div>

              <div className="border-t border-[#2A2725]/10">
                {group.services.map((service, i) => (
                  <ServiceRow key={service.id} service={service} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 md:mt-24 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-8 md:p-12 rounded-[2rem] bg-[#2A2725] text-[#F8F6F4]"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#C8B0A1] mb-2">
              Avaliação personalizada
            </p>
            <p className="font-serif text-2xl md:text-3xl font-light leading-tight max-w-xl">
              Não sabe qual procedimento combina com você? Vou te ajudar a
              escolher o melhor caminho.
            </p>
          </div>
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#F8F6F4] text-[#2A2725] hover:bg-[#C8B0A1] transition-all duration-500 shrink-0"
            data-testid="services-whatsapp-btn"
          >
            <span className="text-sm uppercase tracking-[0.2em]">
              Falar no WhatsApp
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
