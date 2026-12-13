import type { NextConfig } from "next";

const legacy: Record<string, string> = {
  "/index.html": "/",
  "/about.html": "/about",
  "/services.html": "/services",
  "/work.html": "/work",
  "/contact.html": "/contact",
  "/manifesto.html": "/manifesto",
  "/2022/06/18/taras-story.html": "/work/taras-story",
  "/2022/06/18/arc-conference.html": "/work/arc-conferences",
  "/2022/06/18/adeption.html": "/work/medtronic-walmart",
};

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["*.prt.dev", "*.gtltunnel.dev"],
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return Object.entries(legacy).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
