"use client";

import { useState } from "react";
import type { Post, User } from "@prisma/client";
import { PostCard, POST_GRID_CLASS } from "@/components/PostCard";

type RankingPost = Post & { author: User; _count: { inquiries: number } };

const TABS = [
  { key: "realtime", label: "실시간" },
  { key: "weekly", label: "주간" },
] as const;

export function RankingTabs({
  realtime,
  weekly,
  favoritedIds,
}: {
  realtime: RankingPost[];
  weekly: RankingPost[];
  favoritedIds: string[];
}) {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("realtime");
  const posts = tab === "realtime" ? realtime : weekly;

  return (
    <div>
      <div className="flex rounded-md bg-neutral-100">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            aria-pressed={tab === key}
            className={`h-11 flex-1 rounded-md text-[15px] transition-colors sm:h-14 sm:text-lg ${
              tab === key ? "bg-point-600 font-bold text-white" : "text-black/70 hover:text-point-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {posts.length === 0 ? (
        <p className="py-16 text-center text-base text-black/60">최근 7일간 등록된 글이 없어요.</p>
      ) : (
        <div className={`mt-5 sm:mt-8 ${POST_GRID_CLASS}`}>
          {posts.map((post, i) => (
            <PostCard key={post.id} post={post} rank={i + 1} isFavorited={favoritedIds.includes(post.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
