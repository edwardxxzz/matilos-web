import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Atenção: Isso permite que o build passe mesmo com erros no ESLint.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;