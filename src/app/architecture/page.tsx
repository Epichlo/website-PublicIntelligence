import * as React from "react";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import {
  OverallSystemDiagram,
  RequestFlowDiagram,
  GeographicSchedulingDiagram,
  DistributedInferenceDiagram,
  PlatformStackDiagram,
} from "@/components/architecture-diagrams";

export default function ArchitecturePage() {
  return (
    <PageShell watermark="Architectura">
      <article className="max-w-5xl mx-auto space-y-24">
        <PageHeader
          kicker="SECTIO ARCHITECTURA // PHYSICAL SCHEMATICS"
          title="The Sovereign Blueprints"
          description="The complete technical schematics and physical containment boundaries of the Public Intelligence network."
          latinSeal="SCHEMATA SANCTA SILICII"
        />

        {/* 1. Overall System Topology */}
        <section className="space-y-8 border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-10 relative">
          <div className="flex items-center justify-between border-b hairline-copper pb-4 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">01 // OVERALL TOPOLOGY</span>
            <span className="text-[#8B2500]">THREE-PLANE ISOLATION</span>
          </div>
          <div className="space-y-3">
            <h2 className="font-gothic text-3xl sm:text-4xl text-[#F4F4F4] font-normal">
              Tri-Partite System Boundaries
            </h2>
            <p className="font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed max-w-3xl">
              High-level schematic of the three-plane architecture: the web control plane for node verification,
              the Scheduler core orchestrating consensus via Zenoh channels, and local physical nodes executing inference.
            </p>
          </div>
          <div className="border hairline-copper bg-black/80 p-4">
            <OverallSystemDiagram />
          </div>
        </section>

        {/* 2. Request Flow */}
        <section className="space-y-8 border border-[#8B2500]/50 bg-[#090707] p-6 sm:p-10 relative">
          <div className="flex items-center justify-between border-b hairline-rust pb-4 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#8B2500]">02 // CURSUS ROGATIONIS</span>
            <span className="text-[#43B89D]">DIRECT RETURN PATH</span>
          </div>
          <div className="space-y-3">
            <h2 className="font-gothic text-3xl sm:text-4xl text-[#F4F4F4] font-normal">
              Zero-Egress Request Lifecycle
            </h2>
            <p className="font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed max-w-3xl">
              End-to-end prompt lifecycle from requester token injection through Scheduler capability matchmaker
              to node execution in an isolated Docker sandbox. The prompt text never escapes the trust perimeter.
            </p>
          </div>
          <div className="border hairline-rust bg-black/80 p-4">
            <RequestFlowDiagram />
          </div>
        </section>

        {/* 3. Geographic Scheduling */}
        <section className="space-y-8 border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-10 relative">
          <div className="flex items-center justify-between border-b hairline-copper pb-4 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">03 // ELECTIO GEOGRAPHICA</span>
            <span className="text-[#8B2500]">LATENCY EVALUATOR</span>
          </div>
          <div className="space-y-3">
            <h2 className="font-gothic text-3xl sm:text-4xl text-[#F4F4F4] font-normal">
              Latency-Aware Physical Matchmaking
            </h2>
            <p className="font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed max-w-3xl">
              Strict physical constraint evaluation: the scheduler measures network RTT, active pulse checks (&Delta;t &le; 15s),
              available VRAM, and routes tasks to the lowest latency node within the trusted coven.
            </p>
          </div>
          <div className="border hairline-copper bg-black/80 p-4">
            <GeographicSchedulingDiagram />
          </div>
        </section>

        {/* 4. Distributed Inference */}
        <section className="space-y-8 border border-[#8B2500]/50 bg-[#090707] p-6 sm:p-10 relative">
          <div className="flex items-center justify-between border-b hairline-rust pb-4 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#8B2500]">04 // FISSIO TENSORIS</span>
            <span className="text-[#8B2500]">PIPELINE PARALLELISM</span>
          </div>
          <div className="space-y-3">
            <h2 className="font-gothic text-3xl sm:text-4xl text-[#F4F4F4] font-normal">
              Pipeline Layer Partitioning
            </h2>
            <p className="font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed max-w-3xl">
              Model layer partitioning across multiple compute shards for massive parameter scales.
              Each shard processes contiguous transformer layer ranges with pipelined activation tensor passing over Zenoh topics.
            </p>
          </div>
          <div className="border hairline-rust bg-black/80 p-4">
            <DistributedInferenceDiagram />
          </div>
        </section>

        {/* 5. Future Platform Stack */}
        <section className="space-y-8 border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-10 relative">
          <div className="flex items-center justify-between border-b hairline-copper pb-4 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">05 // STRATA SYSTEMATIS</span>
            <span className="text-[#43B89D]">SOVEREIGN HARNESS</span>
          </div>
          <div className="space-y-3">
            <h2 className="font-gothic text-3xl sm:text-4xl text-[#F4F4F4] font-normal">
              Four-Tier Occult Stack
            </h2>
            <p className="font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed max-w-3xl">
              The four foundational layers: OpenAI Application API, Decentralized Consensus Coordination,
              Authenticated AEAD Zenoh Mesh Transport, and Local Isolated Docker/Ollama Runtime.
            </p>
          </div>
          <div className="border hairline-copper bg-black/80 p-4">
            <PlatformStackDiagram />
          </div>
        </section>
      </article>
    </PageShell>
  );
}

