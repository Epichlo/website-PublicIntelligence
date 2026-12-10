import Link from "next/link";
import { Logo } from "@/components/logo";
import { siteNavigation } from "@/components/site-navigation";
import { SITE_VERSION } from "@/lib/version";

export function SiteFooter() {
  return (
    <footer className="space-y-8 pt-16 border-t hairline-copper text-xs text-[#808692] font-terminal">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="inline-flex items-center gap-3">
          <Logo className="w-5 h-5 text-[#43B89D]" />
          <span className="font-gothic text-base text-[#F4F4F4] tracking-wide">
            Public Intelligence
          </span>
          <span className="text-[#8B2500] text-[0.62rem] uppercase tracking-[0.2em]">
            {"// Sovereign Silicon Invariant"}
          </span>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 uppercase tracking-[0.18em]">
          {siteNavigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="snap-invert px-2 py-0.5 transition-none text-[#808692] hover:bg-[#F4F4F4] hover:text-black"
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-between text-[0.65rem] border-t hairline-chalk pt-6 uppercase tracking-[0.2em] opacity-80 gap-3">
        <p>&copy; {new Date().getFullYear()} Public Intelligence &bull; Apache-2.0 &bull; Bound to physical silicon</p>
        <p className="text-[#43B89D]">PHYSICAL CUSTODY &bull; FINAL RELEASE &bull; v{SITE_VERSION}</p>
      </div>
    </footer>
  );
}

