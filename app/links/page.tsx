import type { Metadata } from "next";
import Image from "next/image";
import { config, getWhatsAppLink, getInstagramUrl, imgSrc } from "@/lib/config";

export const metadata: Metadata = {
  title: "Ellen Pessoa | Links",
  description:
    "Links importantes da nutricionista Ellen Pessoa. Agende sua consulta, acesse conteúdos e redes sociais.",
  robots: { index: true, follow: true },
};

const links = [
  {
    href: getWhatsAppLink("Olá! Gostaria de agendar uma consulta."),
    label: "Agendar Consulta",
    icon: "/images/icons/icon-whatsapp-white.svg",
    primary: true,
    external: true,
  },
  {
    href: "/",
    label: "Visite meu Site",
    icon: "/images/icons/icon-globe.svg",
    primary: false,
    external: false,
  },
  {
    href: "/#depoimentos",
    label: "Ver Depoimentos",
    icon: "/images/icons/icon-star-dark.svg",
    primary: false,
    external: false,
  },
  {
    href: "/#servicos",
    label: "Conhecer Serviços",
    icon: "/images/icons/icon-list.svg",
    primary: false,
    external: false,
  },
];

export default function LinksPage() {
  return (
    <div className="min-h-screen bg-bege-claro flex flex-col items-center px-4 py-10 relative overflow-hidden">
      {/* Decorative radial */}
      <div
        className="fixed bottom-[-100px] right-[-100px] w-[300px] h-[300px] rounded-full pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, rgba(161,114,106,0.15) 0%, transparent 70%)",
        }}
      />

      <div className="w-full max-w-[480px] flex flex-col items-center">
        {/* Profile */}
        <header className="text-center mb-8">
          <Image
            src={imgSrc("/images/hero/ellen-pessoa-hero.jpg")}
            alt="Ellen Pessoa - Nutricionista"
            width={100}
            height={100}
            className="w-24 h-24 rounded-full object-cover border-2 border-marrom-chocolate mx-auto mb-4"
            priority
          />
          <h1 className="font-bold text-2xl text-preto-suave mb-0.5">
            {config.personal.nome}
          </h1>
          <p className="text-sm text-text-light mb-2">
            {config.personal.profissao}
          </p>
          <p className="text-sm text-text-light max-w-[280px] mx-auto leading-snug">
            Emagrecimento saudável com estratégia prática e resultados
            duradouros ✨
          </p>
        </header>

        {/* Links */}
        <nav
          className="w-full flex flex-col gap-3 mb-8"
          aria-label="Links importantes"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className={[
                "flex items-center justify-center gap-3 w-full px-6 py-4 rounded-xl font-medium text-[0.9375rem] no-underline transition-all duration-300",
                "shadow-sm hover:shadow-md hover:-translate-y-0.5",
                link.primary
                  ? "bg-marrom-chocolate text-white border-2 border-marrom-chocolate hover:bg-marrom-chocolate-dark"
                  : "bg-white text-preto-suave border-2 border-transparent hover:border-marrom-chocolate",
              ].join(" ")}
            >
              <Image
                src={link.icon}
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
                className={link.primary ? "" : "opacity-70"}
              />
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social */}
        <div className="flex gap-4 mb-8">
          <a
            href={getInstagramUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex items-center justify-center w-11 h-11 rounded-full bg-white hover:bg-marrom-chocolate hover:text-white text-preto-suave transition-colors duration-300 no-underline shadow-sm group"
          >
            <svg
              className="w-5 h-5 group-hover:text-white text-preto-suave transition-colors"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </a>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex items-center justify-center w-11 h-11 rounded-full bg-white hover:bg-marrom-chocolate transition-colors duration-300 no-underline shadow-sm group"
          >
            <Image
              src={imgSrc("/images/icons/icon-whatsapp-brown.svg")}
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="group-hover:brightness-0 group-hover:invert transition-all"
            />
          </a>
        </div>

        {/* Footer */}
        <footer className="text-center mt-auto pt-4">
          <p className="text-xs text-text-muted">
            {config.personal.crn.completo()} •{" "}
            <a
              href="/"
              className="text-marrom-chocolate no-underline hover:underline"
            >
              ellenpessoanutri.com.br
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
