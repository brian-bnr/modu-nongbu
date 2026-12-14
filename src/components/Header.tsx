import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CategoryMenu } from "@/components/CategoryMenu";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { HeaderAuthSlot } from "@/components/HeaderAuthSlot";
import { RegionSelect } from "@/components/RegionSelect";
import { SearchBox } from "@/components/SearchBox";
import { UserIcon } from "@/components/icons/NavIcons";
import { getHeaderBarClass } from "@/lib/seasonalTheme";

const NAV_LINKS = [
  { href: "/products", label: "농산물" },
  { href: "/jobs", label: "일자리" },
];

function HeaderAuthFallback() {
  return (
    <Link href="/login" className="flex shrink-0 items-center gap-1 hover:underline">
      <UserIcon className="h-4 w-4" />
      로그인
    </Link>
  );
}

export function Header() {
  const barClass = getHeaderBarClass();

  return (
    <>
      <header className={`relative text-white sm:pt-10 ${barClass}`}>
        {/* PC에서만 보이는 맨 위 흰 줄. 내용은 아래 컨테이너에서 이 줄 위로 올려 놓는다. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-10 bg-white sm:block" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 px-4 pb-1 pt-3 sm:grid-cols-[auto_minmax(0,26rem)_minmax(0,1fr)] sm:gap-x-5 sm:px-8 sm:pb-2 sm:pt-5">
          <nav
            aria-label="바로가기"
            className="absolute -top-10 left-8 hidden h-10 items-center gap-5 text-sm font-bold text-black/80 sm:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-point-700 hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xl font-extrabold tracking-tight sm:gap-2.5 sm:text-[28px]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white sm:h-12 sm:w-12">
              <Image
                src="/logo-icon.png"
                alt=""
                width={40}
                height={40}
                quality={100}
                loading="eager"
                className="h-7 w-7 object-contain sm:h-9 sm:w-9"
              />
            </span>
            모두의농부
          </Link>

          {/* 모바일에선 로고 옆, PC에선 맨 위 흰 줄 오른쪽에 놓인다. */}
          <div className="flex min-w-0 items-center justify-end gap-3 text-xs sm:absolute sm:-top-10 sm:right-8 sm:h-10 sm:gap-5 sm:text-[13px] sm:text-black/75">
            <Link href="/my/favorites" className="hidden hover:text-point-700 hover:underline sm:block">
              찜한 글
            </Link>
            <Link href="/my/chats" className="hidden hover:text-point-700 hover:underline sm:block">
              채팅
            </Link>
            <Suspense fallback={<HeaderAuthFallback />}>
              <HeaderAuthSlot />
            </Suspense>
            <LanguageSwitcher />
          </div>

          <SearchBox className="col-span-2 sm:col-span-1" />

          <RegionSelect className="hidden w-full max-w-[22rem] justify-self-end lg:block" />
        </div>
      </header>

      <CategoryMenu barClassName={barClass} />
    </>
  );
}
