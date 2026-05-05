import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // gera pasta /out com HTML estático
  images: { unoptimized: true }, // Next Image não roda em CDN estático
};

export default nextConfig;
