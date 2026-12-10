"use client";

import Link from "next/link";

export function HeroWard() {
  return (
    <section className="relative min-h-[82vh] w-full overflow-hidden bg-black text-[#F4F4F4] select-none flex flex-col justify-between border-b hairline-copper">
      {/* 19th Century Esoteric Blackletter Watermark */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.05]"
        aria-hidden
      >
        <span
          className="font-gothic text-[18vw] leading-none whitespace-nowrap text-[#F4F4F4] select-none rotate-[-3deg] tracking-widest"
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          Custodia Silicii
        </span>
      </div>

      {/* Faraday Wire Mesh Background Grid */}
      <div className="pointer-events-none absolute inset-0 grid-faraday opacity-35" aria-hidden />

      {/* Top Banner Status Bar */}
      <div className="relative z-30 mx-auto flex w-full max-w-7xl items-center justify-between border-b hairline-chalk px-6 py-4 font-terminal text-[0.68rem] tracking-[0.25em] text-[#808692]">
        <div className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 bg-[#43B89D] copper-glow" />
          <span className="text-[#F4F4F4]">
            RELEASE: V1.1.0 // FINISHED // OPEN SOURCE
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <span>GATEWAY OVERHEAD: ~15 MS TO FIRST TOKEN</span>
          <span>TESTS: ~3,400 ON 3 OSES</span>
        </div>
      </div>

      {/* Main Quote & Manifesto Centerpiece */}
      <div className="relative z-30 mx-auto flex max-w-5xl flex-col items-center justify-center px-6 py-16 text-center">
        {/* Badge */}
        <div className="inline-block border hairline-copper bg-[#050608]/90 px-4 py-1.5 font-terminal text-[0.68rem] uppercase tracking-[0.35em] text-[#43B89D] mb-8">
          PHYSICAL CUSTODY &bull; OPENAI-COMPATIBLE &bull; SOVEREIGN SILICON
        </div>

        {/* Main Gothic Title */}
        <h1 className="font-gothic text-5xl sm:text-7xl md:text-8xl font-normal tracking-wide text-[#F4F4F4] leading-[0.95] max-w-4xl">
          The Compute Stays in the Room.
        </h1>

        {/* The Quote */}
        <div className="mt-8 mx-auto max-w-2xl font-terminal text-sm sm:text-base leading-relaxed text-[#808692]">
          <p>
            Artificial intelligence should not require surrendering context, prompts, and model weights to corporate landlords.
            <span className="text-[#F4F4F4] block mt-2">
              Public Intelligence puts one OpenAI-compatible endpoint in front of the machines you own. Each
              machine connects out to your Scheduler and serves models from its own disk, so nothing has to
              reach in.
            </span>
          </p>
        </div>

        {/* CTA Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 font-terminal text-xs">
          <a
            href="#demo"
            className="snap-invert inline-flex h-11 items-center gap-3 border-2 border-[#43B89D] bg-black px-6 uppercase tracking-[0.22em] text-[#43B89D] font-bold hover:bg-[#43B89D] hover:text-black transition-none"
          >
            Watch the Demo &darr;
          </a>
          <a
            href="#doctrine"
            className="snap-invert inline-flex h-11 items-center gap-3 border hairline-chalk bg-black px-6 uppercase tracking-[0.22em] text-[#F4F4F4] hover:bg-[#F4F4F4] hover:text-black transition-none"
          >
            System Invariants &darr;
          </a>
          <a
            href="#honesty-ledger"
            className="snap-invert inline-flex h-11 items-center gap-3 border hairline-rust bg-black px-6 uppercase tracking-[0.22em] text-[#8B2500] hover:bg-[#8B2500] hover:text-[#F4F4F4] transition-none"
          >
            Known Limits [Audit]
          </a>
          <a
            href="#hosting-guide"
            className="snap-invert inline-flex h-11 items-center gap-3 border hairline-copper bg-black px-6 uppercase tracking-[0.22em] text-[#43B89D] hover:bg-[#43B89D] hover:text-black transition-none"
          >
            Hosting Guide &darr;
          </a>
        </div>
      </div>

      {/* Bottom Technical Grid Strip */}
      <div className="relative z-30 mx-auto grid w-full max-w-7xl grid-cols-2 md:grid-cols-4 border-t hairline-chalk font-terminal text-[0.62rem] uppercase tracking-[0.2em] text-[#808692]">
        <div className="border-r hairline-chalk p-4">
          <div className="text-[#F4F4F4]">PROTOCOL</div>
          <div className="text-[#43B89D] mt-1">OPENAI COMPATIBLE / RS256</div>
        </div>
        <div className="border-r hairline-chalk p-4">
          <div className="text-[#F4F4F4]">TOPOLOGY</div>
          <div className="text-[#43B89D] mt-1">ZENOH / AES-256-GCM ENVELOPES</div>
        </div>
        <div className="border-r hairline-chalk p-4">
          <div className="text-[#F4F4F4]">STORAGE</div>
          <div className="text-[#43B89D] mt-1">SQLITE / SURVIVES RESTART</div>
        </div>
        <div className="p-4">
          <div className="text-[#F4F4F4]">LICENSE</div>
          <div className="text-[#8B2500] mt-1">APACHE-2.0 / SOVEREIGN</div>
        </div>
      </div>
    </section>
  );
}
