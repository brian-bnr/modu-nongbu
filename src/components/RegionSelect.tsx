"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { ChevronDownIcon, MapPinIcon } from "@/components/icons/NavIcons";
import { REGIONS } from "@/lib/regions";
import { getMyRegion, setMyRegion, subscribeMyRegion } from "@/lib/myRegion";

/** 우리 지역을 골라 그 지역 농산물로 이동한다. 고른 지역은 이 기기에 기억된다. */
export function RegionSelect({ className = "" }: { className?: string }) {
  const router = useRouter();
  const region = useSyncExternalStore(subscribeMyRegion, getMyRegion, () => null);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handlePointer(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setIsOpen(false);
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

  function select(next: string | null) {
    setIsOpen(false);
    setMyRegion(next);
    router.push(next ? `/products?region=${encodeURIComponent(next)}` : "/products");
  }

  const itemClass = (active: boolean) =>
    `rounded-md py-2 text-[15px] hover:bg-neutral-100 ${active ? "bg-point-50 font-bold text-point-700" : "text-black/80"}`;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        className="flex h-12 w-full items-center gap-2 rounded-full bg-white/15 pl-4 pr-4 text-[15px] text-white hover:bg-white/20"
      >
        <MapPinIcon className="h-5 w-5 shrink-0" />
        <span className="shrink-0 font-bold">우리 지역 농산물 보기</span>
        <span className="ml-auto truncate pl-2">{region ?? "지역 선택"}</span>
        <ChevronDownIcon className={`h-4 w-4 shrink-0 transition ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 grid grid-cols-4 gap-1 rounded-2xl border border-black/10 bg-white p-3 shadow-xl">
          <button type="button" onClick={() => select(null)} className={`col-span-4 ${itemClass(!region)}`}>
            전체 지역
          </button>
          {REGIONS.map((r) => (
            <button key={r} type="button" onClick={() => select(r)} className={itemClass(region === r)}>
              {r}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
