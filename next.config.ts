import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/hr-quiz',
  images: { unoptimized: true },
};

export default nextConfig;
