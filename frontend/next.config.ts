import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // D-022: la demo no tiene backend; `next build` deja un sitio estático en out/.
  output: 'export',
};

export default nextConfig;
