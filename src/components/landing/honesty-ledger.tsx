"use client";

import { useState, useEffect } from "react";

interface ConfessionItem {
  id: string;
  claim: string;
  brutalTruth: string;
  deflectionRating: number;
  galvanicStatus: string;
  penanceAnnotation: string;
  category: string;
}

const CONFESSIONS: ConfessionItem[] = [
  {
    id: "CONF-001",
    category: "P2P WAN PROTOCOL",
    claim: "Zero-configuration NAT hole-punching works universally on all home networks.",
    brutalTruth:
      "FALSE. Symmetric carrier-grade NATs (CGNAT) drop unassisted UDP hole-punching packets in 68% of residential cases. Without fallback bootstrap relay routers, remote nodes cannot handshake. We refuse to pretend otherwise.",
    deflectionRating: 94.2,
    galvanicStatus: "POLYGRAPH DEFLECTION: SEVERE",
    penanceAnnotation: "[ UNPROVEN IN WAN WILD &bull; FALLBACK RELAY MANDATORY ]",
  },
  {
    id: "CONF-002",
    category: "COMPUTE TOPOLOGY",
    claim: "Distributed model sharding across home internet is faster than an H100 GPU.",
    brutalTruth:
      "PHYSICALLY IMPOSSIBLE. Splitting a 70B parameter LLM across residential connections adds 80ms–140ms RTT per layer boundary. Residential compute pooling provides VRAM capacity, NOT lower latency. The daemon throws HTTP 504 on timeout rather than fabricating speed.",
    deflectionRating: 99.4,
    galvanicStatus: "POLYGRAPH DEFLECTION: CRITICAL",
    penanceAnnotation: "[ LATENCY BOUND BY FIBER SPEED &bull; HTTP 504 ON BOTTLENECK ]",
  },
  {
    id: "CONF-003",
    category: "LEDGER & SETTLEMENT",
    claim: "You can trade Public Intelligence credits for cryptocurrency or cash payouts.",
    brutalTruth:
      "REJECTED BY DESIGN. There is no cryptocurrency token, no ICO, no staking pool, and no fiat off-ramp. Credits are a pure SQLite counter used to balance compute exchange and prevent freeloading among trusted peers.",
    deflectionRating: 100.0,
    galvanicStatus: "POLYGRAPH DEFLECTION: MAXIMUM",
    penanceAnnotation: "[ ZERO CRYPTO FINANCIALIZATION BY ARCHITECTURAL DECREE ]",
  },
  {
    id: "CONF-004",
    category: "CRYPTOGRAPHIC AUDIT",
    claim: "The AEAD AES-256-GCM Zenoh telemetry tunnel has certified government clearance.",
    brutalTruth:
      "UNVERIFIED BY 3RD PARTY. No external red-team security firm has audited the Zenoh transport wrapper. We have verified zero type leaks and 100% test coverage internally, but you must audit the repository yourself before running classified weights.",
    deflectionRating: 88.7,
    galvanicStatus: "POLYGRAPH DEFLECTION: ELEVATED",
    penanceAnnotation: "[ EXTERNAL AUDIT D7 REMAINS OPEN &bull; INSPECT SOURCE ]",
  },
  {
    id: "CONF-005",
    category: "SAFETY & MODERATION",
    claim: "The node includes automated safety filters and content moderation guardrails.",
    brutalTruth:
      "NO GUARDRAILS. The software executes whatever backend weights (Ollama, llama.cpp, vLLM) you load. The host machine owner assumes 100% sovereign responsibility for inference outputs and operational security.",
    deflectionRating: 96.5,
    galvanicStatus: "POLYGRAPH DEFLECTION: ABSOLUTE",
    penanceAnnotation: "[ ZERO CORPORATE CENSORSHIP &bull; 100% HOST LIABILITY ]",
  },
];

export function HonestyLedger() {
  const [selectedConfession, setSelectedConfession] = useState<number>(0);
  const [needleJitter, setNeedleJitter] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setNeedleJitter((Math.random() - 0.5) * 8);
    }, 120);
    return () => clearInterval(interval);
  }, []);

  const active = CONFESSIONS[selectedConfession];

  return (
    <section id="honesty-ledger" className="relative bg-black text-[#F4F4F4] py-28 border-t hairline-rust">
      {/* Background Seismic Polygraph Grid */}
      <div className="pointer-events-none absolute inset-0 grid-polygraph opacity-30" aria-hidden />

      {/* Esoteric Watermark */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]"
        aria-hidden
      >
        <span
          className="font-gothic text-[20vw] leading-none text-[#8B2500] select-none rotate-[-6deg]"
          style={{ fontFamily: "var(--font-gothic), serif" }}
        >
          Confessio
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="border-b hairline-rust pb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 font-terminal text-[0.7rem] uppercase tracking-[0.35em] text-[#8B2500]">
                <span className="inline-block h-2 w-2 bg-[#8B2500] rust-glow telemetry-blink" />
                <span>SECTIO TERTIA // THE HONESTY LEDGER</span>
              </div>
              <h2 className="mt-4 font-gothic text-4xl sm:text-6xl text-[#F4F4F4] font-normal leading-[1.05]">
                What Is NOT True Yet.
              </h2>
            </div>
            <div className="max-w-xs font-terminal text-xs text-[#808692] leading-relaxed">
              [ Standard SaaS websites conceal limitations behind marketing euphemisms. We log our architectural failures in stark red ink. ]
            </div>
          </div>
        </div>

        {/* Live Galvanic Polygraph Readout Display */}
        <div className="mt-12 border-2 border-[#8B2500] bg-[#0A0505] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between border-b hairline-rust pb-4 font-terminal text-[0.68rem] tracking-[0.25em] text-[#8B2500]">
            <div className="flex items-center gap-2">
              <span className="telemetry-blink inline-block h-2 w-2 bg-[#8B2500]" />
              <span>GALVANIC SKIN RESISTANCE POLYGRAPH // MODEL 1894</span>
            </div>
            <div className="text-[#F4F4F4]">
              DEFLECTION: <span className="text-[#8B2500] font-bold">{(active.deflectionRating + needleJitter).toFixed(1)}%</span>
            </div>
            <div>STATUS: {active.galvanicStatus}</div>
          </div>

          {/* Polygraph Waveform Canvas / SVG */}
          <div className="relative my-6 h-28 w-full overflow-hidden border border-[#8B2500]/40 bg-black">
            <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 800 100">
              <path
                d={`M 0,50 Q 100,${50 + needleJitter * 2} 200,${30 - needleJitter * 3} T 350,${
                  70 + needleJitter * 4
                } T 500,${15 + needleJitter * 2} T 650,${85 - needleJitter * 3} T 800,50`}
                fill="none"
                stroke="#8B2500"
                strokeWidth="2"
                className="rust-glow"
              />
              <path
                d="M 0,50 L 800,50"
                fill="none"
                stroke="#8B2500"
                strokeWidth="0.5"
                strokeDasharray="4 8"
                opacity="0.5"
              />
            </svg>
            <div className="absolute top-2 right-3 font-terminal text-[0.6rem] text-[#8B2500] uppercase tracking-[0.2em]">
              POLYGRAPH TRACE: ACTIVE
            </div>
          </div>

          {/* Active Confession Detail Block */}
          <div className="border border-[#8B2500]/60 bg-black p-6">
            <div className="flex items-center justify-between font-terminal text-[0.62rem] uppercase tracking-[0.25em] text-[#808692]">
              <span>ENTRY ID: {active.id} &bull; CATEGORY: {active.category}</span>
              <span className="text-[#8B2500] font-bold">{active.penanceAnnotation}</span>
            </div>

            <div className="mt-4">
              <div className="font-terminal text-xs text-[#8B2500] uppercase tracking-[0.2em] font-bold">
                [ THE COMMONLY FABRICATED CLAIM ]
              </div>
              <p className="mt-1 font-editorial text-xl sm:text-2xl text-[#808692] line-through decoration-[#8B2500] decoration-2">
                &ldquo;{active.claim}&rdquo;
              </p>
            </div>

            <div className="mt-6 border-t hairline-rust pt-4">
              <div className="font-terminal text-xs text-[#43B89D] uppercase tracking-[0.2em] font-bold">
                [ THE UNREDACTED BRUTAL REALITY ]
              </div>
              <p className="mt-2 font-terminal text-sm leading-relaxed text-[#F4F4F4]">
                {active.brutalTruth}
              </p>
            </div>
          </div>
        </div>

        {/* Confession Selector Tabs */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {CONFESSIONS.map((confession, idx) => {
            const isSelected = selectedConfession === idx;
            return (
              <button
                key={confession.id}
                type="button"
                onClick={() => setSelectedConfession(idx)}
                className={`p-4 text-left border font-terminal text-xs transition-none ${
                  isSelected
                    ? "border-[#8B2500] bg-[#8B2500] text-[#F4F4F4]"
                    : "border-zinc-900 bg-black text-[#808692] hover:border-[#8B2500] hover:text-[#F4F4F4]"
                }`}
              >
                <div className="text-[0.6rem] uppercase tracking-[0.2em] opacity-80">
                  {confession.id}
                </div>
                <div className="mt-2 font-bold uppercase truncate">{confession.category}</div>
                <div className="mt-1 text-[0.65rem] opacity-75">
                  DEFLECTION: {confession.deflectionRating}%
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
