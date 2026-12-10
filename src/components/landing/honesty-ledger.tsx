"use client";

import { useState, useEffect } from "react";

interface ConfessionItem {
  id: string;
  category: string;
  claim: string;
  brutalTruth: string;
  deflectionRating: number;
  galvanicStatus: string;
  penanceAnnotation: string;
}

const CONFESSIONS: ConfessionItem[] = [
  {
    id: "CONF-001",
    category: "NAT TRAVERSAL",
    claim: "A node behind any home router can join with zero configuration.",
    brutalTruth:
      "UNPROVEN ON A REAL ROUTER. There is no hole-punching: each node opens an outbound Zenoh session to the Scheduler's router, and requests come back down that session, so only the Scheduler needs a reachable address. That path is crossed on every gate run through a NAT built from Linux network namespaces. A consumer router, an ISP's NAT and carrier-grade NAT have not been tested, and neither has real latency or loss.",
    deflectionRating: 94.2,
    galvanicStatus: "BOUNDARY STATUS: SEVERE DEFLECTION",
    penanceAnnotation: "[ SIMULATED NAT ONLY \u2022 CROSSED ON EVERY GATE RUN ]",
  },
  {
    id: "CONF-002",
    category: "COMPUTE TOPOLOGY",
    claim: "One model is split across several home machines to run faster.",
    brutalTruth:
      "NOT BUILT. Split inference was prototyped and cut before v1.1.0. Each request runs whole on one node, and the gateway answers 501 to a split-inference request rather than fake one. Pooling machines adds capacity; it never makes a single request faster.",
    deflectionRating: 99.4,
    galvanicStatus: "BOUNDARY STATUS: CRITICAL DEFLECTION",
    penanceAnnotation: "[ CUT FROM V1 \u2022 HTTP 501, NOT A FAKE ]",
  },
  {
    id: "CONF-003",
    category: "LEDGER & ECONOMICS",
    claim: "Hosting earns money, and pooling owned hardware beats a cloud API on cost.",
    brutalTruth:
      "FALSE ON BOTH COUNTS. Credits are an accounting unit in SQLite: no token, no payout, not redeemable. Serving from owned hardware costs roughly 15\u00d7 a commodity API per token, and nobody asked for cross-party pooling. That is why the project stopped at v1.1.0.",
    deflectionRating: 100.0,
    galvanicStatus: "BOUNDARY STATUS: MAXIMUM DEFLECTION",
    penanceAnnotation: "[ CREDITS ARE NOT MONEY \u2022 ~15\u00d7 API COST ]",
  },
  {
    id: "CONF-004",
    category: "SECURITY",
    claim: "The transport and gateway have been independently audited and are internet-ready.",
    brutalTruth:
      "NOT AUDITED, AND NO TLS BY DEFAULT. Strict mypy, bandit and about 2,900 Python tests run on every change on Linux, macOS and Windows, but no outside party has reviewed the envelope code. No tested setup puts TLS in front of the Scheduler: add one before leaving a local network. There is no JWT revocation and no backup.",
    deflectionRating: 88.7,
    galvanicStatus: "BOUNDARY STATUS: ELEVATED DEFLECTION",
    penanceAnnotation: "[ NO EXTERNAL AUDIT \u2022 ADD TLS YOURSELF ]",
  },
  {
    id: "CONF-005",
    category: "SAFETY & TRUST",
    claim: "The network filters content and verifies every node's output.",
    brutalTruth:
      "NEITHER. There is no content filtering and no quota-grade rate limiting. Nothing verifies that a node ran the model it claims; the fleet is meant to be machines you or people you trust operate. The host runs whatever model its Ollama serves and answers for its output.",
    deflectionRating: 96.5,
    galvanicStatus: "BOUNDARY STATUS: ABSOLUTE DEFLECTION",
    penanceAnnotation: "[ NO FILTERS \u2022 TRUSTED FLEETS ONLY ]",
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

      {/* Subtle Gothic Watermark */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]"
        aria-hidden
      >
        <span
          className="font-gothic text-[20vw] leading-none text-[#8B2500] select-none rotate-[-6deg] tracking-wider"
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          Veritas
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="border-b hairline-rust pb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 font-terminal text-[0.7rem] uppercase tracking-[0.35em] text-[#8B2500]">
                <span className="inline-block h-2 w-2 bg-[#8B2500] rust-glow telemetry-blink" />
                <span>SECTION 03 // ARCHITECTURAL HONESTY LEDGER</span>
              </div>
              <h2 className="mt-4 font-gothic text-4xl sm:text-6xl text-[#F4F4F4] font-normal leading-[1.05]">
                Empirical Constraints &amp; Known Realities.
              </h2>
            </div>
            <div className="max-w-xs font-terminal text-xs text-[#808692] leading-relaxed">
              [ We refuse to mask engineering constraints behind marketing euphemisms. These are the limits as of v1.1.0, the final release. ]
            </div>
          </div>
        </div>

        {/* Live Galvanic Polygraph Readout Display */}
        <div className="mt-12 border-2 border-[#8B2500] bg-[#0A0505] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between border-b hairline-rust pb-4 font-terminal text-[0.68rem] tracking-[0.25em] text-[#8B2500]">
            <div className="flex items-center gap-2">
              <span className="telemetry-blink inline-block h-2 w-2 bg-[#8B2500]" />
              <span>EMPIRICAL CONSTRAINT POLYGRAPH // DEFLECTION OSCILLOSCOPE</span>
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
