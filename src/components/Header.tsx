import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CategoryMenu } from "@/components/CategoryMenu";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { HeaderAuthSlot } from "@/components/HeaderAuthSlot";
import { SearchIcon, UserIcon } from "@/components/icons/NavIcons";
import { getHeaderBarClass } from "@/lib/seasonalTheme";

const NAV_LINKS = [
  { href: "/products", label: "농산물", iconSrc: "/icons/category/basket.png" },
  { href: "/jobs", label: "일자리", iconSrc: "/icons/category/farmer.png" },
];

function HeaderAuthFallback() {
  return (
    <Link href="/login" className="flex shrink-0 items-center gap-1 hover:text-point-700">
      <UserIcon className="h-4 w-4" />
      로그인
    </Link>
  );
}

export function Header() {
  return (
    <>
      <header className="bg-white">
        <div aria-hidden="true" className="hidden h-10 border-b border-black/5 bg-neutral-100 sm:block" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 px-4 py-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-x-8 sm:px-8 sm:py-6 lg:gap-x-16">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xl font-extrabold tracking-tight text-brand-800 sm:gap-2.5 sm:text-3xl"
          >
            <Image
              src="/logo-icon.png"
              alt=""
              width={48}
              height={48}
              quality={100}
              className="h-8 w-8 object-contain sm:h-12 sm:w-12"
            />
            모두의농부
          </Link>

          {/* 모바일에선 로고 옆, PC에선 맨 위 회색 띠 오른쪽에 놓인다. */}
          <div className="flex min-w-0 items-center justify-end gap-3 text-xs text-black/70 sm:absolute sm:-top-10 sm:right-8 sm:h-10 sm:gap-4 sm:text-[13px]">
            <Suspense fallback={<HeaderAuthFallback />}>
              <HeaderAuthSlot />
            </Suspense>
            <LanguageSwitcher />
          </div>

          <form
            action="/search"
            className="col-span-2 flex h-11 min-w-0 items-center border-2 border-brand-800 bg-white pl-4 focus-within:ring-4 focus-within:ring-brand-800/15 sm:col-span-1 sm:h-[52px] sm:w-full sm:max-w-xl sm:justify-self-center"
          >
            <input
              type="text"
              name="q"
              aria-label="농산물, 일자리 검색"
              placeholder="농산물, 일자리 검색"
              className="h-full w-full min-w-0 bg-transparent text-base text-black/85 placeholder:text-black/55 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="검색"
              className="flex h-full w-12 shrink-0 items-center justify-center text-brand-800 hover:text-point-700"
            >
              <SearchIcon className="h-6 w-6" />
            </button>
          </form>

          <nav className="hidden items-center gap-6 sm:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex shrink-0 flex-col items-center gap-1 text-[15px] font-bold text-black/85 hover:text-point-700"
              >
                <Image src={link.iconSrc} alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <CategoryMenu barClassName={getHeaderBarClass()} />
    </>
  );
}
