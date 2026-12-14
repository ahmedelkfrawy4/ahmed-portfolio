import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ahmed Elkfrawy — Product Designer (UI/UX)",
    short_name: "Ahmed Elkfrawy",
    description:
      "Portfolio of Ahmed Elkfrawy, a Product Designer (UI/UX) in Cairo shipping Arabic-first products across e-commerce, fintech, healthcare and education.",
    start_url: "/",
    display: "standalone",
    background_color: "#FBF7F0",
    theme_color: "#FBF7F0",
    icons: [
      {
        src: "/icon.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
      {
        src: "/apple-icon.jpg",
        sizes: "180x180",
        type: "image/jpeg",
      },
    ],
  };
}
