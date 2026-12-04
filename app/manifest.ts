import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "./lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "WEE Dashboard",
    description: SITE_DESCRIPTION,
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#eef7f1",
    theme_color: "#06923E",
    icons: [{ src: "/logo.png", sizes: "any", type: "image/png" }],
  };
}
