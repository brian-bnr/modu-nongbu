"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from "@/components/icons/NavIcons";

type Slide = {
  image: string;
  /** 세로 카드로 잘릴 때 남길 위치 (object-position). */
  imagePosition?: string;
  tag?: string;
  title: React.ReactNode;
  subtitle: React.ReactNode;
  href: string;
};

const AUTOPLAY_MS = 5000;

const CONTROL_CLASS =
  "flex h-9 w-9 items-center justify-center rounded border border-black/15 bg-white text-black/75 hover:border-black/40";

/**
 * 세로 카드가 이어지는 배너. 끝없이 돌아가도록 같은 묶음을 세 번 깔고 가운데 묶음에 머문다.
 * (앞뒤 묶음은 보조기기와 키보드에서 숨긴다)
 */
export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const count = slides.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const getStep = useCallback(() => {
    const cards = trackRef.current?.children;
    if (!cards || cards.length < 2) return 0;
    return (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
  }, []);

  // 처음 열렸을 때와 창 크기가 바뀔 때 가운데 묶음의 같은 카드에 맞춘다.
  const activeRef = useRef(0);
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const align = () => el.scrollTo({ left: (count + activeRef.current) * getStep(), behavior: "instant" });
    align();
    const observer = new ResizeObserver(align);
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(settleTimer.current);
    };
  }, [count, getStep]);

  const moveBy = useCallback(
    (delta: number) => {
      const el = trackRef.current;
      const step = getStep();
      if (!el || !step) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({
        left: (Math.round(el.scrollLeft / step) + delta) * step,
        behavior: reduceMotion ? "instant" : "smooth",
      });
    },
    [getStep]
  );

  function handleScroll() {
    const el = trackRef.current;
    const step = getStep();
    if (!el || !step) return;
    const index = Math.round(el.scrollLeft / step);
    activeRef.current = index % count;
    setActive(index % count);

    // 움직임이 멈추면 똑같이 생긴 가운데 묶음으로 조용히 되돌린다.
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      const settled = Math.round(el.scrollLeft / step);
      if (settled < count || settled >= count * 2) {
        el.scrollTo({ left: (count + (settled % count)) * step, behavior: "instant" });
      }
    }, 140);
  }

  useEffect(() => {
    if (!playing || hovered) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => moveBy(1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [active, playing, hovered, moveBy]);

  // 방문자가 직접 넘기기 시작하면 자동 넘김을 멈춘다.
  function handleMove(delta: number) {
    setPlaying(false);
    moveBy(delta);
  }

  return (
    <section
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="@container pt-3"
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onTouchStart={() => setPlaying(false)}
        className="relative flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--inset)] [--card:calc(100cqw-4rem)] [--inset:1rem] [scroll-padding-inline:var(--inset)] [scrollbar-width:none] sm:[--card:calc((100cqw-4.75rem)/2)] sm:[--inset:2rem] lg:[--card:calc((min(100cqw,80rem)-5.5rem)/3)] lg:[--inset:max(2rem,calc((100cqw-76rem)/2))] [&::-webkit-scrollbar]:hidden"
      >
        {[0, 1, 2].flatMap((set) =>
          slides.map((slide, i) => {
            const isClone = set !== 1;
            const Title = i === 0 && !isClone ? "h1" : "h2";
            return (
              <Link
                key={`${set}-${i}`}
                href={slide.href}
                aria-hidden={isClone || undefined}
                tabIndex={isClone ? -1 : undefined}
                className="group relative block aspect-[4/5] w-[var(--card)] shrink-0 snap-start overflow-hidden rounded-lg bg-neutral-200 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-point-600"
              >
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 85vw"
                  priority={set === 1 && i === 0}
                  loading={set === 1 && i === 0 ? undefined : "eager"}
                  style={{ objectPosition: slide.imagePosition ?? "center" }}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/60 to-transparent px-5 pb-8 pt-28 text-center text-white sm:px-6 sm:pb-10">
                  {slide.tag && <p className="break-keep text-[15px] font-semibold sm:text-base">{slide.tag}</p>}
                  <Title className="mt-1.5 break-keep text-2xl font-bold leading-snug tracking-tight lg:text-[28px]">
                    {slide.title}
                  </Title>
                  <p className="mt-2 break-keep text-[15px] leading-relaxed text-white/90 sm:text-base">
                    {slide.subtitle}
                  </p>
                </div>
              </Link>
            );
          })
        )}
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 sm:mt-6">
        <button type="button" aria-label="이전" onClick={() => handleMove(-1)} className={CONTROL_CLASS}>
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <p className="min-w-16 text-center text-[15px] tabular-nums text-black/55">
          <span className="font-bold text-black/85">{String(active + 1).padStart(2, "0")}</span>
          {" / "}
          {String(count).padStart(2, "0")}
        </p>
        <button type="button" aria-label="다음" onClick={() => handleMove(1)} className={CONTROL_CLASS}>
          <ChevronRightIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label={playing ? "자동 넘김 멈추기" : "자동 넘김 시작"}
          onClick={() => setPlaying((v) => !v)}
          className={CONTROL_CLASS}
        >
          {playing ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="h-5 w-5" />}
        </button>
      </div>
    </section>
  );
}
