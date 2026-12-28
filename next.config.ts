import type { NextConfig } from "next";

/**
 * SkillSwap is exported as a fully static site so it can run on HostPeppy's
 * cPanel shared hosting. HostPeppy's public Node.js plans list Node 6–12,
 * which is below Next.js 16's minimum of Node 20.9.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
