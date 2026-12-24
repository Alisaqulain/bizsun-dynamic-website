import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve next/image as AVIF/WebP (much smaller than PNG) for faster, smoother loading.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  experimental: {
    // Tree-shake heavy animation/3D libraries so less JS is shipped.
    optimizePackageImports: ["framer-motion", "@react-three/drei", "three"],
  },
  async headers() {
    return [
      {
        source: "/robots.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400, immutable" },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [
          { key: "Content-Type", value: "application/xml; charset=utf-8" },
        ],
      },
      {
        // Static images in /public: cache in the browser for 7 days.
        source: "/:path*.(png|jpg|jpeg|webp|avif|svg|gif|ico)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
