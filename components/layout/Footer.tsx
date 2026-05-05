import Image from "next/image";
import { config, getWhatsAppLink, getInstagramUrl, imgSrc } from "@/lib/config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-preto-suave text-white"
      role="contentinfo"
      aria-label="Rodapé"
    >
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a
              href="/"
              aria-label="Ellen Pessoa Nutricionista — Página inicial"
            >
              <Image
                src={imgSrc("/images/logo/ellenpessoa-nutri.svg")}
                alt="Ellen Pessoa Nutricionista"
                width={160}
                height={40}
                className="h-10 w-auto mb-4 brightness-0 invert"
              />
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-rosa-terroso mb-4">
              Navegação
            </h3>
            <ul className="flex flex-col gap-2 list-none m-0 p-0">
              {[
                { href: "#sobre", label: "Sobre" },
                { href: "#servicos", label: "Serviços" },
                { href: "#contato", label: "Contato" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-text-muted hover:text-white transition-colors duration-200 no-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-rosa-terroso mb-4">
              Contato
            </h3>
            <ul className="flex flex-col gap-3 list-none m-0 p-0">
              <li className="flex items-start gap-2">
                <Image
                  src={imgSrc("/images/icons/icon-whatsapp-white.svg")}
                  alt=""
                  width={16}
                  height={16}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted hover:text-white transition-colors duration-200 no-underline"
                >
                  {config.contato.telefone.formatado}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 shrink-0 text-text-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
                <a
                  href={`mailto:${config.contato.email}`}
                  className="text-sm text-text-muted hover:text-white transition-colors duration-200 no-underline"
                >
                  {config.contato.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 shrink-0 text-text-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                  />
                </svg>
                <span className="text-sm text-text-muted">
                  {config.contato.localizacao.cidade}/
                  {config.contato.localizacao.estado} •{" "}
                  {config.contato.localizacao.atendimento}
                </span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-rosa-terroso mb-4">
              Redes Sociais
            </h3>
            <div className="flex gap-3">
              <a
                href={getInstagramUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Ellen Pessoa"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-marrom-rosado transition-colors duration-300 no-underline"
              >
                <svg
                  className="w-5 h-5 text-white"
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
                aria-label="WhatsApp da Ellen Pessoa"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-marrom-rosado transition-colors duration-300 no-underline"
              >
                <Image
                  src={imgSrc("/images/icons/icon-whatsapp-white.svg")}
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-text-muted">
          <span>
            © {year} Ellen Pessoa Nutricionista. Todos os direitos reservados.
          </span>
          <span>{config.personal.crn.completo()}</span>
        </div>
      </div>
    </footer>
  );
}
