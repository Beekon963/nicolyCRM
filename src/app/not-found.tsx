import { BRAND } from "@/lib/brand";
import Image from "next/image";
import Link from "next/link";
import { StatusScreen } from "@/components/app/status-screen";
import { Button } from "@/components/ui/button";

export const metadata = { title: `ページが見つかりません | ${BRAND.name}` };

/** URL がどの画面にも当たらないとき（ログインしていない人にも出る） */
export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center">
      <Image src={BRAND.logo.src} alt={BRAND.name} width={BRAND.logo.width * 2} height={BRAND.logo.height * 2} className="mb-2" />
      <StatusScreen
        title="ページが見つかりません"
        className="pt-4"
        actions={
          <Button asChild>
            <Link href="/">トップへ</Link>
          </Button>
        }
      >
        リンクがまちがっているか、ページがなくなっています。スタッフの方は、LINE で届いたマイページのリンクを開き直してください。
      </StatusScreen>
    </main>
  );
}
