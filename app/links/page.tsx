import type { Metadata } from "next";
import LinksClient from "./LinksClient";

export const metadata: Metadata = {
  title: "Ellen Pessoa | Links",
  description:
    "Links importantes da nutricionista Ellen Pessoa. Agende sua consulta, acesse conteúdos e redes sociais.",
  robots: { index: false, follow: true },
};

export default function LinksPage() {
  return <LinksClient />;
}
