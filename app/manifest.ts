import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fourfront",
    short_name: "Fourfront",
    description: "Creative studio for film, motion, and experiential design.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0f3a",
    theme_color: "#0b0f3a",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/media/brand/logo-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
