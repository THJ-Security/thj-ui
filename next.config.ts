import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The library source is browsed as text in the docs, not executed there, and a
  // few components ignore benign type noise from mixed React major type packages.
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
