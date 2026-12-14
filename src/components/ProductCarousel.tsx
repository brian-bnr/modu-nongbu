"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons/NavIcons";

const ARROW_CLASS =
  "absolute top-[calc((100%-9rem)/2)] z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-black/5 bg-white text-black/75 shadow-[0_2px_12px_rgba(0,0,0,0.16)] transition-colors hover:text-point-700 sm:flex";

/** 옆으로 넘겨 보는 상품 줄. 아래 막대가 전체 중 지금 보이는 위치를 나타낸다. */
export function ProductCarousel({ children }: { children: React.ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  // 전체 너비 대비 시작 위치(start)와 보이는 폭(size). 0~1 비율.
  const [view, setView] = useState({ start: 0, size: 1 });

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setView({ start: el.scrollLeft / el.scrollWidth, size: el.clientWidth / el.scrollWidth });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  function move(direction: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
  }

  const scrollable = view.size < 0.99;
  const canGoBack = scrollable && view.start > 0.01;
  const canGoForward = scrollable && view.start + view.size < 0.99;

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onScroll={measure}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:gap-6 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <div className="w-[44%] shrink-0 snap-start sm:w-[calc((100%-48px)/3)] lg:w-[calc((100%-72px)/4)]">
            {child}
          </div>
        ))}
      </div>

      {canGoBack && (
        <button type="button" aria-label="이전" onClick={() => move(-1)} className={`${ARROW_CLASS} -left-6`}>
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
      )}
      {canGoForward && (
        <button type="button" aria-label="다음" onClick={() => move(1)} className={`${ARROW_CLASS} -right-6`}>
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      )}

      {scrollable && (
        <div aria-hidden="true" className="mt-6 h-1 overflow-hidden rounded-full bg-black/10 sm:mt-8">
          <div
            className="h-full rounded-full bg-brand-800"
            style={{ width: `${view.size * 100}%`, marginLeft: `${view.start * 100}%` }}
          />
        </div>
      )}
    </div>
  );
}
