import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['mui-tel-input'],
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },

  env: {
    BACKEND_URL: process.env.BACKEND_URL,
  },
  reactStrictMode: true,
  compiler: {
    reactRemoveProperties: true,
  },
};

export default nextConfig;
