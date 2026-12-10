import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MINGLE 90 · 90 天生存口语",
    short_name: "MINGLE 90",
    description:
      "韩语 / 英语 90 天听说读私教。盲听、开口、认读，一次完成。",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f0e7",
    theme_color: "#f5f0e7",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
