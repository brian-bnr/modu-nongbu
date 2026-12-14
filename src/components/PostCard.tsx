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

const TAG_CLASS =
  "whitespace-nowrap rounded border border-black/20 px-1.5 py-0.5 text-xs leading-4 text-black/70";

export function PostCard({
  post,
  isFavorited,
  rank,
}: {
  post: Post & { author: User };
  /** 전달하면(true/false) 찜 버튼이 카드 위에 겹쳐 보인다. 생략하면 버튼 자체가 렌더링되지 않는다. */
  isFavorited?: boolean;
  /** 전달하면 사진 왼쪽 아래에 순위가 붙는다. */
  rank?: number;
}) {
  const basePath = JOB_TYPES.has(post.postType) ? "/jobs" : "/products";
  const href = `${basePath}/${post.id}`;

  return (
    <div className="relative">
      <Link href={href} className="group block">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-black/10 bg-[#f5f2ec]">
          {post.imageUrl ? (
            <img
              src={post.imageUrl}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-500 sm:group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-5xl sm:text-7xl">
              {POST_TYPE_ICON[post.postType]}
            </div>
          )}
          {rank !== undefined && (
            <span
              className={`absolute bottom-0 left-0 flex h-9 w-9 items-center justify-center rounded-tr-xl text-base font-bold text-white sm:h-12 sm:w-12 sm:text-xl ${
                rank <= 3 ? "bg-point-600" : "bg-neutral-800"
              }`}
            >
              {rank}
            </span>
          )}
        </div>

        {/* 제목은 두 줄, 가격은 한 줄 높이를 항상 차지하게 해서 나란히 놓인 카드들의 줄이 맞게 한다. */}
        <h3 className="mt-3 line-clamp-2 min-h-11 break-keep text-[15px] font-medium leading-[22px] text-black/85 group-hover:underline sm:mt-4 sm:min-h-[52px] sm:text-lg sm:leading-[26px]">
          {post.title}
        </h3>
        <p className="mt-1.5 min-h-7 text-lg font-bold leading-7 text-black/90 sm:mt-2 sm:min-h-8 sm:text-[22px] sm:leading-8">
          {post.price != null && (
            <>
              {formatPrice(post.price)}
              {post.unit && (
                <span className="ml-1 text-[13px] font-normal text-black/60 sm:text-sm">/ {post.unit}</span>
              )}
            </>
          )}
        </p>
        <div className="mt-2 flex flex-wrap gap-1">
          <Badge variant={POST_STATUS_VARIANT[post.status]}>{POST_STATUS_LABEL[post.status]}</Badge>
          <span className={TAG_CLASS}>{POST_TYPE_LABEL[post.postType]}</span>
          {post.category && <span className={TAG_CLASS}>{post.category}</span>}
        </div>
        <p className="mt-2 break-keep text-[13px] leading-5 text-black/60">
          {[post.author.name, post.region, formatRelativeTime(post.createdAt)].filter(Boolean).join(" · ")}
        </p>
      </Link>
      {isFavorited !== undefined && (
        <div className="absolute right-2.5 top-2.5 sm:right-3 sm:top-3">
          <FavoriteButton postId={post.id} isFavorited={isFavorited} redirectTo={href} size="sm" />
        </div>
      )}
    </div>
  );
}
