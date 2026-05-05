"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  heroTitleContainer,
  heroWord,
  heroSubtitle,
  heroCtas,
  heroImage,
} from "@/lib/animations";
import { config, getWhatsAppLink, imgSrc } from "@/lib/config";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: mounted ? ref : undefined,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  if (!mounted) {
    return (
      <section
        className="relative min-h-screen flex items-center bg-bege-claro overflow-hidden pt-[72px]"
        aria-label="Apresentação"
      />
    );
  }

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center bg-bege-claro overflow-hidden pt-[72px]"
      aria-label="Apresentação"
    >
      {/* Decorative gradient */}
      <div
        className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, rgba(161,114,106,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="container py-16 lg:py-24">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.h1
              variants={heroTitleContainer}
              initial="hidden"
              animate="visible"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-preto-suave leading-tight mb-5"
            >
              {config.textos.hero.titulo.split(" ").map((word, i) => (
                <motion.span
                  key={`pre-${i}`}
                  variants={heroWord}
                  className="inline-block mr-[0.28em]"
                >
                  {word}
                </motion.span>
              ))}
              <span className="text-marrom-rosado">
                {config.textos.hero.tituloDestaque
                  .split(" ")
                  .map((word, i, arr) => (
                    <motion.span
                      key={`mid-${i}`}
                      variants={heroWord}
                      className={`inline-block ${
                        i < arr.length - 1 ? "mr-[0.28em]" : ""
                      }`}
                    >
                      {word}
                    </motion.span>
                  ))}
              </span>
              <motion.span
                variants={heroWord}
                className="inline-block ml-[0.28em]"
              >
                {config.textos.hero.tituloFim}
              </motion.span>
            </motion.h1>

            <motion.p
              variants={heroSubtitle}
              initial="hidden"
              animate="visible"
              className="text-base sm:text-lg text-text-light leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
              dangerouslySetInnerHTML={{ __html: config.textos.hero.subtitulo }}
            />

            <motion.div
              variants={heroCtas}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href={getWhatsAppLink("Olá! Gostaria de agendar uma consulta.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-marrom-chocolate text-white font-medium px-7 py-3.5 rounded-lg hover:bg-marrom-chocolate-dark transition-colors duration-300 no-underline w-full sm:w-auto justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Image
                  src={imgSrc("/images/icons/icon-whatsapp-white.svg")}
                  alt=""
                  width={18}
                  height={18}
                  aria-hidden="true"
                />
                Agendar consulta
              </motion.a>

              <motion.a
                href="#saiba-como-funciona"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#saiba-como-funciona")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex items-center gap-2 border border-marrom-chocolate text-marrom-chocolate font-medium px-7 py-3.5 rounded-lg hover:bg-marrom-chocolate hover:text-white transition-colors duration-300 no-underline w-full sm:w-auto justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Saiba como funciona
              </motion.a>
            </motion.div>
          </div>

          {/* Image with parallax */}
          <motion.div
            variants={heroImage}
            initial="hidden"
            animate="visible"
            className="flex-shrink-0"
            style={{ y: imageY }}
          >
            <div className="relative w-[280px] sm:w-[360px] lg:w-[420px] xl:w-[460px]">
              <div
                className="absolute inset-0 rounded-2xl"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle at 60% 40%, rgba(212,181,168,0.35) 0%, transparent 70%)",
                }}
              />
              <Image
                src={imgSrc("/images/hero/ellen-pessoa-hero.jpg")}
                alt="Ellen Pessoa, Nutricionista"
                width={460}
                height={560}
                priority
                fetchPriority="high"
                className="relative rounded-2xl w-full h-auto shadow-xl object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
