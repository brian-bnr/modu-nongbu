import { Suspense } from "react";
import { Noto_Sans_KR } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileTabBar } from "@/components/MobileTabBar";
import { MobileTabBarSlot } from "@/components/MobileTabBarSlot";
import { QuickMenu } from "@/components/QuickMenu";

// 한글 글리프는 unicode-range로 쪼개져 있어 필요한 조각만 내려받는다 (preload하면 전부 받게 됨).
const notoSansKr = Noto_Sans_KR({ preload: false, display: "swap" });

export default function ConsumerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${notoSansKr.className} flex min-h-full flex-1 flex-col bg-white`}>
      <Header />
      <main className="flex-1">{children}</main>
      <div className="mt-10 bg-neutral-100 pb-16 sm:mt-16 sm:pb-0">
        <Footer />
      </div>
      <QuickMenu />
      <Suspense fallback={<MobileTabBar loggedIn={false} />}>
        <MobileTabBarSlot />
      </Suspense>
    </div>
  );
}
