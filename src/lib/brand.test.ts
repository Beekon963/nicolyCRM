import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BRANDS, brandKey, pageTitle, logoSize } from "./brand";

/** 文字と地の色のコントラスト比（WCAG）。ブランドの色が白い地で読めることを確かめる */
function contrast(hexA: string, hexB: string): number {
  const lum = (hex: string) => {
    const [r, g, b] = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [a, b] = [lum(hexA), lum(hexB)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

describe("会社ごとの見た目（ブランド）", () => {
  it("環境変数が未設定・知らない値なら NICOLY、sunrise ならサンライズ", () => {
    expect(brandKey(undefined)).toBe("nicoly");
    expect(brandKey("")).toBe("nicoly");
    expect(brandKey("junk")).toBe("nicoly");
    expect(brandKey("sunrise")).toBe("sunrise");
  });

  it("どのブランドにも社名・画面の名前・ロゴ・アイコンがそろっている", () => {
    for (const b of Object.values(BRANDS)) {
      expect(b.name).not.toBe("");
      expect(b.appName).toContain("CRM");
      expect(b.logo.src.startsWith("/")).toBe(true);
      expect(b.logo.width).toBeGreaterThan(0);
      expect(Object.values(b.icons).every((p) => p.endsWith(".png"))).toBe(
        true,
      );
    }
  });

  it("題名は「ページ名 | 会社名 CRM」。空の部分は飛ばす", () => {
    expect(pageTitle("稼働表")).toBe("稼働表 | NICOLY CRM");
    expect(pageTitle("支払明細書", "お金")).toBe(
      "支払明細書 | お金 | NICOLY CRM",
    );
    expect(pageTitle(null, undefined, "設定")).toBe("設定 | NICOLY CRM");
  });

  it("サンライズのピンクは白い地で 4.5:1 以上読める（globals.css の値と同じ）", () => {
    expect(contrast("#be185d", "#ffffff")).toBeGreaterThanOrEqual(4.5);
    expect(contrast("#9d174d", "#ffffff")).toBeGreaterThanOrEqual(4.5);
    // NICOLY の青も同じ基準
    expect(contrast("#004aae", "#ffffff")).toBeGreaterThanOrEqual(4.5);
  });
});

describe("logoSize", () => {
  it("サンライズのロゴは正方形なので、幅 = 高さ", () => {
    expect(logoSize(62, "sunrise")).toEqual({ width: 62, height: 62 });
    expect(logoSize(28, "sunrise")).toEqual({ width: 28, height: 28 });
  });
  it("NICOLY のロゴは横長で、縦横比を保つ", () => {
    expect(logoSize(28, "nicoly")).toEqual({ width: 36, height: 28 });
    expect(logoSize(62, "nicoly").width).toBeGreaterThan(62);
  });
});

describe("ブランドの画像", () => {
  it("ロゴ・アイコン・タブのアイコンの画像が public にそろっている（両方の会社）", () => {
    for (const brand of Object.values(BRANDS)) {
      const urls = [
        brand.logo.src,
        ...Object.values(brand.icons),
        ...Object.values(brand.favicon),
      ];
      for (const url of urls)
        expect(
          existsSync(join(process.cwd(), "public", url)),
          `${brand.key}: ${url}`,
        ).toBe(true);
    }
  });
});
