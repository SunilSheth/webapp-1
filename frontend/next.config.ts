import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produces a minimal standalone server build for the Docker image.
  output: "standalone",
};

export default nextConfig;
