import Link from "next/link";
import { ChevronRightIcon } from "@/components/icons/NavIcons";

export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div>
      <h2 className="text-[22px] font-bold tracking-tight text-black/90 sm:text-[30px] sm:leading-tight">{title}</h2>
      {description && <p className="mt-1 break-keep text-sm text-black/65 sm:mt-2 sm:text-lg">{description}</p>}
    </div>
  );
}

/** 섹션 맨 아래 가운데에 놓는 넓은 바로가기 버튼. */
export function MoreLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div className="mt-7 flex justify-center gap-3 sm:mt-12">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="flex h-12 w-full max-w-xs items-center justify-center gap-1.5 rounded-md border border-black/25 bg-white text-[15px] font-medium text-black/80 transition-colors hover:border-black/60 sm:h-14 sm:max-w-sm sm:text-base"
        >
          {link.label}
          <ChevronRightIcon className="h-4 w-4" />
        </Link>
      ))}
    </div>
  );
}
