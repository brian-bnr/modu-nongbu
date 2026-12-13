"use client";

import { useState } from "react";
import type { Post, User } from "@prisma/client";
import { PostCard } from "@/components/PostCard";

type RankingPost = Post & { author: User; _count: { inquiries: number } };

const RANK_BADGE_COLOR = ["bg-point-600", "bg-point-600", "bg-point-600"];

export function RankingTabs({
  realtime,
  weekly,
}: {
  realtime: RankingPost[];
  weekly: RankingPost[];
}) {
  const [tab, setTab] = useState<"realtime" | "weekly">("realtime");
  const posts = tab === "realtime" ? realtime : weekly;

  return (
    <div>
      <div className="flex sm:justify-center">
        <button
          type="button"
          onClick={() => setTab("realtime")}
          className={`w-28 border py-2 text-[15px] font-bold transition-colors ${
            tab === "realtime"
              ? "border-point-600 bg-point-600 text-white"
              : "border-black/15 bg-white text-black/65 hover:bg-point-50"
          }`}
        >
          실시간
        </button>
        <button
          type="button"
          onClick={() => setTab("weekly")}
          className={`w-28 border py-2 text-[15px] font-bold transition-colors ${
            tab === "weekly"
              ? "border-point-600 bg-point-600 text-white"
              : "border-black/15 bg-white text-black/65 hover:bg-point-50"
          }`}
        >
          주간
        </button>
      </div>

      {posts.length === 0 ? (
        <p className="mt-6 text-base text-black/60 sm:text-center">
          최근 7일간 등록된 글이 없어요.
        </p>
      ) : (
        <div className="mt-2 grid grid-cols-1 sm:mt-7 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4">
          {posts.map((post, i) => (
            <div key={post.id} className="relative">
              <span
                className={`absolute left-0 top-3 z-10 sm:top-0 flex h-7 w-7 items-center justify-center text-sm sm:h-10 sm:w-10 sm:text-base font-bold text-white ${
                  RANK_BADGE_COLOR[i] ?? "bg-neutral-600"
                }`}
              >
                {i + 1}
              </span>
              <PostCard post={post} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
