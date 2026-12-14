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
  "whitespace-nowrap rounded border border-black/15 px-1.5 py-0.5 text-xs leading-4 text-black/65";

export function PostCard({
  post,
  isFavorited,
  rank,
}: {
  post: Post & { author: User };
  /** 전달하면(true/false) 찜 버튼이 사진 위에 겹쳐 보인다. 생략하면 버튼 자체가 렌더링되지 않는다. */
  isFavorited?: boolean;
  /** 전달하면 사진 왼쪽 위에 순위가 붙는다. */
  rank?: number;
}) {
  const basePath = JOB_TYPES.has(post.postType) ? "/jobs" : "/products";
  const href = `${basePath}/${post.id}`;

  return (
    <div className="relative">
      <Link href={href} className="group block">
        <div className="relative aspect-square overflow-hidden rounded-md bg-[#f5f2ec]">
          {post.imageUrl ? (
            <img
              src={post.imageUrl}
              alt={post.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 sm:group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-5xl sm:text-7xl">
              {POST_TYPE_ICON[post.postType]}
            </div>
          )}
          {rank !== undefined && (
            <span
              className={`absolute left-2 top-2 flex h-7 min-w-7 items-center justify-center rounded text-sm font-bold text-white sm:left-3 sm:top-3 sm:h-9 sm:min-w-9 sm:text-base ${
                rank <= 3 ? "bg-point-600" : "bg-neutral-800"
              }`}
            >
              {rank}
            </span>
          )}
        </div>

        <p className="mt-3 truncate text-sm font-bold text-black/85">{post.author.name}</p>
        {/* 제목은 두 줄, 가격은 한 줄 높이를 항상 차지하게 해서 나란히 놓인 카드들의 줄이 맞게 한다. */}
        <h3 className="mt-0.5 line-clamp-2 min-h-11 break-keep text-[15px] leading-[22px] text-black/80 group-hover:underline sm:min-h-12 sm:text-base sm:leading-6">
          {post.title}
        </h3>
        <p className="mt-1 min-h-7 text-lg font-bold leading-7 text-black/90 sm:text-xl">
          {post.price != null && (
            <>
              {formatPrice(post.price)}
              {post.unit && <span className="ml-1 text-[13px] font-normal text-black/60">/ {post.unit}</span>}
            </>
          )}
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1">
          <Badge variant={POST_STATUS_VARIANT[post.status]}>{POST_STATUS_LABEL[post.status]}</Badge>
          <span className={TAG_CLASS}>{POST_TYPE_LABEL[post.postType]}</span>
          {post.category && <span className={TAG_CLASS}>{post.category}</span>}
        </div>
        <p className="mt-2 text-[13px] leading-5 text-black/60">
          {[post.region, formatRelativeTime(post.createdAt)].filter(Boolean).join(" · ")}
        </p>
      </Link>
      {isFavorited !== undefined && (
        // 사진과 같은 정사각 칸을 겹쳐 놓고 그 오른쪽 아래에 버튼을 둔다. 빈 곳은 아래 링크로 눌린다.
        <div className="pointer-events-none absolute inset-x-0 top-0 flex aspect-square items-end justify-end p-2 sm:p-3">
          <div className="pointer-events-auto">
            <FavoriteButton postId={post.id} isFavorited={isFavorited} redirectTo={href} />
          </div>
        </div>
      )}
    </div>
  );
}

/** 상품 카드를 늘어놓는 격자. 모바일 2칸, 태블릿 3칸, PC 4칸. */
export const POST_GRID_CLASS =
  "grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4";
