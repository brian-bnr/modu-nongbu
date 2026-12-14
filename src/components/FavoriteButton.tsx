import { toggleFavoriteAction } from "@/lib/actions/favorite";
import { HeartIcon } from "@/components/icons/NavIcons";

export function FavoriteButton({
  postId,
  isFavorited,
  redirectTo,
  size = "md",
  variant = "overlay",
}: {
  postId: string;
  isFavorited: boolean;
  redirectTo: string;
  size?: "sm" | "md";
  /** overlay: 사진 모서리에 놓는 흰 네모 버튼. inline: 흰 배경 위 본문용(테두리). */
  variant?: "overlay" | "inline";
}) {
  const dimension = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const iconSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const variantClass =
    variant === "overlay"
      ? "rounded-md bg-white text-black/75 shadow-sm hover:text-red-500"
      : "rounded-full border border-black/10 text-black/60 hover:border-red-300 hover:text-red-500 dark:border-white/10 dark:text-white/60";

  return (
    <form action={toggleFavoriteAction.bind(null, postId, redirectTo)}>
      <button
        type="submit"
        aria-label={isFavorited ? "찜 해제" : "찜하기"}
        className={`flex ${dimension} items-center justify-center transition ${variantClass} ${
          isFavorited ? "text-red-500" : ""
        }`}
      >
        <HeartIcon filled={isFavorited} className={iconSize} />
      </button>
    </form>
  );
}
