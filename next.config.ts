import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/propertymanagementgrowth360",
  assetPrefix: "/propertymanagementgrowth360",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
