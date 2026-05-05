// Custom image loader para Next.js static export no GitHub Pages.
// Prefixa automaticamente o basePath (ex: /ellem-nutri-temp-2026) em todas
// as imagens do <Image>, sem precisar alterar nenhum componente.
export default function imageLoader({
  src,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${basePath}${src}`;
}
