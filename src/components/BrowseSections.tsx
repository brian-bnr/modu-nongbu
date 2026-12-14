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
import { ProductCarousel } from "@/components/ProductCarousel";
import { SectionHeading } from "@/components/SectionHeading";
import type { getHomeData } from "@/lib/homeData";

// 위탁영농(/consign-farming)·농자재 쇼핑(/farm-supplies)은 위 카테고리 아이콘 행과 동일한 링크라
// 여기서는 그 행에 없는 서비스만 더해 같은 기능이 두 번 노출되지 않게 한다.
const POPULAR_SERVICES_STUBS = [
  { title: "농업교육", href: "/education", Icon: GradCapIcon },
];

const CONTAINER = "mx-auto max-w-7xl px-4 sm:px-8";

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
      <div className={`${CONTAINER} pt-8 sm:pt-10`}>
        <div className="grid grid-cols-5 gap-x-1 gap-y-5 lg:grid-cols-10 lg:gap-x-2">
          {CATEGORY_TILES.map((t) => (
            <Link key={t.href} href={t.href} className="group flex flex-col items-center gap-2 sm:gap-3">
              <span className="relative">
                <Image
                  src={t.iconSrc}
                  alt=""
                  width={88}
                  height={88}
                  loading="eager"
                  className="h-14 w-14 rounded-full object-cover transition-transform duration-300 group-hover:-translate-y-1 sm:h-[88px] sm:w-[88px]"
                />
                {t.comingSoon && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-black/10 bg-white px-1.5 py-0.5 text-[11px] font-medium leading-none text-black/65 sm:px-2 sm:py-1 sm:text-xs sm:leading-none">
                    준비중
                  </span>
                )}
              </span>
              <span className="break-keep text-center text-xs font-medium leading-tight text-black/85 group-hover:text-point-700 sm:text-base">
                {t.label}
              </span>
            </Link>
          ))}
        </div>

        {regions.length > 0 && <HomeRegionFilter regions={regions} />}

        <RecentlyViewedSection />

        {popularRealtime.length > 0 && (
          <section className="mt-14 sm:mt-20">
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
          <SectionHeading title="인기 서비스" links={[{ href: "/services", label: "더보기" }]} />
          <ScrollReveal>
            <div className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-3 sm:gap-6">
              <Link
                href="/drones/new"
                className="group relative block h-44 overflow-hidden rounded-2xl bg-[#f3ede2] sm:col-span-2 sm:h-72"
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
                <div className="relative flex h-full flex-col justify-center pl-6 sm:pl-14">
                  <p className="text-2xl font-bold tracking-tight text-black/90 sm:text-4xl">드론 방제</p>
                  <p className="mt-1.5 text-base font-medium text-black/70 sm:mt-3 sm:text-xl">
                    평당 {formatPrice(RICE_UNIT_PRICE)}~
                  </p>
                </div>
              </Link>
              {POPULAR_SERVICES_STUBS.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="relative flex h-28 items-center justify-between rounded-2xl bg-[#e6edf0] px-6 sm:h-72 sm:flex-col sm:justify-center sm:gap-6"
                >
                  <p className="text-xl font-bold tracking-tight text-black/90 sm:order-2 sm:text-2xl">
                    {s.title}
                  </p>
                  <s.Icon className="h-16 w-16 sm:h-24 sm:w-24" />
                  <span className="absolute left-6 top-3 rounded-full bg-white px-2 py-1 text-xs sm:left-4 sm:top-4 font-medium leading-none text-black/65">
                    준비중
                  </span>
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </section>
      </div>

      <section className="mt-14 bg-[#f7f1e8] py-10 sm:mt-24 sm:py-16">
        <div className={CONTAINER}>
          <SectionHeading title="추천 방제사" links={[{ href: "/drones/operators", label: "더보기" }]} />
          {topOperators.length === 0 ? (
            <p className="mt-5 text-base text-black/60 sm:mt-7">아직 등록된 방제사가 없어요.</p>
          ) : (
            <div
              className={`mt-5 grid gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-6 ${
                topOperators.length > 2 ? "lg:grid-cols-4" : ""
              }`}
            >
              {topOperators.map((op) => (
                <OperatorCard key={op.id} operator={op} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className={`${CONTAINER} mt-14 sm:mt-24`}>
        <SectionHeading
          title="최근 등록된 글"
          links={[
            { href: "/products", label: "농산물" },
            { href: "/jobs", label: "일자리" },
          ]}
        />
        <div className="mt-5 sm:mt-7">
          {recentPosts.length === 0 ? (
            <p className="text-base text-black/60">아직 등록된 글이 없습니다.</p>
          ) : (
            <ProductCarousel>
              {recentPosts.map((post) => (
                // 이 섹션은 비로그인 홈에서만 렌더링되므로 항상 미찜 상태 — 하트를 누르면 로그인으로 유도된다.
                <PostCard key={post.id} post={post} isFavorited={false} />
              ))}
            </ProductCarousel>
          )}
        </div>
      </section>
    </>
  );
}
