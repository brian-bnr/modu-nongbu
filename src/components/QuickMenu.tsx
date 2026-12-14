"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpIcon, CloseIcon, EyeIcon, HeartIcon, MessageIcon } from "@/components/icons/NavIcons";
import { formatPrice } from "@/lib/format";
import { getRecentlyViewed, type RecentlyViewedItem } from "@/lib/recentlyViewed";

const ITEM_CLASS =
  "flex w-full flex-col items-center gap-1 px-1 py-3 text-xs font-medium text-black/75 hover:bg-neutral-100 hover:text-point-700";

/** 넓은 PC 화면에선 최근 본 상품·찜·채팅 메뉴를, 모든 화면에서 맨 위로 버튼을 보여준다. */
export function QuickMenu() {
  const pathname = usePathname();
  const [items, setItems] = useState<RecentlyViewedItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    setItems(getRecentlyViewed());
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 600);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    function handlePointer(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setIsOpen(false);
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function toggle() {
    setItems(getRecentlyViewed());
    setIsOpen((v) => !v);
  }

  function scrollToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <aside ref={ref} aria-label="빠른 메뉴" className="fixed bottom-36 right-3 z-30 sm:bottom-8 sm:right-4">
      <div className="relative hidden w-[76px] divide-y divide-black/10 rounded-xl border border-black/10 bg-white shadow-lg min-[1420px]:block">
        <button type="button" onClick={toggle} aria-expanded={isOpen} className={`${ITEM_CLASS} rounded-t-xl`}>
          {items[0]?.imageUrl ? (
            <img src={items[0].imageUrl} alt="" className="h-12 w-12 rounded-md object-cover" />
          ) : (
            <EyeIcon className="h-6 w-6" />
          )}
          최근 본
        </button>
        <Link href="/my/favorites" className={ITEM_CLASS}>
          <HeartIcon className="h-6 w-6" />
          찜한 글
        </Link>
        <Link href="/my/chats" className={`${ITEM_CLASS} rounded-b-xl`}>
          <MessageIcon className="h-6 w-6" />
          채팅
        </Link>

        {isOpen && (
          <div className="absolute bottom-0 right-full mr-3 w-80 rounded-2xl border border-black/10 bg-white p-4 shadow-xl">
            <div className="flex items-center justify-between">
              <p className="text-base font-bold text-black/90">최근 본 상품</p>
              <button
                type="button"
                aria-label="닫기"
                onClick={() => setIsOpen(false)}
                className="flex h-8 w-8 items-center justify-center text-black/55 hover:text-black"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            {items.length === 0 ? (
              <p className="py-8 text-center text-sm text-black/60">최근 본 상품이 없습니다.</p>
            ) : (
              <ul className="mt-2 max-h-80 space-y-1 overflow-y-auto">
                {items.map((item) => (
                  <li key={item.id}>
                    <Link href={item.href} className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-neutral-100">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt="" className="h-14 w-14 shrink-0 rounded-md object-cover" />
                      ) : (
                        <span className="h-14 w-14 shrink-0 rounded-md bg-[#f5f2ec]" />
                      )}
                      <span className="min-w-0">
                        <span className="block truncate text-sm text-black/80">{item.title}</span>
                        {item.price != null && (
                          <span className="block text-[15px] font-bold text-black/90">{formatPrice(item.price)}</span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {scrolled && (
        <button
          type="button"
          aria-label="맨 위로"
          onClick={scrollToTop}
          className="ml-auto mt-2 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-black/75 shadow-lg hover:text-point-700 min-[1420px]:w-[76px] min-[1420px]:rounded-xl"
        >
          <ArrowUpIcon className="h-5 w-5" />
        </button>
      )}
    </aside>
  );
}
