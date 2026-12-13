import { BRAND } from "@/lib/brand";
import type { Metadata, Viewport } from "next";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

export const metadata: Metadata = {
  title: BRAND.appName,
  appleWebApp: { capable: true, title: BRAND.name, statusBarStyle: "default" },
  // ブラウザのタブ・iPhone のホーム画面のアイコンも会社ごと（src/app/icon.png などの固定ファイルは使わない）
  icons: {
    icon: [
      { url: BRAND.favicon.ico, sizes: "any" },
      { url: BRAND.favicon.png, sizes: "64x64", type: "image/png" },
    ],
    apple: [{ url: BRAND.favicon.apple, sizes: "180x180", type: "image/png" }],
  },
  description: BRAND.description,
  // 社内ツールのため検索エンジンに載せない（robots.txt と併用）
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" data-brand={BRAND.key} className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
