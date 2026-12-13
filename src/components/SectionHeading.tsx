/** 홈 섹션 제목. PC에선 가운데 정렬하고 바로가기 링크는 오른쪽 끝에 둔다. */
export function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="relative flex items-end justify-between gap-4 sm:block sm:text-center">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight text-black/90 sm:text-[32px] sm:leading-tight">
          {title}
        </h2>
        {description && (
          <p className="mt-1 break-keep text-[15px] text-black/60 sm:mt-2 sm:text-base">{description}</p>
        )}
      </div>
      {action && (
        <div className="flex shrink-0 gap-4 text-[15px] font-medium text-point-700 sm:absolute sm:bottom-1 sm:right-0">
          {action}
        </div>
      )}
    </div>
  );
}
