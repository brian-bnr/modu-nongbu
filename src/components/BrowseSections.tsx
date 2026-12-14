import Image from "next/image";
import Link from "next/link";
import { PostCard, POST_GRID_CLASS } from "@/components/PostCard";
import { RankingTabs } from "@/components/RankingTabs";
import { OperatorCard } from "@/components/OperatorCard";
import { RecentlyViewedSection } from "@/components/RecentlyViewedSection";
import { RegionSelect } from "@/components/RegionSelect";
import { MoreLinks, SectionHeading } from "@/components/SectionHeading";
import { GradCapIcon } from "@/components/icons/CategoryIcons";
import { CATEGORY_TILES } from "@/lib/categoryTiles";
import { RICE_UNIT_PRICE } from "@/lib/cropPricing";
import { formatPrice } from "@/lib/format";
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
  favoritedIds = [],
}: HomeData & {
  /** 로그인한 회원이 찜한 글. 비회원이면 비워 두고, 하트를 누르면 로그인으로 유도된다. */
  favoritedIds?: string[];
}) {
  return (
    <>
      <div className={`${CONTAINER} pt-8 sm:pt-12`}>
        <div className="grid grid-cols-5 gap-x-1 gap-y-5 sm:gap-3 lg:gap-4">
          {CATEGORY_TILES.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group flex flex-col items-center gap-2 rounded-lg sm:bg-neutral-100 sm:px-2 sm:py-5 sm:transition-colors sm:hover:bg-neutral-200 lg:flex-row lg:gap-4 lg:px-5"
            >
              <Image
                src={t.iconSrc}
                alt=""
                width={64}
                height={64}
                loading="eager"
                className="h-14 w-14 shrink-0 rounded-full object-cover lg:h-16 lg:w-16"
              />
              <span className="flex min-w-0 flex-col items-center gap-1 lg:items-start">
                {t.comingSoon && (
                  <span className="order-2 lg:order-none whitespace-nowrap rounded-full border border-black/15 bg-white px-2 py-0.5 text-[11px] leading-4 text-black/65 sm:text-xs sm:leading-4">
                    준비중
                  </span>
                )}
                <span className="break-keep text-center text-xs font-bold leading-tight text-black/85 group-hover:underline sm:text-base lg:text-left">
                  {t.label}
                </span>
              </span>
            </Link>
          ))}
        </div>

        {/* 넓은 화면에선 헤더에 같은 지역 선택이 있다. */}
        <div className="mt-8 rounded-full bg-brand-800 lg:hidden">
          <RegionSelect />
        </div>

        <div className="min-[1420px]:hidden">
          <RecentlyViewedSection />
        </div>

        {popularRealtime.length > 0 && (
          <section className="mt-14 sm:mt-24">
            <SectionHeading title="인기 매물" description="문의가 많은 매물을 실시간/주간으로 확인해보세요." />
            <div className="mt-4 sm:mt-7">
              <RankingTabs realtime={popularRealtime} weekly={popularWeekly} favoritedIds={favoritedIds} />
            </div>
          </section>
        )}
      </div>

      <div className="mt-14 bg-neutral-100 py-12 sm:mt-24 sm:py-20">
        <div className={CONTAINER}>
          <section>
            <SectionHeading title="인기 서비스" />
            <div className="mt-4 grid gap-3 sm:mt-7 sm:grid-cols-3 sm:gap-5">
              <Link
                href="/drones/new"
                className="group relative block h-44 overflow-hidden rounded-lg bg-[#f3ede2] sm:col-span-2 sm:h-64"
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
                  className="flex h-28 items-center justify-between rounded-lg bg-white px-6 sm:h-64 sm:flex-col sm:justify-center sm:gap-5"
                >
                  <span className="flex flex-col items-start gap-1.5 sm:order-2 sm:items-center">
                    <span className="rounded-full border border-black/15 px-2 py-0.5 text-xs leading-4 text-black/65">
                      준비중
                    </span>
                    <span className="text-xl font-bold tracking-tight text-black/90 sm:text-2xl">{s.title}</span>
                  </span>
                  <s.Icon className="h-16 w-16 sm:h-24 sm:w-24" />
                </Link>
              ))}
            </div>
            <MoreLinks links={[{ href: "/services", label: "더보기" }]} />
          </section>

          <section className="mt-14 sm:mt-20">
            <SectionHeading title="추천 방제사" />
            {topOperators.length === 0 ? (
              <p className="mt-5 text-base text-black/60 sm:mt-7">아직 등록된 방제사가 없어요.</p>
            ) : (
              <div
                className={`mt-4 grid gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-5 ${
                  topOperators.length > 2 ? "lg:grid-cols-4" : ""
                }`}
              >
                {topOperators.map((op) => (
                  <OperatorCard key={op.id} operator={op} />
                ))}
              </div>
            )}
            <MoreLinks links={[{ href: "/drones/operators", label: "더보기" }]} />
          </section>
        </div>
      </div>

      <section className={`${CONTAINER} mt-14 sm:mt-24`}>
        <SectionHeading title="최근 등록된 글" />
        {recentPosts.length === 0 ? (
          <p className="mt-5 text-base text-black/60 sm:mt-7">아직 등록된 글이 없습니다.</p>
        ) : (
          <div className={`mt-4 sm:mt-7 ${POST_GRID_CLASS}`}>
            {recentPosts.map((post) => (
              <PostCard key={post.id} post={post} isFavorited={favoritedIds.includes(post.id)} />
            ))}
          </div>
        )}
        <MoreLinks
          links={[
            { href: "/products", label: "농산물" },
            { href: "/jobs", label: "일자리" },
          ]}
        />
      </section>
    </>
  );
}
