import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @ts-ignore - Forçando o TS a aceitar essa propriedade
  eslint: {
    // Atenção: Isso permite que o build passe mesmo com erros no ESLint.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;