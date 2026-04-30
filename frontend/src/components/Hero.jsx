import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE, IMAGES } from "../lib/site-data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen w-full overflow-hidden bg-[#F8F6F4] pt-24 pb-16 md:pt-32 md:pb-24"
      data-testid="hero-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left — copy */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-xs md:text-sm uppercase tracking-[0.3em] text-[#9F8271] mb-6 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#9F8271]" />
              Studio de beleza
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-light tracking-tighter leading-[0.95] text-[#2A2725]"
            >
              Beleza que <br />
              nasce da{" "}
              <span className="italic font-light text-[#9F8271]">saúde</span>{" "}
              <br />
              dos seus fios.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 md:mt-10 text-base md:text-lg font-light leading-relaxed text-[#6C655D] max-w-md"
            >
              Especialista em alisamentos e tratamentos capilares
              personalizados. Protocolos pensados para realçar a sua melhor
              versão — com técnica, cuidado e resultado duradouro.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#2A2725] text-[#F8F6F4] hover:bg-[#9F8271] transition-all duration-500"
                data-testid="hero-whatsapp-btn"
              >
                <span className="text-sm uppercase tracking-[0.2em]">
                  Agende sua avaliação
                </span>
                <span className="flex items-center justify-center h-11 w-11 rounded-full bg-[#C8B0A1] text-[#2A2725] group-hover:rotate-45 transition-transform duration-500">
                  <ArrowUpRight size={18} strokeWidth={1.5} />
                </span>
              </a>

              <a
                href="#servicos"
                className="link-reveal text-sm uppercase tracking-[0.2em] text-[#2A2725]/70 hover:text-[#2A2725]"
                data-testid="hero-services-link"
              >
                Ver serviços
              </a>
            </motion.div>

            {/* Meta row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-14 pt-8 border-t border-[#2A2725]/10 grid grid-cols-3 gap-4 max-w-md"
            >
              <div>
                <p className="font-serif text-3xl font-light text-[#2A2725]">
                  7+
                </p>
                <p className="text-xs uppercase tracking-[0.15em] text-[#6C655D] mt-1">
                  anos de estúdio
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-light text-[#2A2725]">
                  100%
                </p>
                <p className="text-xs uppercase tracking-[0.15em] text-[#6C655D] mt-1">
                  personalizado
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-light text-[#2A2725]">
                  +500
                </p>
                <p className="text-xs uppercase tracking-[0.15em] text-[#6C655D] mt-1">
                  atendimentos
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right — image */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] md:aspect-[3/4] w-full rounded-[2rem] overflow-hidden bg-[#EFEBE6]"
            >
              <img
                src={IMAGES.hero}
                alt="Cabelo liso saudável e brilhante"
                className="h-full w-full object-cover"
                loading="eager"
              />
              {/* Accent corner */}
              <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full border border-[#2A2725]/20 bg-[#F8F6F4]/80 backdrop-blur-md flex items-center justify-center">
                <span className="font-serif text-3xl font-light italic text-[#9F8271]">
                  VA
                </span>
              </div>
            </motion.div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="hidden md:flex absolute -right-2 top-10 items-center gap-3 px-5 py-3 rounded-full bg-[#F8F6F4] border border-[#2A2725]/10 shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs uppercase tracking-[0.18em] text-[#2A2725]">
                Atendendo hoje
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle marquee divider */}
      <div className="mt-20 md:mt-28 border-t border-b border-[#2A2725]/10 py-5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee gap-12 font-serif text-xl md:text-2xl text-[#2A2725]/70 italic font-light">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="flex items-center gap-12">
              Progressiva Orgânica
              <span className="text-[#C8B0A1]">✦</span>
              Alinhamento Capilar
              <span className="text-[#C8B0A1]">✦</span>
              Retoque de Raiz
              <span className="text-[#C8B0A1]">✦</span>
              Tratamentos Personalizados
              <span className="text-[#C8B0A1]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
