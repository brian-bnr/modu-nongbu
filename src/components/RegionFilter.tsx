"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CheckIcon, ChevronDownIcon } from "@/components/icons/NavIcons";
import { REGIONS } from "@/lib/regions";

const PANEL_HEIGHT = 244;
/** 휴대폰 화면 아래에 고정된 메뉴줄 높이. */
const BOTTOM_NAV_HEIGHT = 72;

const OPTIONS = [{ value: "", label: "전체 지역" }, ...REGIONS.map((r) => ({ value: r, label: r }))];

/**
 * 목록 검색 폼의 지역 선택. 휴대폰 기본 선택창은 화면 전체를 덮어서,
 * 버튼 옆에 작게 열리고 안에서 스크롤하는 목록으로 직접 그린다.
 */
export function RegionFilter({ defaultValue = "" }: { defaultValue?: string }) {
  const [value, setValue] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handlePointer(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setIsOpen(false);
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // 고른 지역이 목록 아래쪽에 있어도 열자마자 보이게 한다.
  useLayoutEffect(() => {
    const list = listRef.current;
    const selected = list?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (isOpen && list && selected) {
      list.scrollTop = selected.offsetTop - (list.clientHeight - selected.offsetHeight) / 2;
    }
  }, [isOpen]);

  function toggle() {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      const below = window.innerHeight - rect.bottom - (window.innerWidth < 640 ? BOTTOM_NAV_HEIGHT : 0);
      setOpenUp(below < PANEL_HEIGHT + 8 && rect.top > below);
    }
    setIsOpen((v) => !v);
  }

  function select(next: string) {
    setValue(next);
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setIsOpen(false);
      }}
    >
      <input type="hidden" name="region" value={value} />
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        className="flex h-11 w-[116px] items-center justify-between rounded-md border border-black/20 bg-white px-3 text-[15px]"
      >
        {value || "전체 지역"}
        <ChevronDownIcon className={`h-4 w-4 shrink-0 transition ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          aria-label="지역"
          style={{ maxHeight: PANEL_HEIGHT }}
          className={`absolute left-0 z-30 w-40 overflow-y-auto overscroll-contain rounded-xl border border-black/10 bg-white py-1 shadow-xl ${
            openUp ? "bottom-full mb-1.5" : "top-full mt-1.5"
          }`}
        >
          {OPTIONS.map(({ value: v, label }) => (
            <li key={label}>
              <button
                type="button"
                aria-pressed={v === value}
                onClick={() => select(v)}
                className={`flex h-11 w-full items-center justify-between px-4 text-left text-[15px] hover:bg-neutral-100 ${
                  v === value ? "bg-point-50 font-bold text-point-700" : "text-black/80"
                }`}
              >
                {label}
                {v === value && <CheckIcon className="h-4 w-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
