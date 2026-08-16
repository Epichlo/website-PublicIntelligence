import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";

const completed = [
  "Phase 0 — Sovereign System Invariants, Architecture Specs, and Mathematical Bounds",
  "Phase 1 — Ingress Gateway (RS256 JWT) & Token-Bucket Rate Limiter",
  "Phase 2 — Two-Stage Capability Matchmaker & Local Disk Artifact Persistence",
  "Phase 3 — Raft Consensus Ledger Quorum & AEAD Telemetry Encryption",
  "Phase 4 — Global P2P WAN Networking, NAT Traversal Fallbacks & Zenoh Peer Scouting",
  "Phase 4.5 — Visual Control Plane, OpenAI Gateway & Host Node Installer Realization",
];

const inProgress = [
  "Phase 4.6 — Asymmetric Split-Inference & Local Boundary Security (Next Priority)",
  "Phase 4.7 — Speculative WAN Pipeline Engine & FP8 Activation Compression",
  "Phase 4.8 — Async KV-Cache Checkpointing & Dynamic State Rerouting",
  "Phase 4.9 — Workload-Aware Routing & Tokenless Fiat Credit Ledger",
];

const future = [
  "Phase 5 — Public Alpha Coven Network with Cryptographic Quorum",
  "Phase 6 — Multi-Platform Desktop & Daemon Systemd Packages",
  "Phase 7 — Independent External Cryptographic Audit Closure (D7)",
];

export default function RoadmapPage() {
  return (
    <PageShell watermark="Chronicon">
      <article className="max-w-5xl mx-auto space-y-16">
        <PageHeader
          kicker="SECTIO CHRONICON // THE CONTAINMENT TIMELINE"
          title="The Sovereign Chronicon"
          description="A strictly enforced historical and forward-looking ledger of realized infrastructure phases and containment horizons."
          latinSeal="AETERNITAS SILICII"
        />

        {/* TIMELINE */}
        <div className="relative border-l-2 border-[#43B89D]/40 pl-8 ml-4 space-y-16 py-4">
          
          {/* 1. CURRENT / IN PROGRESS (Highlighted Active) */}
          <div className="relative">
            {/* Active Indicator Dot */}
            <span className="absolute -left-[42px] top-1.5 flex h-5 w-5 items-center justify-center bg-black border-2 border-[#43B89D]">
              <span className="h-2 w-2 bg-[#43B89D] copper-glow" />
            </span>

            <div className="space-y-4 border border-[#43B89D] bg-[#07090C] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b hairline-copper pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em]">
                <span className="text-[#43B89D]">ACTIVE MILESTONE &bull; HORIZON 4.6+</span>
                <span className="text-[#F4F4F4]">IN FLIGHT</span>
              </div>
              <h2 className="font-gothic text-3xl sm:text-4xl text-[#F4F4F4] font-normal">
                Asymmetric Split-Inference & High-Latency Pipelines
              </h2>
              <p className="font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed max-w-3xl">
                Realizing high-latency WAN pipeline stages, FP8 tensor compression, and async KV-cache state rerouting
                to allow heterogeneous compute pooling without cloud leashes.
              </p>
              
              <div className="pt-2 border-t hairline-copper">
                <p className="font-terminal text-[0.62rem] uppercase tracking-[0.2em] text-[#43B89D] mb-3 font-bold">
                  [ ACTIVE SPRINTS ]
                </p>
                <ul className="space-y-2.5 font-terminal text-xs text-[#F4F4F4]">
                  {inProgress.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="h-1.5 w-1.5 bg-[#43B89D] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 2. COMPLETED */}
          <div className="relative">
            {/* Completed Indicator Dot */}
            <span className="absolute -left-[41px] top-1.5 flex h-4 w-4 items-center justify-center bg-black border border-[#8B2500]">
              <span className="h-1.5 w-1.5 bg-[#8B2500]" />
            </span>

            <div className="space-y-4 border border-[#8B2500]/50 bg-[#090707] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b hairline-rust pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em]">
                <span className="text-[#8B2500]">REALIZED FOUNDATIONS</span>
                <span className="text-[#808692]">VERIFIED ON RECORD</span>
              </div>
              <h2 className="font-gothic text-2xl sm:text-3xl text-[#F4F4F4] font-normal">
                Phases 0–4.5 — Core Daemon & Control Plane
              </h2>
              <p className="font-terminal text-xs text-[#808692] leading-relaxed max-w-3xl">
                Realized the Node runtime, Scheduler coordinator, Zenoh authenticated P2P mesh,
                RS256 JWT ingress gateway, and Visual Control Plane with 240+ passing tests.
              </p>
              
              <div className="pt-2 border-t hairline-rust">
                <p className="font-terminal text-[0.62rem] uppercase tracking-[0.2em] text-[#8B2500] mb-3 font-bold">
                  [ VERIFIED HARDWARE MILESTONES ]
                </p>
                <ul className="space-y-2 font-terminal text-xs text-[#808692]">
                  {completed.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="h-1.5 w-1.5 bg-[#8B2500] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 3. FUTURE */}
          <div className="relative">
            {/* Future Indicator Dot */}
            <span className="absolute -left-[41px] top-1.5 flex h-4 w-4 items-center justify-center bg-black border hairline-chalk" />

            <div className="space-y-4 border hairline-chalk bg-black p-6 sm:p-8">
              <div className="flex items-center justify-between border-b hairline-chalk pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
                <span>FUTURE CONFINEMENT HORIZONS</span>
                <span>RESEARCH INVENTORY</span>
              </div>
              <h2 className="font-gothic text-2xl sm:text-3xl text-[#F4F4F4] font-normal">
                Long-Term Platform Evolution
              </h2>
              
              <div className="pt-2">
                <ul className="space-y-2 font-terminal text-xs text-[#808692]">
                  {future.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="h-1.5 w-1.5 bg-[#808692] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </article>
    </PageShell>
  );
}

