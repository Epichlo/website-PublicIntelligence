import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";

const categories = [
  {
    latin: "SYSTEMATA DISTRIBUTA",
    name: "Distributed Systems & P2P Protocols",
    description:
      "Research on decentralized consensus, peer-to-peer transport over Zenoh, NAT traversal bounds, and Byzantine fault isolation across independently owned hardware.",
    areas: ["Raft Consensus Quorum", "Zenoh WAN Transport", "Symmetric NAT Traversal"],
  },
  {
    latin: "INFRASTRUCTURA ARTIFICIALIS",
    name: "Sovereign AI Infrastructure",
    description:
      "Investigation into localized model weight quantization, vLLM / Ollama execution runtimes, memory bus saturation, and zero-egress prompt telemetry validation.",
    areas: ["Isolated Sandbox Runtimes", "Radix Prefix Caching", "Local VRAM Optimization"],
  },
  {
    latin: "COMPOSITIO ET ELECTIO",
    name: "Capability Matchmaking & Scheduling",
    description:
      "Algorithms evaluating hardware capability, VRAM constraints, active pulse heartbeats, and dynamic herd dampening to route inference requests without centralized brokers.",
    areas: ["Two-Stage Fitness Scoring", "Dynamic Herd Dampening", "Liveliness Token Detection"],
  },
  {
    latin: "FISSIO PIPELINES",
    name: "Asymmetric Split-Inference",
    description:
      "Techniques for sharding large-scale neural network layers across residential WAN boundaries with speculative streaming and FP8 activation compression.",
    areas: ["Layer-Range Sharding", "Activation Compression", "Async KV Checkpointing"],
  },
  {
    latin: "CRYPTOGRAPHIA ET WARD",
    name: "AEAD Cryptography & Perimeter Defense",
    description:
      "Mathematical models ensuring all inter-node gossip and telemetry payloads are signed, encrypted with AES-256-GCM, and protected against replay attacks.",
    areas: ["Constant-Time Signature Guards", "AEAD Key Stretching", "Replay Window Filters"],
  },
  {
    latin: "INSPIRATIO HISTORICA",
    name: "Historical Systems & Invariants",
    description:
      "Foundational inspirations drawn from Petals, Unix pipeline philosophy, Raft consensus papers, and sovereign printing press history.",
    areas: ["Petals Distributed Mesh", "Unix Piping Philosophy", "Sovereign Press Freedom"],
  },
];

export default function ResearchPage() {
  return (
    <PageShell watermark="Scientia">
      <article className="max-w-5xl mx-auto space-y-16">
        <PageHeader
          kicker="SECTIO SCIENTIA // THE SOVEREIGN GRIMOIRE"
          title="Distributed Research Tracks"
          description="Theoretical foundations, mathematical constraints, and active research tracks mapping sovereign decentralized compute."
          latinSeal="INVESTIGATIO VERA"
        />

        {/* RESEARCH CATEGORIES */}
        <section className="space-y-8">
          <div className="flex items-center justify-between border-b hairline-chalk pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">01 // ACTIVE INVESTIGATION DOMAINS</span>
            <span className="text-[#8B2500]">THEORETICAL BOUNDS</span>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {categories.map((cat, idx) => (
              <div
                key={cat.name}
                className={`p-6 sm:p-8 border ${
                  idx % 2 === 0
                    ? "border-[#43B89D]/40 bg-[#07090C]"
                    : "border-[#8B2500]/50 bg-[#090707]"
                }`}
              >
                <div className="flex items-center justify-between border-b hairline-chalk pb-3 font-terminal text-[0.62rem] uppercase tracking-[0.25em] text-[#808692]">
                  <span className={idx % 2 === 0 ? "text-[#43B89D]" : "text-[#8B2500]"}>
                    {cat.latin}
                  </span>
                  <span>TRACTATUS {idx + 1}</span>
                </div>

                <h3 className="mt-4 font-gothic text-2xl sm:text-3xl text-[#F4F4F4] font-normal">
                  {cat.name}
                </h3>

                <p className="mt-3 font-terminal text-xs sm:text-[0.8rem] text-[#808692] leading-relaxed">
                  {cat.description}
                </p>

                <div className="mt-6 pt-4 border-t hairline-chalk">
                  <p className="font-terminal text-[0.6rem] uppercase tracking-[0.2em] text-[#808692] mb-2">
                    [ ACTIVE INVARIANTS ]
                  </p>
                  <ul className="flex flex-wrap gap-2 font-terminal text-xs text-[#F4F4F4]">
                    {cat.areas.map((area) => (
                      <li
                        key={area}
                        className="inline-block border hairline-chalk px-2.5 py-1 text-[0.65rem] uppercase tracking-wider bg-black"
                      >
                        &bull; {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>
    </PageShell>
  );
}

