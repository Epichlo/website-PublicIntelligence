import * as React from "react";
import { SiteFooter } from "@/components/site-footer";

type PageShellProps = {
  children: React.ReactNode;
  watermark?: string;
};

export function PageShell({ children, watermark }: PageShellProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-[#F4F4F4] selection:bg-[#8B2500] selection:text-[#F4F4F4]">
      {/* Background Faraday Mesh Grid */}
      <div className="pointer-events-none absolute inset-0 grid-faraday opacity-30" aria-hidden />

      {/* Optional Large Gothic Watermark */}
      {watermark && (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04] overflow-hidden"
          aria-hidden
        >
          <span
            className="font-gothic text-[24vw] leading-none whitespace-nowrap text-[#F4F4F4] select-none rotate-[-4deg] tracking-wider"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            {watermark}
          </span>
        </div>
      )}

      {/* Top Faraday Status Hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#43B89D]/40 to-transparent" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 sm:px-8 sm:py-20">
        <main>{children}</main>
        <SiteFooter />
      </div>
    </div>
  );
}

