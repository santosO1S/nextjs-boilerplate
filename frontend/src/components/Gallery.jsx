import { motion } from "framer-motion";
import { IMAGES } from "../lib/site-data";

const galleryItems = [
  {
    src: IMAGES.gallery1,
    alt: "Resultado de progressiva — cabelo liso e brilhante",
    span: "md:col-span-5 md:row-span-2",
    aspect: "aspect-[4/5]",
  },
  {
    src: IMAGES.salonInterior,
    alt: "Interior do studio",
    span: "md:col-span-7",
    aspect: "aspect-[4/3]",
  },
  {
    src: IMAGES.gallery2,
    alt: "Cabelo alinhado com técnica personalizada",
    span: "md:col-span-4",
    aspect: "aspect-square",
  },
  {
    src: IMAGES.aboutAccent,
    alt: "Detalhes do atendimento",
    span: "md:col-span-3",
    aspect: "aspect-square",
  },
];

export default function Gallery() {
  return (
    <section
      id="galeria"
      className="relative py-24 md:py-40 bg-[#EFEBE6]/40"
      data-testid="gallery-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 md:mb-16 items-end">
          <div className="md:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-xs uppercase tracking-[0.3em] text-[#9F8271] mb-6 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#9F8271]" />
              Resultados
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-tighter leading-[1.05] text-[#2A2725]"
            >
              Movimento, brilho e{" "}
              <span className="italic text-[#9F8271]">naturalidade.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-5 text-base font-light text-[#2A2725]/75 leading-relaxed"
          >
            Um pouco do que acontece dentro do studio. Em breve, mais
            transformações reais das clientes que confiam o cabelo a mim.
          </motion.p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:auto-rows-[280px] gap-4 md:gap-5">
          {galleryItems.map((item, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-[1.5rem] bg-[#EFEBE6] group ${item.span} ${item.aspect} md:aspect-auto md:h-full`}
              data-testid={`gallery-item-${i}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A2725]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
