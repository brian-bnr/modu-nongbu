import Link from "next/link";
import type { PostType, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { PostCard, POST_GRID_CLASS } from "@/components/PostCard";
import { REGIONS } from "@/lib/regions";
import { getFavoritedPostIds } from "@/lib/actions/favorite";

const LATEST = { createdAt: "desc" } satisfies Prisma.PostOrderByWithRelationInput;

// 가격순에서 가격을 적지 않은 글은 항상 맨 뒤로 보낸다.
const SORTS = {
  latest: { label: "최신순", orderBy: [LATEST] },
  popular: { label: "인기순", orderBy: [{ inquiries: { _count: "desc" } }, LATEST] },
  price_asc: { label: "낮은 가격순", orderBy: [{ price: { sort: "asc", nulls: "last" } }, LATEST] },
  price_desc: { label: "높은 가격순", orderBy: [{ price: { sort: "desc", nulls: "last" } }, LATEST] },
} satisfies Record<string, { label: string; orderBy: Prisma.PostOrderByWithRelationInput[] }>;

type SortKey = keyof typeof SORTS;

export async function PostListingPage({
  heading,
  description,
  tabs,
  activeType,
  q,
  category,
  region,
  sort,
  openOnly = false,
  newHref,
  basePath,
}: {
  heading: string;
  description: string;
  tabs: { type: PostType; label: string }[];
  activeType: PostType;
  q?: string;
  category?: string;
  region?: string;
  sort?: string;
  /** 마감된 글을 빼고 진행중인 글만 보여준다. */
  openOnly?: boolean;
  newHref: string;
  basePath: string;
}) {
  const activeSort = sort && sort in SORTS ? (sort as SortKey) : "latest";

  const session = await auth();
  const userId = session?.user?.type === "user" ? session.user.id : null;

  const [posts, categories, favoritedIds] = await Promise.all([
    prisma.post.findMany({
      where: {
        AND: [
          { postType: activeType },
          q ? { title: { contains: q } } : {},
          category ? { category } : {},
          // 예전 글에는 "경기도"처럼 적힌 지역도 있어 앞부분이 같으면 같은 지역으로 본다.
          region ? { region: { startsWith: region } } : {},
          openOnly ? { status: "OPEN" } : {},
        ],
      },
      orderBy: SORTS[activeSort].orderBy,
      include: { author: true },
    }),
    prisma.post.findMany({
      where: { postType: activeType, category: { not: null } },
      select: { category: true },
      distinct: ["category"],
      orderBy: { category: "asc" },
    }),
    userId ? getFavoritedPostIds(userId) : Promise.resolve(new Set<string>()),
  ]);

  function buildHref(overrides: Record<string, string | undefined>) {
    const merged: Record<string, string | undefined> = {
      type: activeType,
      q,
      category,
      region,
      sort,
      open: openOnly ? "1" : undefined,
      ...overrides,
    };
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(merged)) {
      if (v) params.set(k, v);
    }
    return `${basePath}?${params.toString()}`;
  }

  const cellClass = (active: boolean) =>
    `flex min-h-11 items-center justify-center break-keep border-b border-r border-black/10 px-2 text-center text-sm sm:min-h-12 sm:text-[15px] ${
      active ? "bg-neutral-900 font-bold text-white" : "bg-white text-black/75 hover:text-point-700 hover:underline"
    }`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight sm:text-[34px]">{heading}</h1>
          <p className="mt-1.5 break-keep text-sm text-black/60 sm:text-lg">{description}</p>
        </div>
        <Link
          href={newHref}
          className="shrink-0 rounded-md bg-brand-800 px-5 py-3 text-[15px] font-bold text-white hover:bg-brand-900"
        >
          + 글쓰기
        </Link>
      </div>

      <div className="mt-6 flex rounded-md bg-neutral-100 sm:mt-8">
        {tabs.map((tab) => (
          <Link
            key={tab.type}
            href={`${basePath}?type=${tab.type}`}
            className={`flex h-11 flex-1 items-center justify-center rounded-md text-[15px] transition-colors sm:h-14 sm:text-lg ${
              tab.type === activeType ? "bg-point-600 font-bold text-white" : "text-black/70 hover:text-point-700"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      {categories.length > 0 && (
        <div className="mt-4 grid grid-cols-3 border-l border-t border-black/10 sm:mt-6 sm:grid-cols-4 lg:grid-cols-6">
          <Link href={buildHref({ category: undefined })} className={cellClass(!category)}>
            전체
          </Link>
          {categories.map(
            (c) =>
              c.category && (
                <Link
                  key={c.category}
                  href={buildHref({ category: c.category })}
                  className={cellClass(category === c.category)}
                >
                  {c.category}
                </Link>
              )
          )}
        </div>
      )}

      <form method="get" className="mt-4 flex flex-wrap gap-2 sm:mt-6">
        <input type="hidden" name="type" value={activeType} />
        <input type="hidden" name="category" value={category ?? ""} />
        <input type="hidden" name="sort" value={sort ?? ""} />
        {openOnly && <input type="hidden" name="open" value="1" />}
        <select
          name="region"
          aria-label="지역"
          defaultValue={region ?? ""}
          className="h-11 rounded-md border border-black/20 bg-white px-3 text-[15px]"
        >
          <option value="">전체 지역</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <input
          type="text"
          name="q"
          defaultValue={q}
          aria-label="제목 검색"
          placeholder="제목 검색"
          className="h-11 min-w-0 flex-1 rounded-md border border-black/20 px-4 text-[15px] sm:max-w-72"
        />
        <button
          type="submit"
          className="h-11 rounded-md bg-neutral-900 px-5 text-[15px] font-bold text-white hover:bg-black"
        >
          검색
        </button>
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-black/10 pb-3 sm:mt-10">
        <p className="text-[15px] text-black/75">
          전체 <span className="font-bold text-point-700">{posts.length.toLocaleString("ko-KR")}</span>개
        </p>
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-sm sm:gap-x-5 sm:text-[15px]">
          {(Object.keys(SORTS) as SortKey[]).map((key) => (
            <Link
              key={key}
              href={buildHref({ sort: key === "latest" ? undefined : key })}
              aria-current={activeSort === key || undefined}
              className={activeSort === key ? "font-bold text-black/90" : "text-black/60 hover:text-black/90"}
            >
              {SORTS[key].label}
            </Link>
          ))}
          <Link
            href={buildHref({ open: openOnly ? undefined : "1" })}
            role="checkbox"
            aria-checked={openOnly}
            className="flex items-center gap-1.5 text-black/75 hover:text-black/90"
          >
            <span
              aria-hidden="true"
              className={`flex h-[18px] w-[18px] items-center justify-center rounded border text-xs font-bold leading-none ${
                openOnly ? "border-point-600 bg-point-600 text-white" : "border-black/30 bg-white"
              }`}
            >
              {openOnly && "✓"}
            </span>
            진행중만 보기
          </Link>
        </div>
      </div>

      {posts.length === 0 ? (
        <p className="py-16 text-center text-base text-black/60">조건에 맞는 글이 없습니다.</p>
      ) : (
        <div className={`mt-6 sm:mt-8 ${POST_GRID_CLASS}`}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} isFavorited={favoritedIds.has(post.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
