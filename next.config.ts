import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { qualities: [75, 90] },
  async headers() {
    // Public artwork has stable names, so keep the browser cache short-lived.
    return ["/projects/:path*", "/case-studies/:path*"].map(source => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=3600" }],
    }));
  },
};

export default nextConfig;
