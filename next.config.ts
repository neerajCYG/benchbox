import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/benchbox",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;