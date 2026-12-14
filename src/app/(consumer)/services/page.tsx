import { BrowseSections } from "@/components/BrowseSections";
import { getFavoritedPostIds } from "@/lib/actions/favorite";
import { auth } from "@/lib/auth";
import { getHomeData } from "@/lib/homeData";

export default async function ServicesPage() {
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const session = await auth();
  const userId = session?.user?.type === "user" ? session.user.id : null;
  const [homeData, favoritedIds] = await Promise.all([
    getHomeData(sevenDaysAgo.toISOString()),
    userId ? getFavoritedPostIds(userId) : Promise.resolve(new Set<string>()),
  ]);

  return (
    <div className="pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <h1 className="text-[26px] font-bold tracking-tight sm:text-[34px]">서비스</h1>
        <p className="mt-1.5 break-keep text-sm text-black/60 sm:text-lg">모두의농부의 모든 서비스를 한곳에서 확인하세요.</p>
      </div>
      <BrowseSections {...homeData} favoritedIds={[...favoritedIds]} />
    </div>
  );
}
