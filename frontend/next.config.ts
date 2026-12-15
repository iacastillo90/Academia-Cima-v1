import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Las reglas de agentes viven en el AGENTS.md de la raíz; Next no genera uno propio.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
