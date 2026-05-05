"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInLeft, fadeInRight } from "@/lib/animations";
import { config, getWhatsAppLink, imgSrc } from "@/lib/config";

export default function CtaFinal() {
  return (
    <section
      id="contato"
      className="section relative bg-marrom-chocolate overflow-hidden"
      aria-labelledby="cta-final-titulo"
    >
      {/* Decorative radial watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, rgba(212,181,168,0.8) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          {/* Content */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex-1 text-center lg:text-left"
          >
            <h2
              id="cta-final-titulo"
              className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight"
            >
              {config.textos.ctaFinal.titulo}
            </h2>
            <p className="text-base sm:text-lg text-white/85 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {config.textos.ctaFinal.subtitulo}
            </p>
            <motion.a
              href={getWhatsAppLink("Olá! Gostaria de agendar uma consulta.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-marrom-chocolate font-semibold px-8 py-4 rounded-lg hover:bg-bege-claro transition-colors duration-300 no-underline text-base"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Image
                src={imgSrc("/images/icons/icon-whatsapp-brown.svg")}
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
              {config.textos.ctaFinal.botao}
            </motion.a>
          </motion.div>

          {/* Image */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex-shrink-0"
          >
            <Image
              src={imgSrc("/images/cta/ellen-pessoa-cta.jpg")}
              alt="Ellen Pessoa"
              width={440}
              height={500}
              className="rounded-2xl w-full max-w-[340px] lg:max-w-[440px] h-auto object-cover mx-auto"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
