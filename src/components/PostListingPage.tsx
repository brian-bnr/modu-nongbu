import Link from "next/link";
import type { PostType } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { PostCard } from "@/components/PostCard";
import { getFavoritedPostIds } from "@/lib/actions/favorite";

export async function PostListingPage({
  heading,
  description,
  tabs,
  activeType,
  q,
  category,
  region,
  sort,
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
  newHref: string;
  basePath: string;
}) {
  const orderBy =
    sort === "popular"
      ? [{ inquiries: { _count: "desc" as const } }, { createdAt: "desc" as const }]
      : { createdAt: "desc" as const };

  const session = await auth();
  const userId = session?.user?.type === "user" ? session.user.id : null;

  const [posts, categories, regions, favoritedIds] = await Promise.all([
    prisma.post.findMany({
      where: {
        AND: [
          { postType: activeType },
          q ? { title: { contains: q } } : {},
          category ? { category } : {},
          region ? { region } : {},
        ],
      },
      orderBy,
      include: { author: true },
    }),
    prisma.post.findMany({
      where: { postType: activeType, category: { not: null } },
      select: { category: true },
      distinct: ["category"],
      orderBy: { category: "asc" },
    }),
    prisma.post.findMany({
      where: { postType: activeType },
      select: { region: true },
      distinct: ["region"],
      orderBy: { region: "asc" },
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
      ...overrides,
    };
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(merged)) {
      if (v) params.set(k, v);
    }
    return `${basePath}?${params.toString()}`;
  }

  const chipClass = (active: boolean) =>
    `shrink-0 rounded-full border bg-white px-3.5 py-1.5 text-sm ${
      active ? "border-brand-800 font-bold text-brand-800" : "border-black/15 text-black/65 hover:border-brand-800"
    }`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-tight sm:text-4xl">{heading}</h1>
          <p className="mt-1.5 break-keep text-sm text-black/60 sm:text-lg">{description}</p>
        </div>
        <Link
          href={newHref}
          className="shrink-0 rounded-full bg-brand-800 px-5 py-2.5 text-[15px] font-bold text-white hover:bg-brand-900"
        >
          + 글쓰기
        </Link>
      </div>

      <div className="mt-6 flex gap-2 sm:gap-3">
        {tabs.map((tab) => (
          <Link
            key={tab.type}
            href={`${basePath}?type=${tab.type}`}
            className={`flex h-11 flex-1 items-center justify-center rounded-full border text-[15px] transition-colors sm:h-12 sm:text-lg ${
              tab.type === activeType
                ? "border-point-600 bg-point-600 font-bold text-white"
                : "border-black/15 bg-white text-black/70 hover:border-point-600 hover:text-point-700"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      {categories.length > 0 && (
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          <Link href={buildHref({ category: undefined })} className={chipClass(!category)}>
            전체
          </Link>
          {categories.map(
            (c) =>
              c.category && (
                <Link
                  key={c.category}
                  href={buildHref({ category: c.category })}
                  className={chipClass(category === c.category)}
                >
                  {c.category}
                </Link>
              )
          )}
        </div>
      )}

      <div className="mt-3 flex gap-2">
        <Link href={buildHref({ sort: undefined })} className={chipClass(sort !== "popular")}>
          최신순
        </Link>
        <Link href={buildHref({ sort: "popular" })} className={chipClass(sort === "popular")}>
          인기순
        </Link>
      </div>

      <form method="get" className="mt-4 flex flex-wrap gap-2">
        <input type="hidden" name="type" value={activeType} />
        <input type="hidden" name="category" value={category ?? ""} />
        <input type="hidden" name="sort" value={sort ?? ""} />
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="제목 검색"
          className="w-56 rounded-full border border-black/20 px-5 py-2.5 text-[15px]"
        />
        {regions.length > 0 && (
          <select
            name="region"
            defaultValue={region ?? ""}
            className="rounded-full border border-black/20 bg-white px-4 py-2.5 text-[15px]"
          >
            <option value="">전체 지역</option>
            {regions.map((r) => (
              <option key={r.region} value={r.region}>
                {r.region}
              </option>
            ))}
          </select>
        )}
        <button
          type="submit"
          className="rounded-full bg-brand-800 px-5 py-2.5 text-[15px] font-bold text-white hover:bg-brand-900"
        >
          검색
        </button>
      </form>

      {posts.length === 0 ? (
        <p className="mt-8 text-sm text-black/50">조건에 맞는 글이 없습니다.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} isFavorited={favoritedIds.has(post.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
