/**
 * 会社ごとの見た目（Phase 23）: 社名・ロゴ・色・ホーム画面に追加したときの名前。
 * `NEXT_PUBLIC_BRAND`（nicoly / sunrise）で切り替える。未設定は NICOLY（今までどおり）。
 * 同じコードを会社ごとに別の環境（別の Supabase・別の URL）で動かし、データは完全に分ける。
 * 書類（支払明細書など）に出る正式な会社名は「設定 → 締切・会社情報」の会社名（DB）を使う。ここは画面の見た目だけ。
 * 色は src/app/globals.css の `[data-brand="..."]` で切り替える（<html data-brand>）。
 */
export type BrandKey = "nicoly" | "sunrise";

export type Brand = {
  key: BrandKey;
  /** 短い社名（「NICOLY マイページ」「NICOLY の稼働表です」などの文に使う） */
  name: string;
  /** 管理画面の名前（見出し・ブラウザのタブ・ホーム画面） */
  appName: string;
  /** 会社の短い説明（ホーム画面に追加したときの説明・AI への説明） */
  description: string;
  /** 見出しのロゴ（public の下） */
  logo: { src: string; width: number; height: number };
  /** ホーム画面に追加したときのアイコン（public の下） */
  icons: { icon192: string; icon512: string; maskable512: string };
  /** ブラウザのタブのアイコン（PNG 64px と ico）と iPhone のホーム画面のアイコン（180px。透明なし） */
  favicon: { png: string; ico: string; apple: string };
};

export const BRANDS: Record<BrandKey, Brand> = {
  nicoly: {
    key: "nicoly",
    name: "NICOLY",
    appName: "NICOLY CRM",
    description: "NICOLY 社内CRM",
    logo: { src: "/logo.png", width: 36, height: 28 },
    icons: {
      icon192: "/icons/icon-192.png",
      icon512: "/icons/icon-512.png",
      maskable512: "/icons/maskable-512.png",
    },
    favicon: {
      png: "/icons/favicon-64.png",
      ico: "/icons/favicon.ico",
      apple: "/icons/apple-icon-180.png",
    },
  },
  sunrise: {
    key: "sunrise",
    name: "サンライズ",
    appName: "サンライズ CRM",
    description: "サンライズ 社内CRM",
    logo: { src: "/brands/sunrise/logo.png", width: 36, height: 36 },
    icons: {
      icon192: "/brands/sunrise/icons/icon-192.png",
      icon512: "/brands/sunrise/icons/icon-512.png",
      maskable512: "/brands/sunrise/icons/maskable-512.png",
    },
    favicon: {
      png: "/brands/sunrise/icons/favicon-64.png",
      ico: "/brands/sunrise/icons/favicon.ico",
      apple: "/brands/sunrise/icons/apple-icon-180.png",
    },
  },
};

/** 環境変数の値をブランドの名前にする（知らない値・未設定は NICOLY） */
export function brandKey(
  raw: string | undefined = process.env.NEXT_PUBLIC_BRAND,
): BrandKey {
  return raw === "sunrise" ? "sunrise" : "nicoly";
}

/** この環境のブランド（ビルド時に決まる） */
export const BRAND: Brand = BRANDS[brandKey()];

/** ロゴを高さ height（px）で出すときの幅と高さ。ロゴの縦横比を保つ（NICOLY は横長、サンライズは正方形） */
export function logoSize(
  height: number,
  key: BrandKey = BRAND.key,
): { width: number; height: number } {
  const { logo } = BRANDS[key];
  return { width: Math.round((height * logo.width) / logo.height), height };
}

/** ブラウザのタブに出す題名（「稼働表 | NICOLY CRM」の形。空の部分は飛ばす） */
export function pageTitle(...parts: (string | null | undefined)[]): string {
  return [...parts.filter((p): p is string => !!p), BRAND.appName].join(" | ");
}
