import type { NextConfig } from "next";

const basePath = "/benchbox";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: {
    // Exposed to the client so raw <img> / CSS asset URLs can be prefixed.
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
