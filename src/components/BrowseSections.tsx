import Image from "next/image";
import Link from "next/link";
import { PostCard } from "@/components/PostCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { RankingTabs } from "@/components/RankingTabs";
import { OperatorCard } from "@/components/OperatorCard";
import { CATEGORY_TILES } from "@/lib/categoryTiles";
import { formatPrice } from "@/lib/format";
import { RICE_UNIT_PRICE } from "@/lib/cropPricing";
import { GradCapIcon } from "@/components/icons/CategoryIcons";
import { RecentlyViewedSection } from "@/components/RecentlyViewedSection";
import { HomeRegionFilter } from "@/components/HomeRegionFilter";
import { SectionHeading } from "@/components/SectionHeading";
import type { getHomeData } from "@/lib/homeData";

// 위탁영농(/consign-farming)·농자재 쇼핑(/farm-supplies)은 위 카테고리 아이콘 행과 동일한 링크라
// 여기서는 그 행에 없는 서비스만 더해 같은 기능이 두 번 노출되지 않게 한다.
const POPULAR_SERVICES_STUBS = [
  { title: "농업교육", href: "/education", Icon: GradCapIcon },
];

type HomeData = Awaited<ReturnType<typeof getHomeData>>;

export function BrowseSections({
  recentPosts,
  popularRealtime,
  popularWeekly,
  topOperators,
  regions,
}: HomeData) {
  return (
    <>
      <section>
        <div className="grid grid-cols-5 gap-x-1 gap-y-5 sm:gap-3 lg:gap-4">
          {CATEGORY_TILES.map((t, i) => (
            <ScrollReveal key={t.href} delay={i * 40}>
              <Link
                href={t.href}
                className="group relative flex h-full flex-col items-center gap-2 bg-white sm:border sm:border-black/10 sm:px-2 sm:py-6 sm:transition-colors sm:hover:border-point-600"
              >
                <Image
                  src={t.iconSrc}
                  alt=""
                  width={88}
                  height={88}
                  className="h-14 w-14 rounded-full object-cover sm:h-[88px] sm:w-[88px]"
                />
                <span className="break-keep text-center text-xs font-bold leading-tight text-black/85 group-hover:text-point-700 sm:text-base">
                  {t.label}
                </span>
                {t.comingSoon && (
                  <span className="bg-neutral-100 px-1.5 py-0.5 text-[11px] font-medium leading-none text-black/60 sm:absolute sm:left-0 sm:top-0 sm:px-2 sm:py-1.5 sm:text-xs">
                    준비중
                  </span>
                )}
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {regions.length > 0 && <HomeRegionFilter regions={regions} />}

      <RecentlyViewedSection />

      <section className="mt-14 sm:mt-24">
        <SectionHeading
          title="인기 서비스"
          action={
            <Link href="/services" className="hover:underline">
              더보기 →
            </Link>
          }
        />
        <ScrollReveal>
          <div className="mt-5 grid gap-3 sm:mt-9 sm:grid-cols-3 sm:gap-4">
            <Link
              href="/drones/new"
              className="group relative block h-44 overflow-hidden bg-[#f3ede2] sm:col-span-2 sm:h-64"
            >
              <div className="absolute inset-y-0 right-0 w-3/5 overflow-hidden">
                <Image
                  src="/hero-drone.png"
                  alt=""
                  fill
                  sizes="(min-width: 640px) 40vw, 60vw"
                  className="object-cover object-[center_22%] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-y-0 -left-px w-1/2 bg-gradient-to-r from-[#f3ede2] from-4% to-transparent" />
              </div>
              <div className="relative flex h-full flex-col justify-center pl-6 sm:pl-12">
                <p className="text-2xl font-extrabold tracking-tight text-brand-900 sm:text-4xl">드론 방제</p>
                <p className="mt-1.5 text-base font-medium text-black/70 sm:mt-3 sm:text-xl">
                  평당 {formatPrice(RICE_UNIT_PRICE)}~
                </p>
              </div>
            </Link>
            {POPULAR_SERVICES_STUBS.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="relative flex h-28 items-center justify-between bg-[#fbeef0] px-6 sm:h-64 sm:flex-col sm:justify-center sm:gap-5"
              >
                <p className="text-xl font-extrabold tracking-tight text-black/85 sm:order-2 sm:text-2xl">
                  {s.title}
                </p>
                <s.Icon className="h-16 w-16 sm:h-24 sm:w-24" />
                <span className="absolute left-0 top-0 bg-white/80 px-2 py-1.5 text-xs font-medium leading-none text-black/60">
                  준비중
                </span>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="mt-14 sm:mt-24">
        <SectionHeading
          title="추천 방제사"
          action={
            <Link href="/drones/operators" className="hover:underline">
              더보기 →
            </Link>
          }
        />
        {topOperators.length === 0 ? (
          <p className="mt-5 text-base text-black/60 sm:mt-9 sm:text-center">아직 등록된 방제사가 없어요.</p>
        ) : (
          <ScrollReveal>
            <div className="-mx-4 mt-5 flex scroll-px-4 snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-9 sm:flex-wrap sm:justify-center sm:gap-4 sm:overflow-visible sm:px-0">
              {topOperators.map((op) => (
                <div
                  key={op.id}
                  className="w-64 shrink-0 snap-start sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]"
                >
                  <OperatorCard operator={op} />
                </div>
              ))}
            </div>
          </ScrollReveal>
        )}
      </section>

      {popularRealtime.length > 0 && (
        <section className="mt-14 sm:mt-24">
          <SectionHeading
            title="인기 매물"
            description="문의가 많은 매물을 실시간/주간으로 확인해보세요."
          />
          <div className="mt-5 sm:mt-7">
            <RankingTabs realtime={popularRealtime} weekly={popularWeekly} />
          </div>
        </section>
      )}

      <section className="mt-14 sm:mt-24">
        <SectionHeading
          title="최근 등록된 글"
          action={
            <>
              <Link href="/products" className="hover:underline">
                농산물 →
              </Link>
              <Link href="/jobs" className="hover:underline">
                일자리 →
              </Link>
            </>
          }
        />
        {recentPosts.length === 0 ? (
          <p className="mt-5 text-base text-black/60 sm:mt-9 sm:text-center">아직 등록된 글이 없습니다.</p>
        ) : (
          <div className="mt-3 grid grid-cols-1 sm:mt-9 sm:grid-cols-4 sm:gap-x-5 sm:gap-y-12">
            {recentPosts.map((post, i) => (
              <ScrollReveal key={post.id} delay={(i % 4) * 80}>
                {/* 이 섹션은 비로그인 홈에서만 렌더링되므로 항상 미찜 상태 — 하트를 누르면 로그인으로 유도된다. */}
                <PostCard post={post} isFavorited={false} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
