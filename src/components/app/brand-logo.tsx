import Image from "next/image";
import { BRAND, logoSize } from "@/lib/brand";

/**
 * 会社のロゴ（NEXT_PUBLIC_BRAND で切り替わる）。高さを決めると、ロゴの縦横比に合わせて幅が決まる。
 * ログイン・マイページ・見るだけリンク・研修の予約など、ログイン前の画面でも同じものを使う。
 */
export function BrandLogo({
  height,
  priority = false,
  className,
}: {
  height: number;
  priority?: boolean;
  className?: string;
}) {
  const size = logoSize(height);
  return (
    <Image
      src={BRAND.logo.src}
      alt=""
      width={size.width}
      height={size.height}
      priority={priority}
      className={className}
    />
  );
}
