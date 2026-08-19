import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "ireland.apollo.olxcdn.com" },
      { protocol: "https", hostname: "**.vinted.net" },
      { protocol: "https", hostname: "images1.vinted.net" },
    ],
  },
};

export default nextConfig;
