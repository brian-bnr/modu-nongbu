"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDownIcon } from "@/components/icons/NavIcons";

export function HomeRegionFilter({ regions }: { regions: string[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(region: string) {
    setIsOpen(false);
    router.push(`/products?region=${encodeURIComponent(region)}`);
  }

  return (
    <div className="mt-8 flex items-center justify-between gap-3 rounded-2xl bg-[#f7f1e8] px-5 py-3.5 text-[15px] sm:mt-12 sm:justify-center sm:gap-5 sm:py-6 sm:text-lg">
      <span className="shrink-0 font-bold text-brand-900">
        우리 지역 농산물 보기
      </span>
      <div ref={containerRef} className="relative w-32 text-[15px] sm:w-52 sm:text-base">
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-2 rounded-full border border-brand-800 bg-white px-4 py-2 text-left sm:px-5 sm:py-2.5"
        >
          <span className="truncate text-black/70 dark:text-white/70">지역 선택</span>
          <ChevronDownIcon
            className={`h-3.5 w-3.5 shrink-0 text-black/40 transition dark:text-white/40 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isOpen && (
          <div className="absolute inset-x-0 top-full z-20 mt-1 max-h-56 overflow-y-auto rounded-xl border border-black/10 bg-white py-1 shadow-lg dark:border-white/10 dark:bg-neutral-900">
            {regions.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleSelect(r)}
                className="block w-full px-3 py-2 text-left hover:bg-black/5 dark:hover:bg-white/10"
              >
                {r}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
