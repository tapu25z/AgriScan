import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['@agri-scan/shared'],
  reactCompiler: true,
  output: "standalone",

  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
