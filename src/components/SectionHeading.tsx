import Link from "next/link";
import { ChevronRightIcon } from "@/components/icons/NavIcons";

/** 홈 섹션 제목. 왼쪽에 큰 제목과 짧은 설명을 나란히, 오른쪽 끝에 바로가기 버튼을 둔다. */
export function SectionHeading({
  title,
  description,
  links = [],
}: {
  title: string;
  description?: string;
  links?: { href: string; label: string }[];
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0 sm:flex sm:flex-wrap sm:items-baseline sm:gap-x-5">
        <h2 className="text-[22px] font-bold tracking-tight text-black/90 sm:text-4xl">{title}</h2>
        {description && (
          <p className="mt-1 break-keep text-sm text-black/65 sm:mt-0 sm:text-xl">{description}</p>
        )}
      </div>
      {links.length > 0 && (
        <div className="flex shrink-0 gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex h-9 items-center gap-1 rounded-lg border border-black/20 bg-white pl-3 pr-2 text-[13px] font-medium text-black/80 transition-colors hover:border-point-600 hover:text-point-700 sm:h-11 sm:gap-2 sm:pl-4 sm:pr-3 sm:text-base"
            >
              {link.label}
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
