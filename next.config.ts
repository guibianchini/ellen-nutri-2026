import type { NextConfig } from "next";

// Injetado pelo passo "Setup Pages" no workflow do GitHub Actions.
// Vazio em desenvolvimento local e quando há domínio customizado (CNAME).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
  ...(basePath && { basePath, assetPrefix: basePath }),
};

export default nextConfig;
