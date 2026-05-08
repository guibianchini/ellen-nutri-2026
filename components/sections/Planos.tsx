"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/animations";
import { config, getWhatsAppLink } from "@/lib/config";

const headerColors: Record<string, string> = {
  mensal: "bg-marrom-rosado",
  trimestral: "bg-marrom-medio",
  semestral: "bg-marrom-chocolate",
};

export default function Planos() {
  return (
    <section
      id="planos"
      className="section bg-bege-claro"
      aria-labelledby="planos-titulo"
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
          <h2 id="planos-titulo" className="section__title">
            {config.textos.planos.titulo}
          </h2>
          <p className="section__subtitle">{config.textos.planos.subtitulo}</p>
        </motion.div>

        {/* Plans grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {config.planos.map((plano) => {
            const mobileOrder = plano.featured
              ? "order-1 md:order-[0]"
              : plano.id === "mensal"
                ? "order-2 md:order-[0]"
                : "order-3 md:order-[0]";

            return (
              <motion.article
                key={plano.id}
                variants={plano.featured ? scaleIn : fadeInUp}
                whileHover={{
                  y: -6,
                  boxShadow: "0 12px 24px rgba(33,31,30,0.14)",
                }}
                className={[
                  mobileOrder,
                  "bg-creme rounded-xl overflow-hidden flex flex-col transition-shadow duration-300 relative",
                  plano.featured
                    ? "shadow-xl ring-2 ring-marrom-medio"
                    : "shadow-card",
                ].join(" ")}
              >
              {plano.featured && (
                <div className="absolute top-4 right-4 bg-marrom-chocolate text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                  Em destaque
                </div>
              )}
              {/* Header */}
              <div
                className={`${headerColors[plano.cor]} px-6 py-5 text-white`}
              >
                <h3 className="text-2xl font-bold mb-1">{plano.nome}</h3>
                <p className="text-base text-white/85">{plano.resumo}</p>
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-6 gap-4">
                <ul className="flex flex-col gap-0 list-none m-0 p-0 flex-1">
                  {plano.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 py-3 border-b border-bege-medio last:border-0"
                    >
                      <Image
                        src={`/images/icons/${feat.icone}.svg`}
                        alt=""
                        width={18}
                        height={18}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                      <span className="text-base text-text-light">
                        {feat.texto}
                      </span>
                    </li>
                  ))}
                </ul>

                <motion.a
                  href={getWhatsAppLink(plano.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full py-3 px-4 rounded-lg font-medium text-base bg-marrom-chocolate text-white hover:bg-marrom-chocolate-dark transition-colors duration-300 no-underline"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Quero agendar
                </motion.a>
              </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Consultoria */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="overflow-hidden rounded-xl bg-white shadow-card lg:grid lg:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.65fr)]"
        >
          <div className="flex flex-col justify-between gap-8 border-l-4 border-marrom-rosado bg-bege-medio px-6 py-6 sm:px-8 sm:py-8">
            <div>
              <h3 className="text-2xl font-semibold text-preto-suave">
                Consultoria mensal ou trimestral
              </h3>
              <p className="mt-2 text-base text-marrom-rosado">
                Planejamento completo com apenas um formulário!
              </p>
            </div>

            <motion.a
              href={getWhatsAppLink(
                "Olá! Gostaria de saber mais sobre a Consultoria nutricional.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-marrom-chocolate px-6 py-2.5 text-base font-medium text-marrom-chocolate no-underline transition-colors duration-300 hover:bg-marrom-chocolate hover:text-white"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Saiba mais sobre a consultoria
            </motion.a>
          </div>

          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(260px,0.9fr)]">
              <div>
                <p className="text-base text-text-light leading-relaxed mb-4">
                  Na consultoria não trabalharemos com consulta. Sua dieta e
                  planejamento serão entregues a partir das respostas de um
                  formulário detalhado sobre objetivos, rotina e contexto.{" "}
                  <strong className="text-preto-suave">
                    O mesmo cuidado das consultas de acompanhamento, com mais
                    eficiência e acessibilidade.
                  </strong>
                </p>
                <p className="text-base text-text-light leading-relaxed">
                  Ideal para quem busca a segurança de um{" "}
                  <strong className="text-preto-suave">
                    planejamento feito sob medida
                  </strong>
                  , mas não pode investir no acompanhamento no momento.
                </p>
              </div>

              <div className="flex flex-col gap-5">
                <div className="border-y border-bege-medio py-4">
                  <h4 className="text-base font-semibold text-preto-suave mb-3">
                    Incluso junto com o planejamento:
                  </h4>
                  <ul className="flex flex-col gap-2 list-none m-0 p-0">
                    {[
                      "Checkin semanal para visualizar sua rotina e te direcionar melhor",
                      "Ajustes limitados no planejamento e dieta (1x/semana)",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg
                          className="w-4 h-4 text-marrom-rosado mt-0.5 shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-base text-text-light">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-base text-text-light">
                  <strong className="text-preto-suave">Pagamento</strong> via
                  PIX ou no Cartão de Crédito em 1x (mensal) ou até 3x
                  (trimestral).
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-lg border-l-4 border-marrom-rosado bg-rosa-terroso/10">
              <p className="text-base text-text-light leading-relaxed">
                <strong className="text-preto-suave">Atenção:</strong> este
                formato não é indicado se você nunca teve contato anterior com
                nutricionistas, se entende pouco ou nada sobre alimentos e
                nutrição, ou se tem alguma condição específica que exige atenção
                máxima, como diabetes tipo 1 ou 2.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
