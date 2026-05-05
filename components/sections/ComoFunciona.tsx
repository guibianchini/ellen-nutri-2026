"use client";

import { motion } from "framer-motion";
import { staggerContainerSlow, fadeInUp } from "@/lib/animations";
import { config } from "@/lib/config";
import TextReveal from "@/components/ui/TextReveal";

export default function ComoFunciona() {
  return (
    <section
      id="saiba-como-funciona"
      className="section bg-bege-medio"
      aria-labelledby="como-funciona-titulo"
    >
      <div className="container">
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

        {/* Steps */}
        <motion.div
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-6 max-w-3xl mx-auto"
        >
          {config.passos.map((passo) => (
            <motion.div
              key={passo.numero}
              variants={fadeInUp}
              whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(33,31,30,0.1)" }}
              className="bg-white rounded-xl shadow-card p-6 sm:p-8 transition-shadow duration-300"
            >
              <div className="flex items-start gap-5">
                {/* Number badge */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-rosa-terroso/30 flex items-center justify-center font-bold text-lg text-marrom-chocolate">
                  {passo.numero}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-preto-suave mb-2">
                    {passo.titulo}
                  </h3>

                  {"textos" in passo &&
                    (passo.textos as string[]).length > 0 && (
                      <div className="flex flex-col gap-3 mb-4">
                        {(passo.textos as string[]).map((t, i) => (
                          <p
                            key={i}
                            className="text-sm text-text-light leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: t }}
                          />
                        ))}
                      </div>
                    )}

                  {/* Modalities (step 1) */}
                  {"modalidades" in passo && passo.modalidades && (
                    <div className="flex flex-col sm:flex-row gap-3">
                      {passo.modalidades.map((mod, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-creme rounded-lg p-3 border-l-2 border-marrom-rosado"
                        >
                          <span className="text-xs font-semibold uppercase tracking-wide text-marrom-rosado block mb-1">
                            {mod.tag}
                          </span>
                          <p className="text-sm text-text-light">
                            {mod.descricao}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Sub-items (step 3) */}
                  {"subItens" in passo && passo.subItens && (
                    <ul className="flex flex-col divide-y divide-bege-medio list-none m-0 p-0">
                      {passo.subItens.map((sub, i) => (
                        <li key={i} className="py-3 first:pt-0 last:pb-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-sm font-semibold text-preto-suave">
                              {sub.titulo}
                            </span>
                            {"badge" in sub && sub.badge && (
                              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rosa-terroso/30 text-marrom-chocolate">
                                {sub.badge}
                              </span>
                            )}
                          </div>
                          <p
                            className="text-sm text-text-light"
                            dangerouslySetInnerHTML={{ __html: sub.descricao }}
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
