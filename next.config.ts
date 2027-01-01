import type { NextConfig } from "next";

const cloudflareStatic = process.env.CLOUDFLARE_STATIC_EXPORT === "1";

const nextConfig: NextConfig = cloudflareStatic ? {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
} : {
  devIndicators: false,
  images: { minimumCacheTTL: 60 * 60 * 24 * 30 },
  // Returning visitors reuse the pictures they already have.
  headers: async () => [
    {
      source: "/:folder(icons|screens|sites|edits)/:file*",
      headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }],
    },
  ],
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
