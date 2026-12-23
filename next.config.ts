import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compiler: {
    // SWC transform: readable class names in dev, SSR-safe ids, smaller output
    styledComponents: true,
  },
};

export default nextConfig;
