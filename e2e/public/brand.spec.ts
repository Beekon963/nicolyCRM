import { expect, test } from "@playwright/test";

// 会社ごとの見た目（Phase 23）。NEXT_PUBLIC_BRAND を付けずにビルドしたときは NICOLY のまま
test("ログイン画面は NICOLY の名前とロゴ（ブランドの初期値）", async ({
  page,
}) => {
  await page.goto("/login");
  await expect(page.locator("html")).toHaveAttribute("data-brand", "nicoly");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "NICOLY CRM",
  );
  await expect(page).toHaveTitle(/NICOLY CRM/);
  await expect(page.locator("main img").first()).toHaveAttribute(
    "src",
    /logo\.png/,
  );
});

test("アプリのマニフェストも NICOLY の名前とアイコン", async ({ request }) => {
  const res = await request.get("/manifest.webmanifest");
  expect(res.ok()).toBeTruthy();
  const manifest = (await res.json()) as {
    name: string;
    icons: { src: string }[];
  };
  expect(manifest.name).toBe("NICOLY CRM");
  expect(manifest.icons.map((i) => i.src)).toContain("/icons/icon-192.png");
});
