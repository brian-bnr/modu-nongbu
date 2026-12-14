"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from "@/components/icons/NavIcons";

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

const ARROW_CLASS =
  "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-black/5 bg-white text-black/75 shadow-[0_2px_12px_rgba(0,0,0,0.16)] transition-colors hover:text-point-700 sm:flex";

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
      className="mx-auto max-w-7xl px-4 pt-3 sm:px-8 sm:pt-1"
    >
      <div className="relative">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onTouchStart={() => setAutoplay(false)}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-t-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, i) => {
            const Title = i === 0 ? "h1" : "h2";
            return (
              <Link
                key={slide.href}
                href={slide.href}
                style={{ backgroundColor: slide.background }}
                className="relative flex w-full shrink-0 snap-start flex-col overflow-hidden focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-point-600 sm:block"
              >
                {/* 모바일에선 글 아래에, PC에선 오른쪽에 사진이 놓인다. */}
                <div className="relative order-2 h-48 sm:absolute sm:inset-y-0 sm:right-0 sm:h-auto sm:w-[60%]">
                  <Image
                    src={slide.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 730px, (min-width: 640px) 60vw, 100vw"
                    priority={i === 0}
                    className="object-cover object-[center_22%]"
                  />
                  <div
                    aria-hidden="true"
                    style={{ backgroundImage: `linear-gradient(to right, ${slide.background} 4%, transparent)` }}
                    className="absolute inset-y-0 -left-px hidden w-2/5 sm:block"
                  />
                  <div
                    aria-hidden="true"
                    style={{ backgroundImage: `linear-gradient(to bottom, ${slide.background} 2%, transparent)` }}
                    className="absolute inset-x-0 -top-px h-1/3 sm:hidden"
                  />
                </div>
                <div className="relative flex flex-1 flex-col justify-center px-5 py-6 sm:h-[400px] sm:px-16 sm:py-0 lg:h-[460px] lg:px-24">
                  <div className="sm:w-1/2">
                    <p className="text-[15px] font-semibold text-point-700 sm:text-xl">{slide.tag}</p>
                    <Title className="mt-2 break-keep text-[26px] font-bold leading-snug tracking-tight text-black/90 sm:mt-4 sm:text-4xl sm:leading-tight lg:text-[44px]">
                      {slide.title}
                    </Title>
                    <p className="mt-2.5 break-keep text-[15px] font-medium leading-relaxed text-black/70 sm:mt-5 sm:text-lg lg:text-xl">
                      {slide.subtitle}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <button type="button" aria-label="이전" onClick={() => selectSlide(active - 1)} className={`${ARROW_CLASS} -left-6`}>
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <button type="button" aria-label="다음" onClick={() => selectSlide(active + 1)} className={`${ARROW_CLASS} -right-6`}>
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="flex h-14 items-center rounded-b-2xl bg-neutral-100 pl-2 pr-3 sm:h-[60px] sm:pl-4 sm:pr-5">
        {slides.map((slide, i) => (
          <button
            key={slide.href}
            type="button"
            onClick={() => selectSlide(i)}
            aria-current={active === i}
            className={`min-w-0 break-keep px-3 text-left text-[13px] leading-tight transition-colors sm:px-6 sm:text-base ${
              i > 0 ? "border-l border-black/15" : ""
            } ${active === i ? "font-bold text-point-700" : "font-medium text-black/75 hover:text-point-700"}`}
          >
            {slide.tag}
          </button>
        ))}
        <button
          type="button"
          aria-label={autoplay ? "자동 넘김 멈추기" : "자동 넘김 시작"}
          onClick={() => setAutoplay((v) => !v)}
          className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-700 text-white hover:bg-neutral-900"
        >
          {autoplay ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
        </button>
      </div>
    </section>
  );
}
