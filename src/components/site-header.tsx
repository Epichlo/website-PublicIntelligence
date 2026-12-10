"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { siteNavigation } from "@/components/site-navigation";
import { SITE_VERSION } from "@/lib/version";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b hairline-copper bg-black/95 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto flex min-h-14 w-full max-w-7xl flex-col gap-3 px-6 py-3 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="inline-flex items-center gap-3 font-terminal text-xs uppercase tracking-[0.25em] text-[#F4F4F4] group">
          <Logo className="w-5 h-5 text-[#43B89D]" showText={false} />
          <span className="font-gothic text-lg sm:text-xl font-normal tracking-wider text-[#F4F4F4] group-hover:text-[#43B89D]">
            Public Intelligence
          </span>
          <span className="hidden sm:inline-block border border-[#8B2500] px-1.5 py-0.2 text-[0.55rem] text-[#8B2500] tracking-[0.2em]">
            v{SITE_VERSION}
          </span>
        </Link>
        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap gap-x-5 gap-y-2 font-terminal text-xs uppercase tracking-[0.18em] text-[#808692]"
        >
          {siteNavigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`snap-invert px-2 py-1 transition-none ${
                  isActive ? "bg-[#43B89D] text-black font-bold" : "hover:bg-[#F4F4F4] hover:text-black"
                }`}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

