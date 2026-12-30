import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  turbopack: { root: import.meta.dirname },
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
  // Production is a static export, where functions/index.ts handles "/".
  // The dev server has no Pages Functions, so it needs its own redirect.
  ...(isDev
    ? {
        redirects: async () => [
          { source: "/", destination: "/en", permanent: false },
        ],
      }
    : { output: "export" }),
};

export default nextConfig;
