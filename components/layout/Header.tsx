"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { mobileMenuVariants, mobileMenuItemVariants } from "@/lib/animations";
import { getWhatsAppLink, imgSrc } from "@/lib/config";

const desktopNavLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#saiba-como-funciona", label: "Saiba como funciona" },
  { href: "#contato", label: "Contato" },
];

const mobileNavLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Throttled scroll handler
  const handleScroll = useCallback(() => {
    let ticking = false;
    return () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);

          // Update active nav link
          const sections = [...desktopNavLinks, ...mobileNavLinks]
            .map((l) => l.href.replace("#", ""))
            .filter((v, i, a) => a.indexOf(v) === i);
          let current = "";
          for (const id of sections) {
            const el = document.getElementById(id);
            if (el && window.scrollY + 120 >= el.offsetTop) {
              current = id;
            }
          }
          setActiveSection(current);
          ticking = false;
        });
        ticking = true;
      }
    };
  }, []);

  useEffect(() => {
    const onScroll = handleScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [handleScroll]);

  // Close menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const headerHeight = 72;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={[
          "fixed top-0 left-0 right-0 z-[300] transition-shadow duration-300",
          "backdrop-blur-xl backdrop-saturate-180 bg-[#f5f1e3]/40 border border-white/30 rounded-b-[1rem]",
          scrolled ? "shadow-md" : "",
        ].join(" ")}
        style={{ borderTop: "none" }}
      >
        <div className="container flex items-center justify-between h-[72px]">
          {/* Logo */}
          <a href="/" aria-label="Ellen Pessoa Nutricionista — Página inicial">
            <Image
              src={imgSrc("/images/logo/ellenpessoa-nutri.svg")}
              alt="Ellen Pessoa Nutricionista"
              width={160}
              height={40}
              priority
              className="h-10 w-auto"
            />
          </a>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Navegação principal"
          >
            <ul className="flex items-center gap-8 list-none m-0 p-0">
              {desktopNavLinks.map((link) => {
                const id = link.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={[
                        "relative text-sm font-medium transition-colors duration-200 no-underline",
                        "after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:rounded-full",
                        "after:bg-marrom-chocolate after:transition-all after:duration-300",
                        isActive
                          ? "text-marrom-chocolate after:w-full"
                          : "text-preto-suave hover:text-marrom-chocolate after:w-0 hover:after:w-full",
                      ].join(" ")}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* WhatsApp CTA */}
            <motion.a
              href={getWhatsAppLink("Olá! Gostaria de agendar uma consulta.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-marrom-chocolate text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-300 hover:bg-marrom-chocolate-dark no-underline"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Image
                src={imgSrc("/images/icons/icon-whatsapp-white.svg")}
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
              />
              Agendar consulta
            </motion.a>
          </nav>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 bg-transparent border-none cursor-pointer z-[510] relative"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            <motion.span
              className="block h-0.5 w-6 bg-preto-suave rounded-full origin-center"
              animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
            />
            <motion.span
              className="block h-0.5 w-6 bg-preto-suave rounded-full"
              animate={
                menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }
              }
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block h-0.5 w-6 bg-preto-suave rounded-full origin-center"
              animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
            />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/30 z-[400] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            {/* Panel */}
            <motion.nav
              className="fixed top-0 right-0 bottom-0 w-[80vw] max-w-[320px] bg-bege-claro z-[500] flex flex-col pt-24 px-8 pb-8 shadow-xl md:hidden"
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              aria-label="Menu mobile"
            >
              <ul className="flex flex-col gap-2 list-none m-0 p-0 mb-8">
                {mobileNavLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    variants={mobileMenuItemVariants}
                    custom={i}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="block text-lg font-medium text-preto-suave py-3 border-b border-bege-medio no-underline hover:text-marrom-chocolate transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.a
                href={getWhatsAppLink("Olá! Gostaria de agendar uma consulta.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-marrom-chocolate text-white font-medium py-3 px-6 rounded-lg no-underline hover:bg-marrom-chocolate-dark transition-colors duration-300"
                variants={mobileMenuItemVariants}
                custom={mobileNavLinks.length}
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
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
