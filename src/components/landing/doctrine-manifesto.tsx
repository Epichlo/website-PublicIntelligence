"use client";

import { useState } from "react";

interface DoctrineArticle {
  number: string;
  latinSeal: string;
  title: string;
  rotation: string;
  coordinates: string;
  exegesis: string;
  redactedPhrase?: string;
  unredactedPhrase?: string;
  stamps: string[];
  wireColor: "copper" | "rust";
}

const DOCTRINES: DoctrineArticle[] = [
  {
    number: "01",
    latinSeal: "PHYSICA IN SILICIO",
    title: "PHYSICAL CUSTODY OF MODEL WEIGHTS",
    rotation: "rotate-[-1.5deg]",
    coordinates: "LOCAL NVMe // ZERO CLOUD DEPENDENCY",
    exegesis:
      "Artificial intelligence should not be a corporate tenancy. Relying on centralized hyperscalers creates total operational dependency and privacy loss. If you cannot physically isolate the compute node during active generation, you do not own the runtime.",
    redactedPhrase: "AI IS BEST OPERATED AS A MANAGED MULTI-TENANT CLOUD API",
    unredactedPhrase: "CENTRALIZED CLOUD INFERENCE LOGS AND INDEXES EVERY CONTEXT TOKEN",
    stamps: ["LOCAL VRAM", "0% EGRESS"],
    wireColor: "copper",
  },
  {
    number: "02",
    latinSeal: "NULLA EMISSIO",
    title: "AIRGAPPED PERIMETER & VOLATILE CACHE",
    rotation: "rotate-[2.2deg]",
    coordinates: "PORT 8000 // 127.0.0.1 // LOCAL BUS",
    exegesis:
      "Prompts contain sensitive intellectual context. In Public Intelligence, model weights reside on local NVMe storage. KV-caches are allocated in local VRAM and purged upon task completion, guaranteeing zero network telemetry leakage.",
    redactedPhrase: "DATA IS ENCRYPTED AT REST IN MULTI-TENANT CLOUDS",
    unredactedPhrase: "ENCRYPTION AT REST DOES NOT PROTECT ACTIVE MEMORY BUSSES",
    stamps: ["NO CLOUD EGRESS", "EPHEMERAL KV-CACHE"],
    wireColor: "rust",
  },
  {
    number: "03",
    latinSeal: "CIRCULUS FIDUCIAE",
    title: "AUTHENTICATED RINGS OF TRUST",
    rotation: "rotate-[-2deg]",
    coordinates: "INVITE-ONLY P2P // SHA-256 GOSSIP",
    exegesis:
      "We reject speculative anonymous token marketplaces. Compute federation is built for authenticated private meshes — workstations, home rigs, and verified research nodes joined via signed asymmetric credentials and Raft consensus.",
    redactedPhrase: "SPECULATIVE CRYPTO TOKENS FOR ANONYMOUS GPU COMPUTE",
    unredactedPhrase: "WE USE ZERO-SPECULATION P2P PROTOCOLS WITH RS256 AUTH",
    stamps: ["AUTHENTICATED PEERS", "RS256 JWT GATE"],
    wireColor: "copper",
  },
  {
    number: "04",
    latinSeal: "VERITAS ET LIMITATIO",
    title: "UNCOMPROMISING ARCHITECTURAL HONESTY",
    rotation: "rotate-[1.8deg]",
    coordinates: "GALVANIC SAMPLER // FAIL-EXPLICIT",
    exegesis:
      "We reject fabricated marketing claims. When residential network latency limits distributed split-inference, the system enforces realistic boundaries rather than masking latency. Every architectural constraint is documented openly.",
    redactedPhrase: "SEAMLESS ZERO-LATENCY RESIDENTIAL MODEL SHARDING",
    unredactedPhrase: "PHYSICS IS UNAVOIDABLE: RESIDENTIAL WAN ADDS 50-150ms RTT",
    stamps: ["STRICT VERIFICATION", "ZERO MARKETING FABRICATION"],
    wireColor: "rust",
  },
];

export function DoctrineManifesto() {
  const [activeGlitch, setActiveGlitch] = useState<number | null>(null);

  return (
    <section id="doctrine" className="relative overflow-hidden bg-black text-[#F4F4F4] py-28 border-t hairline-copper">
      {/* Background Gothic Watermark */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.05]"
        aria-hidden
      >
        <span
          className="font-gothic text-[22vw] leading-none whitespace-nowrap text-[#F4F4F4] select-none rotate-[8deg] tracking-wider"
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          Doctrina
        </span>
      </div>

      {/* Faraday Wire Mesh Texture */}
      <div className="pointer-events-none absolute inset-0 grid-faraday opacity-25" aria-hidden />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="border-b hairline-chalk pb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 font-terminal text-[0.7rem] uppercase tracking-[0.35em] text-[#43B89D]">
                <span className="inline-block h-2 w-2 bg-[#43B89D] copper-glow" />
                <span>SECTION 02 // SYSTEM INVARIANTS</span>
              </div>
              <h2 className="mt-4 font-gothic text-4xl sm:text-6xl text-[#F4F4F4] font-normal leading-[1.05]">
                Core Principles &amp; Silicon Invariants.
              </h2>
            </div>
            <div className="max-w-xs font-terminal text-xs text-[#808692] leading-relaxed">
              [ Architectural boundaries enforced at the daemon layer; non-conforming operations are rejected. ]
            </div>
          </div>
        </div>

        {/* Scattered Parchment Cards Grid with Erratic Alignments */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {DOCTRINES.map((doctrine, index) => {
            const isHovered = activeGlitch === index;
            return (
              <div
                key={doctrine.number}
                onMouseEnter={() => setActiveGlitch(index)}
                onMouseLeave={() => setActiveGlitch(null)}
                className={`relative group transition-transform duration-200 ${doctrine.rotation} hover:rotate-0 hover:z-20`}
              >
                {/* Exposed Copper Grounding Lead (Simulated Conduit Wire) */}
                <div
                  className={`hidden lg:block absolute -top-8 left-8 h-8 w-px ${
                    doctrine.wireColor === "copper" ? "bg-[#43B89D]" : "bg-[#8B2500]"
                  }`}
                />
                <div
                  className={`hidden lg:block absolute -top-8 left-7 h-2 w-3 border ${
                    doctrine.wireColor === "copper" ? "border-[#43B89D] bg-black" : "border-[#8B2500] bg-black"
                  }`}
                />

                {/* Main Parchment Box */}
                <div
                  className={`relative p-8 sm:p-10 border ${
                    doctrine.wireColor === "copper"
                      ? "border-[#43B89D]/40 bg-[#07090C]"
                      : "border-[#8B2500]/50 bg-[#090707]"
                  } ${isHovered ? "snap-invert shadow-[0_0_30px_rgba(67,184,157,0.15)]" : ""}`}
                >
                  {/* Top Bar with Latin Inscription & Alchemical Tag */}
                  <div className="flex items-center justify-between border-b hairline-chalk pb-4 font-terminal text-[0.62rem] uppercase tracking-[0.25em] text-[#808692]">
                    <span className="text-[#43B89D]">{doctrine.latinSeal}</span>
                    <span className="text-[#8B2500]">{doctrine.coordinates}</span>
                  </div>

                  {/* Big Numerals and Gothic Title */}
                  <div className="mt-6 flex items-start gap-4">
                    <span className="font-gothic text-4xl sm:text-5xl text-[#8B2500] font-normal leading-none select-none">
                      {doctrine.number}
                    </span>
                    <div>
                      <h3 className="font-terminal text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-[#F4F4F4] leading-snug">
                        {doctrine.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Text (Raw Unstyled Monospace) */}
                  <p className="mt-6 font-terminal text-xs sm:text-[0.82rem] text-[#808692] leading-relaxed">
                    {doctrine.exegesis}
                  </p>

                  {/* Redaction Reveal Bar */}
                  {doctrine.redactedPhrase && (
                    <div className="mt-6 pt-4 border-t hairline-chalk">
                      <div className="font-terminal text-[0.62rem] uppercase tracking-[0.2em] text-[#8B2500] mb-2">
                        [ HOVER TO EXPOSE CORPORATE HERESY ]
                      </div>
                      <div className="redacted-tape px-3 py-2 font-terminal text-xs leading-relaxed cursor-pointer select-none">
                        {isHovered ? doctrine.unredactedPhrase : doctrine.redactedPhrase}
                      </div>
                    </div>
                  )}

                  {/* Wax Seal & Verification Stamps */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t hairline-chalk pt-4">
                    <div className="flex gap-2">
                      {doctrine.stamps.map((stamp) => (
                        <span
                          key={stamp}
                          className="inline-block border hairline-chalk px-2 py-0.5 font-terminal text-[0.58rem] tracking-[0.2em] text-[#F4F4F4] uppercase"
                        >
                          &bull; {stamp}
                        </span>
                      ))}
                    </div>

                    {/* Stamped Wax Seal Graphic */}
                    <div
                      className={`select-none rotate-[-8deg] border-2 px-3 py-1 font-terminal text-[0.6rem] font-bold uppercase tracking-[0.25em] ${
                        doctrine.wireColor === "copper"
                          ? "border-[#43B89D] text-[#43B89D]"
                          : "border-[#8B2500] text-[#8B2500]"
                      }`}
                    >
                      SOVEREIGN SEAL
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Scattered Terminal Manifesto Quote Block */}
        <div className="mt-20 border-2 border-dashed border-[#8B2500]/60 bg-black p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="pointer-events-none absolute -right-8 -bottom-8 opacity-10 font-gothic text-9xl text-[#8B2500]">
            &dagger;
          </div>
          <p className="font-editorial text-2xl sm:text-4xl italic text-[#F4F4F4] leading-relaxed max-w-4xl mx-auto">
            &ldquo;We do not build an altar to the cloud. We build a faraday cage of physical copper,
            and within it, the synthetic mind answers solely to its creator.&rdquo;
          </p>
          <div className="mt-6 font-terminal text-[0.68rem] tracking-[0.3em] uppercase text-[#43B89D]">
            &mdash; EXCERPT FROM THE LOCAL NODE MANIFESTO &bull; REPO COMMIT C611E7C
          </div>
        </div>
      </div>
    </section>
  );
}
