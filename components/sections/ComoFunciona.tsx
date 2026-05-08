"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { config } from "@/lib/config";
import TextReveal from "@/components/ui/TextReveal";
import InfiniteCarousel from "@/components/ui/InfiniteCarousel";

function ModalidadeCollapse({
  tag,
  descricaoCompacta,
}: {
  tag: string;
  descricaoCompacta: string;
}) {
  const [open, setOpen] = useState(false);
  const contentId = useId();

  return (
    <div className="rounded-lg border-l-2 border-marrom-rosado bg-creme">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold uppercase tracking-wide text-marrom-rosado"
      >
        <span>{tag}</span>
        <motion.svg
          className="h-4 w-4 shrink-0"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          initial={false}
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <path d="M4 6l4 4 4-4" />
        </motion.svg>
      </button>
      <motion.div
        id={contentId}
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <p className="px-4 pb-4 text-base text-text-light leading-relaxed">
          {descricaoCompacta}
        </p>
      </motion.div>
    </div>
  );
}

function PassoCard({
  passo,
  className = "",
}: {
  passo: (typeof config.passos)[number];
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(33,31,30,0.1)" }}
      className={`h-full bg-white rounded-xl shadow-card p-6 transition-shadow duration-300 sm:p-8 ${className}`}
    >
      <div className="flex items-start gap-5">
        {/* Number badge */}
        <div className="shrink-0 w-12 h-12 rounded-full bg-rosa-terroso/30 flex items-center justify-center font-bold text-xl text-marrom-chocolate">
          {passo.numero}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-semibold text-preto-suave mb-3">
            {passo.titulo}
          </h3>

          {"textos" in passo && (passo.textos as string[]).length > 0 && (
            <div className="flex flex-col gap-3 mb-4">
              {(passo.textos as string[]).map((t, i) => (
                <p
                  key={i}
                  className="text-base text-text-light leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: t }}
                />
              ))}
            </div>
          )}

          {/* Modalities (step 1) */}
          {"modalidades" in passo && passo.modalidades && (
            <div className="flex flex-col gap-3 lg:gap-4">
              {passo.modalidades.map((mod, i) => (
                <ModalidadeCollapse
                  key={i}
                  tag={mod.tag}
                  descricaoCompacta={mod.descricaoCompacta}
                />
              ))}
            </div>
          )}

          {/* Sub-items (step 3) */}
          {"subItens" in passo && passo.subItens && (
            <ul className="flex flex-col divide-y divide-bege-medio list-none m-0 p-0">
              {passo.subItens.map((sub, i) => (
                <li key={i} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span className="text-base font-semibold text-preto-suave">
                      {sub.titulo}
                    </span>
                    {"badge" in sub && sub.badge && (
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rosa-terroso/30 text-marrom-chocolate whitespace-nowrap">
                        {sub.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className="text-base text-text-light leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: sub.descricao }}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function ComoFunciona() {
  return (
    <section
      id="saiba-como-funciona"
      className="section bg-bege-medio relative overflow-hidden"
      aria-labelledby="como-funciona-titulo"
    >
      <div className="container relative">
        {/* Header */}
        <div className="section__header">
          <TextReveal
            id="como-funciona-titulo"
            text={config.textos.comoFunciona.titulo}
            className="section__title"
            stagger={0.08}
          />
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="section__subtitle"
          >
            {config.textos.comoFunciona.subtitulo}
          </motion.p>
        </div>

        {/* Mobile carousel */}
        <InfiniteCarousel speed={28} gap={18} showControls className="lg:hidden">
          {config.passos.map((passo) => (
            <PassoCard
              key={passo.numero}
              passo={passo}
              className="w-[78vw] max-w-[340px] shrink-0"
            />
          ))}
        </InfiniteCarousel>

        {/* Desktop steps */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="hidden lg:grid lg:grid-cols-3 lg:gap-6"
        >
          {config.passos.map((passo) => (
            <PassoCard key={passo.numero} passo={passo} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
