import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes a plain HTML/CSS/JS site into `out/`.
  output: "export",
  images: { unoptimized: true },
  // Hide the dev-only "N" badge so local review matches the real site.
  devIndicators: false,
  // Do not write tool-specific instruction files (AGENTS.md etc.) into the project.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Lets the dev server work when opened from this machine's network address, not just localhost.
  allowedDevOrigins: ["192.168.29.123", "*.local"],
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
