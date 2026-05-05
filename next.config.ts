import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export", // gera pasta /out com HTML estático
  images: { unoptimized: true }, // Next Image não roda em CDN estático
  basePath,
  assetPrefix: basePath,
};

export default nextConfig;
