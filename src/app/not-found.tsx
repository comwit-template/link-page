import Link from "next/link";

import { Button } from "@/lib/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-desk px-8 text-center text-card-ink">
      <h1 className="text-[24px] font-semibold">없는 페이지예요</h1>
      <p className="text-[16px] text-card-quiet">주소를 다시 확인해 주세요.</p>
      <Button asChild size="lg">
        <Link href="/">명함 보기</Link>
      </Button>
    </main>
  );
}
