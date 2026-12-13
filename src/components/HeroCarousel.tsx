"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons/NavIcons";

type Slide = {
  image: string;
  tag: string;
  title: React.ReactNode;
  subtitle: React.ReactNode;
  href: string;
  /** 배너 바탕색. 사진의 왼쪽 가장자리가 이 색으로 자연스럽게 이어진다. */
  background: string;
};

const AUTOPLAY_MS = 6000;

export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);

  function goTo(index: number) {
    const el = trackRef.current;
    if (!el) return;
    const next = (index + slides.length) % slides.length;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: next * el.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
  }

  function handleScroll() {
    const el = trackRef.current;
    if (el) setActive(Math.round(el.scrollLeft / el.clientWidth));
  }

  // 방문자가 직접 넘기기 시작하면 자동 넘김을 멈춘다.
  function selectSlide(index: number) {
    setAutoplay(false);
    goTo(index);
  }

  useEffect(() => {
    if (!autoplay || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      const el = trackRef.current;
      if (!el) return;
      const next = (active + 1) % slides.length;
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    }, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [active, autoplay, paused, slides.length]);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onTouchStart={() => setAutoplay(false)}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => {
          const Title = i === 0 ? "h1" : "h2";
          return (
            <Link
              key={slide.href}
              href={slide.href}
              style={{ backgroundColor: slide.background }}
              className="relative block w-full shrink-0 snap-start overflow-hidden focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-point-600"
            >
              <div className="relative h-56 sm:absolute sm:inset-y-0 sm:right-0 sm:h-auto sm:w-[58%]">
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 58vw, 100vw"
                  priority={i === 0}
                  className="object-cover object-[center_22%]"
                />
                <div
                  aria-hidden="true"
                  style={{ backgroundImage: `linear-gradient(to right, ${slide.background} 4%, transparent)` }}
                  className="absolute inset-y-0 -left-px hidden w-2/5 sm:block"
                />
              </div>
              <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-4 py-6 sm:h-[420px] sm:px-8 sm:py-0 lg:h-[480px]">
                <div className="sm:w-[46%]">
                  <span className="inline-block bg-point-600 px-3 py-1 text-sm font-bold text-white sm:text-base">
                    {slide.tag}
                  </span>
                  <Title className="mt-3 break-keep text-[28px] font-extrabold leading-tight tracking-tight text-brand-900 sm:mt-5 sm:text-4xl lg:text-[52px]">
                    {slide.title}
                  </Title>
                  <p className="mt-3 break-keep text-base font-medium leading-relaxed text-black/70 sm:mt-5 sm:text-lg lg:text-xl">
                    {slide.subtitle}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="border-b border-black/10">
        <div className="mx-auto flex h-12 max-w-7xl sm:h-14 sm:px-8">
          {slides.map((slide, i) => (
            <button
              key={slide.href}
              type="button"
              onClick={() => selectSlide(i)}
              aria-current={active === i}
              className={`min-w-0 flex-1 break-keep border-r border-black/10 px-3 text-[13px] font-bold leading-tight transition-colors sm:text-base ${
                active === i ? "bg-point-600 text-white" : "bg-white text-black/70 hover:bg-point-50"
              }`}
            >
              {slide.tag}
            </button>
          ))}
          <button
            type="button"
            aria-label="이전"
            onClick={() => selectSlide(active - 1)}
            className="hidden w-14 shrink-0 items-center justify-center border-r border-black/10 text-black/60 hover:bg-black/5 sm:flex"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="다음"
            onClick={() => selectSlide(active + 1)}
            className="hidden w-14 shrink-0 items-center justify-center border-r border-black/10 text-black/60 hover:bg-black/5 sm:flex"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
