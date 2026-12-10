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
          kicker="SYSTEM ARCHITECTURE // SPECIFICATIONS"
          title="System Architecture & Blueprints"
          description="How the Scheduler, the nodes and the dashboard fit together in v1.1.0, including the one design that was cut."
          badge="[SPEC.V1.1.0]"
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
              Three parts: the web dashboard and playground, the Scheduler that admits nodes, routes requests and keeps the
              ledger, and the nodes on hosts&apos; own machines that serve models through Ollama.
            </p>
          </div>
          <div className="border hairline-copper bg-black/80 p-4">
            <OverallSystemDiagram />
          </div>
        </section>

        {/* 2. Request Flow */}
        <section className="space-y-8 border border-[#8B2500]/50 bg-[#090707] p-6 sm:p-10 relative">
          <div className="flex items-center justify-between border-b hairline-rust pb-4 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#8B2500]">02 // REQUEST FLOW</span>
            <span className="text-[#43B89D]">STREAMED OVER SSE</span>
          </div>
          <div className="space-y-3">
            <h2 className="font-gothic text-3xl sm:text-4xl text-[#F4F4F4] font-normal">
              The Life of One Request
            </h2>
            <p className="font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed max-w-3xl">
              The Scheduler checks the developer&apos;s RS256 key, the matchmaker picks a node, and the request goes down the
              Zenoh session that node opened. Ollama on the node generates the reply, which streams back the same way. The
              meter records tokens and latency, never the prompt or completion text.
            </p>
          </div>
          <div className="border hairline-rust bg-black/80 p-4">
            <RequestFlowDiagram />
          </div>
        </section>

        {/* 3. Geographic Scheduling */}
        <section className="space-y-8 border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-10 relative">
          <div className="flex items-center justify-between border-b hairline-copper pb-4 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">03 // MATCHMAKING</span>
            <span className="text-[#8B2500]">FILTER, THEN SCORE</span>
          </div>
          <div className="space-y-3">
            <h2 className="font-gothic text-3xl sm:text-4xl text-[#F4F4F4] font-normal">
              Two-Stage Capability Matchmaking
            </h2>
            <p className="font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed max-w-3xl">
              Stage one keeps only live nodes that report the requested model and enough memory; stage two scores the rest by
              their current load from telemetry. Heartbeats and Zenoh liveliness tokens decide who is live. A CPU-only node is
              a valid node.
            </p>
          </div>
          <div className="border hairline-copper bg-black/80 p-4">
            <GeographicSchedulingDiagram />
          </div>
        </section>

        {/* 4. Distributed Inference */}
        <section className="space-y-8 border border-[#8B2500]/50 bg-[#090707] p-6 sm:p-10 relative">
          <div className="flex items-center justify-between border-b hairline-rust pb-4 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#8B2500]">04 // SPLIT INFERENCE</span>
            <span className="text-[#8B2500]">PROTOTYPED, THEN CUT</span>
          </div>
          <div className="space-y-3">
            <h2 className="font-gothic text-3xl sm:text-4xl text-[#F4F4F4] font-normal">
              Split Inference: Not Built
            </h2>
            <p className="font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed max-w-3xl">
              The design that was explored and cut: one model&apos;s layers spread across several machines. Over a home
              connection every layer boundary costs a network round trip, so pooling adds capacity, never speed. Each request
              in v1.1.0 runs whole on one node, and the gateway answers 501 to a split-inference request.
            </p>
          </div>
          <div className="border hairline-rust bg-black/80 p-4">
            <DistributedInferenceDiagram />
          </div>
        </section>

        {/* 5. Platform Stack */}
        <section className="space-y-8 border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-10 relative">
          <div className="flex items-center justify-between border-b hairline-copper pb-4 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">05 // PLATFORM STACK</span>
            <span className="text-[#43B89D]">SYSTEM HARNESS</span>
          </div>
          <div className="space-y-3">
            <h2 className="font-gothic text-3xl sm:text-4xl text-[#F4F4F4] font-normal">
              Four Layers, Top to Bottom
            </h2>
            <p className="font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed max-w-3xl">
              The OpenAI-compatible gateway, the Scheduler, the Zenoh transport with AES-256-GCM envelopes, and the node on
              the host with Ollama behind it.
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

