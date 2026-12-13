import Link from "next/link";
import type { Post, User } from "@prisma/client";
import { Badge } from "@/components/Badge";
import { FavoriteButton } from "@/components/FavoriteButton";
import {
  formatPrice,
  formatRelativeTime,
  POST_STATUS_LABEL,
  POST_STATUS_VARIANT,
  POST_TYPE_ICON,
  POST_TYPE_LABEL,
} from "@/lib/format";

const JOB_TYPES = new Set(["FIND_WORKER", "LOOKING_FOR_WORK"]);

export function PostCard({
  post,
  isFavorited,
}: {
  post: Post & { author: User };
  /** 전달하면(true/false) 찜 버튼이 카드 위에 겹쳐 보인다. 생략하면 버튼 자체가 렌더링되지 않는다. */
  isFavorited?: boolean;
}) {
  const basePath = JOB_TYPES.has(post.postType) ? "/jobs" : "/products";
  const href = `${basePath}/${post.id}`;

  return (
    <div className="relative">
      <Link
        href={href}
        className="group flex gap-3 border-b border-black/10 py-3 sm:flex-col sm:gap-0 sm:border-0 sm:py-0"
      >
        <div className="h-24 w-24 flex-shrink-0 overflow-hidden border border-black/10 bg-[#f5f2ec] transition-colors group-hover:border-point-600 sm:aspect-square sm:h-auto sm:w-full">
          {post.imageUrl ? (
            <img
              src={post.imageUrl}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-500 sm:group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-3xl sm:text-6xl">
              {POST_TYPE_ICON[post.postType]}
            </div>
          )}
        </div>
        <div className="flex min-w-0 flex-1 items-start justify-between gap-2 sm:flex-col sm:items-center sm:justify-start sm:gap-0 sm:px-1 sm:pt-4 sm:text-center">
          <div className="min-w-0">
            <p className="text-[13px] text-black/60">
              {post.author.name} · {POST_TYPE_LABEL[post.postType]}
              {post.category ? ` · ${post.category}` : ""}
            </p>
            <h3 className="mt-1 line-clamp-2 break-keep text-base font-bold leading-6 text-black/85 group-hover:underline sm:text-[17px]">
              {post.title}
            </h3>
            {/* 가격이 없는 글도 같은 줄 높이를 차지하게 해서, 한 줄에 놓인 카드들의 높이가 항상 통일되게 한다. */}
            <p className="mt-1 min-h-7 text-lg font-extrabold text-point-600 sm:text-xl">
              {post.price != null && (
                <>
                  {formatPrice(post.price)}
                  {post.unit && (
                    <span className="ml-1 text-[13px] font-normal text-black/60">/ {post.unit}</span>
                  )}
                </>
              )}
            </p>
            <p className="mt-0.5 text-[13px] text-black/55">
              {[post.region, formatRelativeTime(post.createdAt)].filter(Boolean).join(" · ")}
            </p>
          </div>
          <div className="shrink-0 sm:mt-2">
            <Badge variant={POST_STATUS_VARIANT[post.status]}>{POST_STATUS_LABEL[post.status]}</Badge>
          </div>
        </div>
      </Link>
      {isFavorited !== undefined && (
        // 모바일(가로 리스트형)에서는 96x96 썸네일 모서리에, sm 이상(세로 카드형)에서는
        // 전체 폭 사진의 우상단 모서리에 오도록 좌표를 breakpoint별로 다르게 둔다.
        <div className="absolute left-16 top-4 sm:left-auto sm:right-3 sm:top-3">
          <FavoriteButton postId={post.id} isFavorited={isFavorited} redirectTo={href} size="sm" />
        </div>
      )}
    </div>
  );
}
