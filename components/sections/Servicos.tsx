"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { config } from "@/lib/config";
import InfiniteCarousel from "@/components/ui/InfiniteCarousel";

export default function Servicos() {
  return (
    <section
      id="servicos"
      className="section bg-bege-claro"
      aria-labelledby="servicos-titulo"
    >
      <div className="container">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="section__header"
        >
          <h2 id="servicos-titulo" className="section__title">
            {config.textos.servicos.titulo}
          </h2>
          <p className="section__subtitle">
            {config.textos.servicos.subtitulo}
          </p>
        </motion.div>

        {/* Mobile carousel */}
        <InfiniteCarousel speed={34} gap={18} showControls className="md:hidden">
          {config.servicos.map((servico) => (
            <motion.article
              key={servico.id}
              whileHover={{
                y: -6,
                boxShadow: "0 10px 15px rgba(33,31,30,0.12)",
              }}
              className="glass-dark bg-creme rounded-xl p-6 shadow-card flex h-full w-[76vw] max-w-[320px] shrink-0 flex-col gap-4 transition-shadow duration-300 cursor-default"
              style={{
                background: "rgba(250,248,245,0.9)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(93,64,55,0.08)",
              }}
            >
              <div className="w-14 h-14 rounded-full flex items-center justify-center bg-rosa-terroso/20">
                <Image
                  src={`/images/icons/${servico.icone}.svg`}
                  alt=""
                  width={30}
                  height={30}
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-xl font-semibold text-preto-suave">
                {servico.titulo}
              </h3>
              <p className="text-base text-text-light leading-relaxed flex-1">
                {servico.descricao}
              </p>
            </motion.article>
          ))}
        </InfiniteCarousel>

        {/* Desktop cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="hidden md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-3"
        >
          {config.servicos.map((servico) => (
            <motion.article
              key={servico.id}
              variants={fadeInUp}
              whileHover={{
                y: -6,
                boxShadow: "0 10px 15px rgba(33,31,30,0.12)",
              }}
              className="glass-dark bg-creme rounded-xl p-6 shadow-card flex flex-col gap-4 transition-shadow duration-300 cursor-default"
              style={{
                background: "rgba(250,248,245,0.9)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(93,64,55,0.08)",
              }}
            >
              <div className="w-14 h-14 rounded-full flex items-center justify-center bg-rosa-terroso/20">
                <Image
                  src={`/images/icons/${servico.icone}.svg`}
                  alt=""
                  width={30}
                  height={30}
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-xl font-semibold text-preto-suave">
                {servico.titulo}
              </h3>
              <p className="text-base text-text-light leading-relaxed flex-1">
                {servico.descricao}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
