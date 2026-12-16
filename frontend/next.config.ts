import { networkInterfaces } from "node:os";

import type { NextConfig } from "next";

const backendUrl = (process.env.BACKEND_API_URL || "http://127.0.0.1:8000").replace(
  /\/+$/,
  "",
);

function localDevOrigins(): string[] {
  const origins = new Set(["localhost", "127.0.0.1"]);
  for (const addresses of Object.values(networkInterfaces())) {
    for (const address of addresses ?? []) {
      if (address.family === "IPv4" && !address.internal) {
        origins.add(address.address);
      }
    }
  }
  for (const origin of (process.env.ALLOWED_DEV_ORIGINS || "").split(",")) {
    const trimmed = origin.trim();
    if (trimmed) {
      origins.add(trimmed);
    }
  }
  return [...origins];
}

const isCapacitorBuild = process.env.BUILD_TARGET === "capacitor";

const nextConfig: NextConfig = {
  allowedDevOrigins: localDevOrigins(),
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isCapacitorBuild
    ? {
        output: "export" as const,
        images: { unoptimized: true },
        assetPrefix: "./",
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
        async rewrites() {
          return [
            {
              source: "/api/:path*",
              destination: `${backendUrl}/api/:path*`,
            },
            {
              source: "/backend-api/:path*",
              destination: `${backendUrl}/api/:path*`,
            },
          ];
        },
      }),
};

export default nextConfig;
