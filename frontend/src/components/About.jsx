import { motion } from "framer-motion";
import { IMAGES } from "../lib/site-data";

export default function About() {
  return (
    <section
      id="sobre"
      className="relative py-24 md:py-40 bg-[#F8F6F4]"
      data-testid="about-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Image column */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Background block */}
              <div className="absolute -top-6 -left-6 w-full h-full rounded-[2rem] bg-[#EFEBE6]" />

              {/* Main image */}
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden">
                <img
                  src={IMAGES.viviane}
                  alt="Viviane Almeida, especialista em alisamentos"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Float accent */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -bottom-10 -right-4 md:-right-12 w-36 md:w-44 aspect-square rounded-full overflow-hidden border-8 border-[#F8F6F4] hidden sm:block"
              >
                <img
                  src={IMAGES.aboutAccent}
                  alt="Detalhes do estúdio"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Copy column */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-xs uppercase tracking-[0.3em] text-[#9F8271] mb-6 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#9F8271]" />
              Bem vinda
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-tighter leading-[1.05] text-[#2A2725]"
            >
              Cada fio,{" "}
              <span className="italic text-[#9F8271]">uma história.</span>
              <br />
              Cada atendimento, <br className="hidden sm:block" />
              a sua melhor versão.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-10 space-y-5 text-base md:text-lg font-light leading-relaxed text-[#2A2725]/80 max-w-2xl"
            >
              <p>
                Sou a <strong className="font-medium">Viviane Almeida</strong>,
                profissional especializada em alisamentos e tratamentos
                capilares. Trabalho com protocolos personalizados, priorizando
                saúde, estrutura e resultado duradouro.
              </p>
              <p>
                Também ofereço outros serviços voltados à transformação e
                valorização dos fios, sempre com técnica e excelência. Aqui,
                cada atendimento é pensado para realçar a sua melhor versão.
              </p>
            </motion.div>

            {/* Pillars */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl"
            >
              {[
                {
                  title: "Protocolo",
                  body: "Plano capilar personalizado para cada tipo de fio.",
                },
                {
                  title: "Saúde",
                  body: "Produtos cuidadosamente selecionados que preservam a fibra.",
                },
                {
                  title: "Resultado",
                  body: "Alinhamento com movimento, brilho e naturalidade.",
                },
              ].map((p) => (
                <div
                  key={p.title}
                  className="p-6 rounded-2xl border border-[#2A2725]/10 bg-[#F8F6F4] hover:border-[#9F8271]/50 hover:bg-[#EFEBE6]/50 transition-colors duration-500"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9F8271]">
                    {p.title}
                  </p>
                  <p className="mt-3 text-sm font-light text-[#2A2725]/80 leading-relaxed">
                    {p.body}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
