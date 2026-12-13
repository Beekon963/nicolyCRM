import { BRAND } from "@/lib/brand";
import type { MetadataRoute } from "next";

/** 管理画面の PWA 設定（ホーム画面に追加できる）。マイページは /m/[鍵]/manifest.webmanifest */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BRAND.appName,
    short_name: BRAND.name,
    description: BRAND.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    lang: "ja",
    icons: [
      { src: BRAND.icons.icon192, sizes: "192x192", type: "image/png" },
      { src: BRAND.icons.icon512, sizes: "512x512", type: "image/png" },
      { src: BRAND.icons.maskable512, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
