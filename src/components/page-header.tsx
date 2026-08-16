import * as React from "react";

type PageHeaderProps = {
  kicker: string;
  title: string;
  description?: string;
  badge?: string;
  latinSeal?: string;
};

export function PageHeader({ kicker, title, description, badge, latinSeal }: PageHeaderProps) {
  const displayBadge = badge || latinSeal;
  return (
    <header className="border-b hairline-copper pb-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#43B89D]">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 bg-[#43B89D] copper-glow" />
          <span>{kicker}</span>
        </div>
        {displayBadge && (
          <span className="border border-[#8B2500]/60 px-2 py-0.5 text-[0.65rem] text-[#8B2500] font-bold">
            {displayBadge}
          </span>
        )}
      </div>

      <div className="space-y-3">
        <h1 className="font-gothic text-3xl sm:text-5xl font-normal tracking-wide text-[#F4F4F4] leading-[1.1]">
          {title}
        </h1>
        {description && (
          <p className="max-w-3xl font-terminal text-xs sm:text-sm leading-relaxed text-[#808692]">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}


