"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, SearchIcon } from "@/components/icons/NavIcons";
import { clearRecentSearches, getRecentSearches, removeRecentSearch } from "@/lib/recentSearches";

/** 헤더 검색창. 누르면 이 기기에서 최근에 검색한 말을 아래에 펼쳐 보여준다. */
export function SearchBox({ className = "" }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const formRef = useRef<HTMLFormElement>(null);

  function open() {
    setRecent(getRecentSearches());
    setIsOpen(true);
  }

  useEffect(() => {
    if (!isOpen) return;
    function handlePointer(e: MouseEvent) {
      if (!formRef.current?.contains(e.target as Node)) setIsOpen(false);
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

  return (
    <form
      ref={formRef}
      action="/search"
      onBlur={(e) => {
        // 키보드(Tab)로 검색창 밖으로 나가면 닫는다.
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setIsOpen(false);
      }}
      className={`relative ${className}`}
    >
      <div className="flex h-11 items-center rounded-full bg-white pl-5 pr-1 focus-within:ring-4 focus-within:ring-white/35 sm:h-12">
        <input
          type="text"
          name="q"
          autoComplete="off"
          aria-label="농산물, 일자리 검색"
          placeholder="농산물, 일자리 검색"
          onFocus={open}
          onClick={open}
          className="h-full w-full min-w-0 bg-transparent text-base text-black/85 placeholder:text-black/55 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="검색"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white hover:bg-black sm:h-10 sm:w-10"
        >
          <SearchIcon className="h-5 w-5" />
        </button>
      </div>

      {isOpen && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 rounded-2xl border border-black/10 bg-white p-4 text-black/85 shadow-xl">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold">최근 검색어</p>
            {recent.length > 0 && (
              <button
                type="button"
                onClick={() => setRecent(clearRecentSearches())}
                className="text-[13px] text-black/60 hover:text-black hover:underline"
              >
                전체 삭제
              </button>
            )}
          </div>
          {recent.length === 0 ? (
            <p className="py-6 text-center text-sm text-black/60">최근 검색어가 없습니다.</p>
          ) : (
            <ul className="mt-2">
              {recent.map((query) => (
                <li key={query} className="flex items-center">
                  <Link
                    href={`/search?q=${encodeURIComponent(query)}`}
                    onClick={() => setIsOpen(false)}
                    className="min-w-0 flex-1 truncate py-2 text-[15px] hover:underline"
                  >
                    {query}
                  </Link>
                  <button
                    type="button"
                    aria-label={`${query} 삭제`}
                    onClick={() => setRecent(removeRecentSearch(query))}
                    className="flex h-9 w-9 shrink-0 items-center justify-center text-black/45 hover:text-black"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </form>
  );
}
