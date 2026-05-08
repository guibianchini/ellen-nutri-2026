"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { config } from "@/lib/config";
import TextReveal from "@/components/ui/TextReveal";
import InfiniteCarousel from "@/components/ui/InfiniteCarousel";

const initialColors: Record<string, string> = {
  "1": "bg-marrom-rosado",
  "2": "bg-marrom-medio",
  "3": "bg-marrom-chocolate",
};

export default function Depoimentos() {
  return (
    <section
      id="depoimentos"
      className="section bg-rosa-terroso/20"
      aria-labelledby="depoimentos-titulo"
    >
      <div className="container">
        {/* Header */}
        <div className="section__header">
          <TextReveal
            id="depoimentos-titulo"
            text={config.textos.depoimentos.titulo}
            className="section__title"
            stagger={0.065}
          />
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="section__subtitle"
          >
            {config.textos.depoimentos.subtitulo}
          </motion.p>
        </div>

        {/* Mobile carousel */}
        <InfiniteCarousel speed={24} gap={18} showControls className="md:hidden">
          {config.depoimentos.map((dep) => (
            <motion.article
              key={dep.id}
              whileHover={{
                y: -5,
                boxShadow: "0 10px 20px rgba(33,31,30,0.12)",
              }}
              className="bg-white rounded-xl p-6 shadow-card flex h-full w-[78vw] max-w-[340px] shrink-0 flex-col gap-4 relative transition-shadow duration-300 cursor-default"
            >
              {/* Decorative quote mark */}
              <span
                className="absolute top-4 right-6 text-6xl font-serif leading-none text-rosa-terroso/30 select-none pointer-events-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <blockquote
                className="text-base text-text-light leading-relaxed relative z-10 flex-1"
                dangerouslySetInnerHTML={{
                  __html: `&ldquo;${dep.texto}&rdquo;`,
                }}
              />

              <footer className="flex items-center gap-3 border-t border-bege-medio pt-4">
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0 ${initialColors[dep.cor]}`}
                  aria-hidden="true"
                >
                  {dep.inicial}
                </div>
                <div>
                  <p className="text-base font-semibold text-preto-suave">
                    {dep.nome}
                  </p>
                </div>
              </footer>
            </motion.article>
          ))}
        </InfiniteCarousel>

        {/* Desktop grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="hidden md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-3"
        >
          {config.depoimentos.map((dep) => (
            <motion.article
              key={dep.id}
              variants={fadeInUp}
              whileHover={{
                y: -5,
                boxShadow: "0 10px 20px rgba(33,31,30,0.12)",
              }}
              className="bg-white rounded-xl p-6 shadow-card flex flex-col gap-4 relative transition-shadow duration-300 cursor-default"
            >
              {/* Decorative quote mark */}
              <span
                className="absolute top-4 right-6 text-6xl font-serif leading-none text-rosa-terroso/30 select-none pointer-events-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <blockquote
                className="text-base text-text-light leading-relaxed relative z-10 flex-1"
                dangerouslySetInnerHTML={{
                  __html: `&ldquo;${dep.texto}&rdquo;`,
                }}
              />

              <footer className="flex items-center gap-3 border-t border-bege-medio pt-4">
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0 ${initialColors[dep.cor]}`}
                  aria-hidden="true"
                >
                  {dep.inicial}
                </div>
                <div>
                  <p className="text-base font-semibold text-preto-suave">
                    {dep.nome}
                  </p>
                </div>
              </footer>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
