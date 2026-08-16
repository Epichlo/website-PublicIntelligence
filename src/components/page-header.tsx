import * as React from "react";

type PageHeaderProps = {
  kicker: string;
  title: string;
  description?: string;
  latinSeal?: string;
};

export function PageHeader({ kicker, title, description, latinSeal }: PageHeaderProps) {
  return (
    <header className="border-b hairline-copper pb-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-terminal text-[0.68rem] uppercase tracking-[0.3em] text-[#43B89D]">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 bg-[#43B89D] copper-glow" />
          <span>{kicker}</span>
        </div>
        {latinSeal && <span className="text-[#8B2500] font-bold">{latinSeal}</span>}
      </div>

      <div className="space-y-3">
        <h1 className="font-gothic text-4xl sm:text-6xl font-normal tracking-wide text-[#F4F4F4] leading-[1.05]">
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

