import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@portfolio/content"],
  experimental: {
    optimizePackageImports: ["lucide-react"]
  }
};

export default nextConfig;
