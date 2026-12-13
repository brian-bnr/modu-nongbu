"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MenuIcon, CloseIcon } from "@/components/icons/NavIcons";
import { CATEGORY_MENU_GROUPS } from "@/lib/categoryMenu";

const ALL = "all";

/** 스크롤해도 상단에 붙어 있는 카테고리 바. 전체 메뉴 또는 선택한 분류의 메뉴를 아래로 펼친다. */
export function CategoryMenu({ barClassName }: { barClassName: string }) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenKey(null);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenKey(null);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggle = (key: string) => setOpenKey((current) => (current === key ? null : key));
  const isAllOpen = openKey === ALL;
  const openGroup = CATEGORY_MENU_GROUPS.find((group) => group.title === openKey);

  return (
    <nav ref={containerRef} aria-label="카테고리" className={`sticky top-0 z-40 ${barClassName}`}>
      <div className="mx-auto flex h-12 max-w-7xl items-stretch text-[15px] font-bold text-white sm:h-[52px] sm:px-8 sm:text-base">
        <button
          type="button"
          onClick={() => toggle(ALL)}
          aria-expanded={isAllOpen}
          className="flex shrink-0 items-center gap-2 border-r border-white/15 px-4 hover:bg-white/10 sm:border-l sm:px-6"
        >
          {isAllOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          카테고리
        </button>
        <div className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] sm:pl-2 [&::-webkit-scrollbar]:hidden">
          {CATEGORY_MENU_GROUPS.map((group) => (
            <button
              key={group.title}
              type="button"
              onClick={() => toggle(group.title)}
              aria-expanded={openKey === group.title}
              className={`shrink-0 whitespace-nowrap px-3.5 hover:bg-white/10 lg:px-6 ${
                openKey === group.title ? "bg-white/15" : ""
              }`}
            >
              {group.title}
            </button>
          ))}
        </div>
      </div>

      {openKey && (
        <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-8rem)] overflow-y-auto border-b border-black/10 bg-white shadow-lg">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            {isAllOpen && (
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-7 sm:grid-cols-3 lg:grid-cols-6">
                {CATEGORY_MENU_GROUPS.map((group) => (
                  <div key={group.title}>
                    <h3 className="border-b-2 border-point-600 pb-2 text-base font-bold text-black/90">
                      {group.title}
                    </h3>
                    <ul className="mt-2">
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setOpenKey(null)}
                            className="block py-1.5 text-[15px] text-black/70 hover:text-point-700 hover:underline"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {openGroup && (
              <ul className="flex flex-wrap gap-x-8 gap-y-1 py-4">
                {openGroup.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpenKey(null)}
                      className="block py-2 text-base font-medium text-black/75 hover:text-point-700 hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
