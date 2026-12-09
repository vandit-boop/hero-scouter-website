import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hero Scouter",
    short_name: "Hero Scouter",
    description: "The AI-native recruiting firm for funded startups.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#131313",
    icons: [
      { src: "/brand/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
