import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";

const categories = [
  {
    latin: "SYSTEMATA DISTRIBUTA",
    name: "Distributed Systems & Transport",
    description:
      "Built: each node opens an outbound, authenticated Zenoh session to the Scheduler's router and is served down it, so a host needs no inbound port. A harness crosses a NAT built from Linux network namespaces on every gate run. A Raft ledger was prototyped and cut: one Scheduler with SQLite did not need consensus.",
    areas: ["Outbound Zenoh Sessions", "Kernel-NAT Harness", "Raft: Prototyped, Cut"],
  },
  {
    latin: "INFRASTRUCTURA ARTIFICIALIS",
    name: "Serving on Owned Hardware",
    description:
      "Built: the node proxies inference to the host's own Ollama, over HTTP and over the mesh, and reports the CPU, RAM, GPU and models it really has. A Docker sandbox runs jobs on the node. Quantization and a KV-cache layer were prototyped and cut with the rest of experimental/.",
    areas: ["Ollama Proxy, HTTP & Mesh", "Docker Sandbox Runtime", "Quantization: Prototyped, Cut"],
  },
  {
    latin: "COMPOSITIO ET ELECTIO",
    name: "Capability Matchmaking & Scheduling",
    description:
      "Built: a two-stage matchmaker that filters nodes on the hardware and models they report, then scores them; heartbeats and Zenoh liveliness tokens decide who is alive. Observations like these are deliberately not persisted across a restart; facts are.",
    areas: ["Two-Stage Fitness Scoring", "Heartbeat Eviction", "Zenoh Liveliness Tokens"],
  },
  {
    latin: "FISSIO PIPELINES",
    name: "Split Inference (Not Built)",
    description:
      "Explored and cut: splitting one model's layers across machines. Over a home connection every layer boundary costs a network round trip, so pooling adds capacity, never speed. The toy engine was deleted in v1.1.0, and the gateway answers 501 to a split-inference request rather than fake one.",
    areas: ["Layer-Range Sharding: Cut", "Toy Engine Deleted", "HTTP 501, Not a Fake"],
  },
  {
    latin: "CRYPTOGRAPHIA ET WARD",
    name: "Envelope Cryptography & Auth",
    description:
      "Built: registry-changing mesh messages and telemetry are AES-256-GCM envelopes keyed on each node's own credential, with the node id bound in as associated data, so one node cannot speak for another. Developers present RS256 JWTs scoped to a tenant. Not externally audited.",
    areas: ["Per-Node Envelope Keys", "Node ID as Associated Data", "RS256 Tenant JWTs"],
  },
  {
    latin: "INSPIRATIO HISTORICA",
    name: "Influences",
    description:
      "Inspirations: Petals and other volunteer-compute meshes, the Unix pipeline philosophy, the Raft paper, and the printing press as a technology that moved knowledge out of a few hands.",
    areas: ["Petals", "Unix Pipelines", "The Printing Press"],
  },
];

export default function ResearchPage() {
  return (
    <PageShell watermark="Scientia">
      <article className="max-w-5xl mx-auto space-y-16">
        <PageHeader
          kicker="RESEARCH & FOUNDATIONS // DISTRIBUTED SYSTEMS"
          title="Research Tracks & Treatises"
          description="The questions this project worked through, and what came of each: built, or prototyped and cut. The project is finished at v1.1.0."
          badge="[RESEARCH.2026]"
        />

        {/* RESEARCH CATEGORIES */}
        <section className="space-y-8">
          <div className="flex items-center justify-between border-b hairline-chalk pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">01 // RESEARCH TRACKS</span>
            <span className="text-[#8B2500]">OUTCOMES AS OF V1.1.0</span>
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
                    [ WHAT CAME OF IT ]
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

