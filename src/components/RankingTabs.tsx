"use client";

import { useState } from "react";
import type { Post, User } from "@prisma/client";
import { PostCard } from "@/components/PostCard";
import { ProductCarousel } from "@/components/ProductCarousel";

type RankingPost = Post & { author: User; _count: { inquiries: number } };

const TABS = [
  { key: "realtime", label: "실시간" },
  { key: "weekly", label: "주간" },
] as const;

export function RankingTabs({
  realtime,
  weekly,
}: {
  realtime: RankingPost[];
  weekly: RankingPost[];
}) {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("realtime");
  const posts = tab === "realtime" ? realtime : weekly;

  return (
    <div>
      <div className="flex gap-2 sm:gap-3">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            aria-pressed={tab === key}
            className={`h-10 flex-1 rounded-full border text-[15px] transition-colors sm:h-12 sm:text-lg ${
              tab === key
                ? "border-point-600 bg-point-600 font-bold text-white"
                : "border-black/15 bg-white text-black/70 hover:border-point-600 hover:text-point-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5 sm:mt-7">
        {posts.length === 0 ? (
          <p className="rounded-2xl bg-neutral-100 px-4 py-12 text-center text-base text-black/60">
            최근 7일간 등록된 글이 없어요.
          </p>
        ) : (
          // 탭을 바꾸면 맨 앞 순위부터 다시 보이도록 key로 새로 그린다.
          <ProductCarousel key={tab}>
            {posts.map((post, i) => (
              <PostCard key={post.id} post={post} rank={i + 1} />
            ))}
          </ProductCarousel>
        )}
      </div>
    </div>
  );
}
