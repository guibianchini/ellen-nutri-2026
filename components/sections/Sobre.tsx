"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  fadeInLeft,
  fadeInRight,
  staggerContainer,
  fadeInUp,
} from "@/lib/animations";
import { imgSrc } from "@/lib/config";
import { config } from "@/lib/config";
import TextReveal from "@/components/ui/TextReveal";

export default function Sobre() {
  return (
    <section
      id="sobre"
      className="section relative bg-bege-medio overflow-hidden"
      aria-labelledby="sobre-titulo"
    >
      {/* Decorative radial */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, rgba(161,114,106,0.1) 0%, transparent 70%)",
        }}
      />

      <div className="container relative">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex-shrink-0 w-full max-w-[300px] lg:max-w-[360px] mx-auto lg:mx-0"
          >
            <Image
              src={imgSrc("/images/hero/ellen-pessoa-sobre.jpg")}
              alt="Ellen Pessoa, Nutricionista"
              width={360}
              height={440}
              className="rounded-2xl w-full h-auto shadow-lg object-cover"
              loading="lazy"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex-1"
          >
            <TextReveal
              id="sobre-titulo"
              text={config.textos.sobre.titulo}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-preto-suave mb-6"
              stagger={0.09}
            />

            <div className="flex flex-col gap-4 mb-8">
              <p
                className="text-base text-text-light leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: config.textos.sobre.paragrafo1,
                }}
              />
              <p
                className="text-base text-text-light leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: config.textos.sobre.paragrafo2,
                }}
              />
              <p className="text-base text-text-light leading-relaxed">
                {config.textos.sobre.paragrafo3}
              </p>
            </div>

            {/* Credentials */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col gap-3"
            >
              {config.credentials.map((cred, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="flex items-center gap-3"
                >
                  <Image
                    src={imgSrc(`/images/icons/${cred.icone}.svg`)}
                    alt=""
                    width={24}
                    height={24}
                    aria-hidden="true"
                    className="shrink-0"
                  />
                  <span className="text-base text-text-light">
                    {cred.texto}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
