import { prisma } from "@/lib/prisma";
import { PostCard, POST_GRID_CLASS } from "@/components/PostCard";
import { RecentSearchTracker } from "@/components/RecentSearchTracker";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim();

  const posts = query
    ? await prisma.post.findMany({
        where: { title: { contains: query } },
        take: 30,
        orderBy: { createdAt: "desc" },
        include: { author: true },
      })
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8">
      {query && <RecentSearchTracker query={query} />}
      <h1 className="text-2xl font-bold">검색</h1>
      <form method="get" className="mt-4 flex gap-2">
        <input
          type="text"
          name="q"
          defaultValue={query}
          placeholder="농산물, 일자리 제목으로 검색"
          className="w-full min-w-0 max-w-md flex-1 rounded-full border border-black/20 px-5 py-2.5 text-[15px]"
        />
        <button
          type="submit"
          className="shrink-0 whitespace-nowrap rounded-full bg-brand-800 px-5 py-2.5 text-[15px] font-bold text-white hover:bg-brand-900"
        >
          검색
        </button>
      </form>

      {!query ? (
        <p className="mt-8 text-sm text-black/50">검색어를 입력해보세요.</p>
      ) : posts.length === 0 ? (
        <p className="mt-8 text-sm text-black/50">
          &quot;{query}&quot;에 대한 검색 결과가 없어요.
        </p>
      ) : (
        <div className={`mt-6 ${POST_GRID_CLASS}`}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
