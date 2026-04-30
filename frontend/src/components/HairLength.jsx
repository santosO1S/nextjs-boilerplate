import { motion } from "framer-motion";
import { HAIR_LENGTHS } from "../lib/site-data";

export default function HairLength() {
  return (
    <section
      id="comprimentos"
      className="relative py-24 md:py-40 bg-[#F8F6F4]"
      data-testid="hair-length-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16 md:mb-20">
          <div className="md:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-xs uppercase tracking-[0.3em] text-[#9F8271] mb-6 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#9F8271]" />
              Comprimento do cabelo
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-tighter leading-[1.05] text-[#2A2725]"
            >
              Identifique o seu{" "}
              <span className="italic text-[#9F8271]">tamanho.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-5 text-base font-light text-[#2A2725]/75 leading-relaxed self-end"
          >
            O valor de alguns procedimentos pode variar conforme o tamanho do
            cabelo. Confira a referência abaixo para alinhar expectativa de
            valor antes do agendamento.
          </motion.p>
        </div>

        {/* Lengths grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {HAIR_LENGTHS.map((length, i) => (
            <motion.div
              key={length.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="group relative p-6 md:p-8 rounded-[1.5rem] border border-[#2A2725]/10 bg-[#F8F6F4] hover:border-[#9F8271] hover:bg-[#EFEBE6]/40 transition-all duration-500 overflow-hidden"
              data-testid={`length-${length.name.toLowerCase().replace(/\s/g, "-")}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#9F8271] mb-2">
                    0{i + 1}
                  </p>
                  <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight text-[#2A2725] leading-tight">
                    {length.name}
                  </h3>
                  <p className="mt-3 text-sm font-light text-[#2A2725]/70">
                    {length.detail}
                  </p>
                </div>
                {/* Length bar visual */}
                <div className="flex flex-col items-end gap-1.5 mt-1">
                  <span
                    className="block bg-[#9F8271] rounded-full"
                    style={{
                      width: `${20 + i * 8}px`,
                      height: "2px",
                    }}
                  />
                  <span
                    className="block bg-[#C8B0A1] rounded-full"
                    style={{
                      width: `${30 + i * 6}px`,
                      height: "2px",
                    }}
                  />
                  <span
                    className="block bg-[#C8B0A1]/60 rounded-full"
                    style={{
                      width: `${15 + i * 9}px`,
                      height: "2px",
                    }}
                  />
                </div>
              </div>

              {/* Hover orb */}
              <div className="absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-[#C8B0A1]/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
