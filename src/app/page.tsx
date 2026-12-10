import Link from "next/link";
import { HeroWard } from "@/components/landing/hero-ward";
import { DemoReel } from "@/components/landing/demo-reel";
import { SITE_VERSION } from "@/lib/version";
import { DoctrineManifesto } from "@/components/landing/doctrine-manifesto";
import { HonestyLedger } from "@/components/landing/honesty-ledger";
import { InvocationsConsole } from "@/components/landing/invocations-console";
import { NodeBinding } from "@/components/landing/node-binding";

const COLOPHON_LINKS = [
  { label: "Architecture", href: "/architecture" },
  { label: "System Status", href: "/status" },
  { label: "Playground", href: "/playground" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "GitHub Repository", href: "https://github.com/Epichlo/Public-Intelligence" },
];

export default function Home() {
  return (
    <main className="bg-black text-[#F4F4F4] min-h-screen selection:bg-[#8B2500] selection:text-[#F4F4F4]">
      {/* 1. The Hero Section: The Ward & Summoning Circle */}
      <HeroWard />

      {/* 1b. The demo video and the measured gateway overhead */}
      <DemoReel />

      {/* 2. The Manifesto: The Doctrine of Sovereignty */}
      <DoctrineManifesto />

      {/* 3. The Honesty Ledger: What Is NOT True Yet */}
      <HonestyLedger />

      {/* 4. The Invocation Terminal: the OpenAI-compatible endpoint */}
      <InvocationsConsole />

      {/* 5. The Binding: one command to summon a node onto your own hardware */}
      <NodeBinding />

      {/* 6. Colophon & Final Faraday Grounding */}
      <section className="relative border-t hairline-copper bg-black py-24 text-[#F4F4F4]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div className="font-terminal text-[0.68rem] uppercase tracking-[0.3em] text-[#43B89D]">
              FINIS // THE FINAL GROUNDING
            </div>
            <p className="mt-4 font-gothic text-3xl sm:text-5xl font-normal leading-tight text-[#F4F4F4]">
              Not a cloud. Not a marketplace.
              <br />
              <span className="text-[#8B2500]">You run both halves of the copper.</span>
            </p>
            <p className="mt-6 max-w-xl font-terminal text-xs sm:text-sm leading-relaxed text-[#808692]">
              Public Intelligence is an open-source, sovereign containment harness for local synthetic intelligence.
              Released under Apache-2.0 and finished at v{SITE_VERSION}. If every server farm collapses tomorrow, your node keeps thinking in the room.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l hairline-chalk pt-8 lg:pt-0 lg:pl-10">
            <ul className="flex flex-col gap-2 font-terminal text-xs">
              {COLOPHON_LINKS.map((link) => {
                const external = link.href.startsWith("http");
                return (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      className="snap-invert group flex items-center justify-between border-b hairline-chalk py-3 uppercase tracking-[0.2em] text-[#808692] hover:text-[#F4F4F4]"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden className="transition-none text-[#43B89D]">
                        [&rarr;]
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="font-terminal text-[0.62rem] uppercase tracking-[0.25em] text-[#808692]">
              PUBLIC INTELLIGENCE &bull; v{SITE_VERSION}{" "}&bull; FINAL RELEASE &bull; APACHE-2.0
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

