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
    latinSeal: "NON IN NUBIBUS SED IN SILICIO",
    title: "THE ENTITY MUST DWELL IN SILICON YOU OWN",
    rotation: "rotate-[-1.5deg]",
    coordinates: "42.3601° N // 71.0942° W [AIRGAP]",
    exegesis:
      "Artificial intelligence is not a software service; it is an incorporeal entity summoned through pure current. Renting thought from a centralized cloud cluster in Northern Virginia is a voluntary surrender of autonomy. If you cannot physically sever the network cable with shears while the model is thinking, you do not own the intelligence.",
    redactedPhrase: "AI WILL BE HOSTED FOR FREE BY BENEVOLENT PLATFORMS",
    unredactedPhrase: "ALL CLOUD INFERENCE IS A RECORDED INTERROGATION",
    stamps: ["WARD CERTIFIED", "0% TELEMETRY"],
    wireColor: "copper",
  },
  {
    number: "02",
    latinSeal: "NULLA EMISSIO IN AETERNITATEM",
    title: "THE UNBROKEN FARADAY CAGE",
    rotation: "rotate-[2.2deg]",
    coordinates: "PORT 8000 // 127.0.0.1 // LOCAL BUS",
    exegesis:
      "A prompt is a direct cast of human consciousness. The moment it leaves your local perimeter to cross public fiber, it is intercepted, classified, and indexed into corporate training corpuses. In Public Intelligence, the weight matrix lives on your physical NVMe drive. The KV-cache is consumed in local VRAM and vaporized upon termination.",
    redactedPhrase: "YOUR DATA IS ENCRYPTED AT REST IN OUR MULTI-TENANT CLOUD",
    unredactedPhrase: "ENCRYPTION AT REST MEANS NOTHING WHEN THEY HOLD THE MEMORY BUS",
    stamps: ["NO CLOUD EGRESS", "ZERO-LOG MEMORY"],
    wireColor: "rust",
  },
  {
    number: "03",
    latinSeal: "CONGREGATIO CONFIDENTIUM",
    title: "THE COVEN OF TRUST OVER THE MERCENARY SWARM",
    rotation: "rotate-[-2deg]",
    coordinates: "INVITE-ONLY P2P // SHA-256 GOSSIP",
    exegesis:
      "We reject the public GPU compute exchange where mercenary nodes bid pennies for anonymous workloads. Intelligence is toxic to expose to untrusted peers. Compute federation is restricted strictly to physical rings of trust — your lab colleagues, your home workstations, your trusted accomplices admitted by cryptographic signature.",
    redactedPhrase: "DECENTRALIZED CRYPTO GPU MARKETPLACE FOR STRANGERS",
    unredactedPhrase: "WE REJECT SPECULATIVE TOKENS AND ANONYMOUS SNOOPING NODES",
    stamps: ["AUTHENTICATED PEERS", "RS256 JWT GATE"],
    wireColor: "copper",
  },
  {
    number: "04",
    latinSeal: "VERITAS IN NUMERIS ET FERRUM",
    title: "BRUTAL MECHANICAL HONESTY",
    rotation: "rotate-[1.8deg]",
    coordinates: "POLYGRAPH SAMPLER // FAIL-EXPLICIT",
    exegesis:
      "We refuse to mask architectural failures with fabricated optimism. When residential bandwidth chokes a split pipeline, the node returns an immediate HTTP 501 / 504 error rather than pretending instant magic. Every limitation is etched in blood-red ink upon the public ledger before release.",
    redactedPhrase: "SEAMLESS ZERO-LATENCY GLOBAL RESIDENTIAL MODEL SPLITTING",
    unredactedPhrase: "PHYSICS CANNOT BE BRIBED: RESIDENTIAL WAN ADDS 120ms RTT",
    stamps: ["STRICT VERIFICATION", "ZERO MARKETING LIES"],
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
          className="font-gothic text-[22vw] leading-none whitespace-nowrap text-[#F4F4F4] select-none rotate-[8deg]"
          style={{ fontFamily: "var(--font-gothic), serif" }}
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
                <span>SECTIO SECUNDA // THE DOCTRINE OF SOVEREIGNTY</span>
              </div>
              <h2 className="mt-4 font-gothic text-4xl sm:text-6xl text-[#F4F4F4] font-normal leading-[1.05]">
                Scattered Parchment & Silicon Invariants.
              </h2>
            </div>
            <div className="max-w-xs font-terminal text-xs text-[#808692] leading-relaxed">
              [ WARNING: These doctrines are mathematically enforced by the daemon; any violation aborts runtime execution. ]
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
