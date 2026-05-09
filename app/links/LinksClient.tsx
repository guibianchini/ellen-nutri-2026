"use client";

import Image from "next/image";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { config, getWhatsAppLink, getInstagramUrl } from "@/lib/config";
import { buttonTap, easingOut } from "@/lib/animations";

type LinkItem = {
  href: string;
  label: string;
  description: string;
  icon: string;
  primary?: boolean;
  accent?: boolean;
  external?: boolean;
};

const bioSource = "Vim pelo Instagram.";
const campaign = "?utm_source=instagram&utm_medium=bio&utm_campaign=links";

const links: LinkItem[] = [
  {
    href: getWhatsAppLink(
      `Olá! ${bioSource} Quero agendar uma consulta. Pode me passar horários e próximos passos?`,
    ),
    label: "Agendar consulta",
    description: "Fale no WhatsApp para ver horários e próximos passos.",
    icon: "/images/icons/icon-whatsapp-white.svg",
    primary: true,
    external: true,
  },
  {
    href: getWhatsAppLink(
      `Olá! ${bioSource} Tenho uma dúvida antes de agendar. Pode me ajudar a entender o melhor formato para mim?`,
    ),
    label: "Tirar dúvida rápida",
    description: "Entenda qual formato combina melhor com você.",
    icon: "/images/icons/icon-whatsapp-brown.svg",
    accent: true,
    external: true,
  },
  {
    href: `/${campaign}#planos`,
    label: "Ver planos e formatos",
    description: "Mensal, trimestral, semestral e consultoria.",
    icon: "/images/icons/icon-book.svg",
  },
  {
    href: `/${campaign}#saiba-como-funciona`,
    label: "Como funciona",
    description: "Veja as etapas do acompanhamento nutricional.",
    icon: "/images/icons/icon-lightbulb.svg",
  },
  {
    href: `/${campaign}#depoimentos`,
    label: "Ver depoimentos",
    description: "Resultados e experiências de pacientes.",
    icon: "/images/icons/icon-star-dark.svg",
  },
  {
    href: `/${campaign}#servicos`,
    label: "Conhecer serviços",
    description: "Emagrecimento, corrida, saúde, hábitos e hipertrofia.",
    icon: "/images/icons/icon-list.svg",
  },
  {
    href: `/${campaign}`,
    label: "Site completo",
    description: "Acesse a página principal com todas as informações.",
    icon: "/images/icons/icon-globe.svg",
  },
];

const pageVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: easingOut },
  },
};

const linkHover = {
  y: -3,
  boxShadow: "0 10px 22px rgba(33, 31, 30, 0.12)",
  transition: { duration: 0.2, ease: easingOut },
};

export default function LinksClient() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.main
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        className="min-h-screen bg-bege-claro flex flex-col items-center px-4 py-8 sm:py-10"
      >
        <div className="w-full max-w-[480px] min-h-[calc(100vh-5rem)] flex flex-col items-center">
          <motion.header variants={itemVariants} className="text-center mb-7">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={buttonTap}
              className="mx-auto mb-4 h-24 w-24 rounded-full bg-marrom-chocolate p-[2px] shadow-sm"
            >
              <Image
                src="/images/hero/ellen-pessoa-avatar-links.webp"
                alt="Ellen Pessoa - Nutricionista"
                width={100}
                height={100}
                className="block h-full w-full rounded-full object-cover"
                priority
              />
            </motion.div>
            <h1 className="text-[1.6rem] font-bold leading-tight text-preto-suave mb-1">
              {config.personal.nome}
            </h1>
            <p className="text-[0.9375rem] leading-snug text-text-light">
              {config.personal.profissao} | {config.personal.crn.completo()}
            </p>
            <p className="mt-3 text-[0.9375rem] leading-snug text-text-light max-w-[340px] mx-auto">
              Nutrição prática para emagrecimento, performance e uma rotina
              possível de manter.
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.1em] text-marrom-medio">
              Palmas/TO e online
            </p>
          </motion.header>

          <motion.nav
            variants={pageVariants}
            className="w-full flex flex-col gap-3 mb-7"
            aria-label="Links importantes"
          >
            {links.map((link) => (
              <motion.a
                key={link.href}
                variants={itemVariants}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                whileHover={linkHover}
                whileTap={buttonTap}
                className={[
                  "group flex w-full items-center gap-3 rounded-lg border px-4 py-4 text-left no-underline transition-colors duration-300",
                  link.primary
                    ? "border-marrom-chocolate bg-marrom-chocolate text-white hover:bg-marrom-chocolate-dark"
                    : link.accent
                      ? "border-marrom-medio bg-creme text-preto-suave hover:bg-bege-medio"
                      : "border-transparent bg-creme text-preto-suave hover:border-marrom-medio",
                ].join(" ")}
              >
                <span
                  className={[
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                    link.primary ? "bg-white/12" : "bg-bege-claro",
                  ].join(" ")}
                >
                  <Image
                    src={link.icon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                    className={link.primary ? "" : "opacity-80"}
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-base font-semibold leading-snug">
                    {link.label}
                  </span>
                  <span
                    className={[
                      "text-[0.8125rem] leading-[1.35]",
                      link.primary ? "text-white/85" : "text-text-light",
                    ].join(" ")}
                  >
                    {link.description}
                  </span>
                </span>
                <svg
                  className={[
                    "h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5",
                    link.primary ? "text-white/80" : "text-marrom-chocolate",
                  ].join(" ")}
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 3.5L10.5 8L6 12.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.a>
            ))}
          </motion.nav>

          <motion.nav
            variants={itemVariants}
            className="flex items-center gap-3 mb-7"
            aria-label="Redes sociais"
          >
            <motion.a
              href={getInstagramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={buttonTap}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-preto-suave shadow-sm no-underline transition-colors duration-300 hover:bg-marrom-chocolate hover:text-white"
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </motion.a>
            <motion.a
              href={getWhatsAppLink(`Olá! ${bioSource}`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={buttonTap}
              className="group flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm no-underline transition-colors duration-300 hover:bg-marrom-chocolate"
            >
              <Image
                src="/images/icons/icon-whatsapp-brown.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
                className="transition-all group-hover:brightness-0 group-hover:invert"
              />
            </motion.a>
          </motion.nav>

          <motion.footer
            variants={itemVariants}
            className="text-center mt-auto pt-2"
          >
            <p className="text-xs text-text-muted">
              {config.contato.telefone.formatado} |{" "}
              <a
                href={`/${campaign}`}
                className="text-marrom-chocolate no-underline hover:underline"
              >
                ellenpessoanutri.com.br
              </a>
            </p>
          </motion.footer>
        </div>
      </motion.main>
    </MotionConfig>
  );
}
