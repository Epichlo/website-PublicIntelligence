import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";

const INITIATION_TRACKS = [
  {
    roman: "I",
    title: "PROVISION COMPUTE HARDWARE",
    latin: "DONUM SILICII",
    desc: "Deploy a local compute node on your workstation, lab box, or server rig. Advertise real measured VRAM over the Zenoh P2P mesh.",
    command: "curl -fsSL https://public-intelligence.net/install.sh | bash",
  },
  {
    roman: "II",
    title: "DISTRIBUTED PROTOCOL AUDITING",
    latin: "AUDITUS PROTOCOLLI",
    desc: "Inspect the AEAD AES-256-GCM encryption wrappers, Raft consensus quorum engine, and slide-window backpressure router in the core repository.",
    command: "git clone https://github.com/Epichlo/Public-Intelligence.git && cd Public-Intelligence && pytest",
  },
  {
    roman: "III",
    title: "PIPELINE PARALLELISM & SHARDING",
    latin: "TENSOR PIPELINES",
    desc: "Help optimize high-latency WAN pipeline stages, FP8 activation compression, and asynchronous KV-cache checkpointing across residential hops.",
    command: "python -m pytest tests/test_tensor_pipeline.py",
  },
  {
    roman: "IV",
    title: "FORENSIC WAN PEN-TESTING",
    latin: "FORENSIC AUDIT",
    desc: "Stress test residential symmetric NAT traversal in the wild. Report edge failure modes directly to the public honesty ledger.",
    command: "python -m pytest tests/test_zenoh_integration.py",
  },
];

export default function ContributePage() {
  return (
    <PageShell watermark="Initiatio">
      <article className="max-w-5xl mx-auto space-y-16">
        <PageHeader
          kicker="COMMUNITY & ENGINEERING // GET INVOLVED"
          title="Contributing to Public Intelligence"
          description="How to deploy local hardware nodes, audit cryptographic boundaries, and contribute to sovereign computing infrastructure."
          badge="[CONTRIBUTE.v1]"
        />

        {/* Ways to Contribute Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          {INITIATION_TRACKS.map((track, i) => (
            <div
              key={track.roman}
              className={`p-8 border ${
                i % 2 === 0
                  ? "border-[#43B89D]/40 bg-[#07090C]"
                  : "border-[#8B2500]/50 bg-[#090707]"
              }`}
            >
              <div className="flex items-center justify-between border-b hairline-chalk pb-3 font-terminal text-[0.62rem] uppercase tracking-[0.25em] text-[#808692]">
                <span className={i % 2 === 0 ? "text-[#43B89D]" : "text-[#8B2500]"}>
                  TRACK {track.roman} &bull; {track.latin}
                </span>
                <span>SOVEREIGN INVARIANT</span>
              </div>

              <h3 className="mt-4 font-gothic text-2xl sm:text-3xl text-[#F4F4F4] font-normal">
                {track.title}
              </h3>

              <p className="mt-3 font-terminal text-xs leading-relaxed text-[#808692]">
                {track.desc}
              </p>

              <div className="mt-6 pt-4 border-t hairline-chalk">
                <div className="font-terminal text-[0.6rem] uppercase tracking-[0.2em] text-[#808692] mb-1.5">
                  [ TERMINAL INVOCATION ]
                </div>
                <pre className="overflow-x-auto font-terminal text-[0.7rem] bg-black p-3 text-[#F4F4F4] border hairline-chalk">
                  <code>{track.command}</code>
                </pre>
              </div>
            </div>
          ))}
        </section>

        {/* Full-Stack Sovereign Hosting Manual */}
        <section className="space-y-8 border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-10 relative">
          <div className="flex items-center justify-between border-b hairline-copper pb-4 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">02 // COMPLETE STACK HOSTING MANUAL</span>
            <span className="text-[#8B2500]">INFRASTRUCTURE GUIDE</span>
          </div>

          <div className="space-y-4">
            <h2 className="font-gothic text-3xl sm:text-4xl text-[#F4F4F4] font-normal">
              How to Host Public Intelligence Locally
            </h2>
            <p className="font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed max-w-3xl">
              You can run the entire sovereign pipeline—the compute node worker, the scheduler consensus coordinator,
              and the interactive web dashboard &amp; playground—on your own workstation or home cluster.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 pt-2">
            {/* Component 1: Compute Node */}
            <div className="border hairline-chalk bg-black p-5 space-y-3">
              <div className="text-[#43B89D] font-terminal text-[0.7rem] font-bold uppercase tracking-wider">
                1. HOST COMPUTE NODE
              </div>
              <p className="font-terminal text-xs text-[#808692]">
                Executes model inference on local GPU/VRAM and advertises telemetry over Zenoh:
              </p>
              <pre className="overflow-x-auto bg-[#07090C] p-3 text-[#F4F4F4] border hairline-chalk font-terminal text-[0.68rem]">
                <code>{`# Option A: Daemon Launcher
./scripts/launch_host_node.sh start

# Option B: Direct Python CLI
cd packages/node
public-intelligence-node --port 8080`}</code>
              </pre>
            </div>

            {/* Component 2: Scheduler Core */}
            <div className="border hairline-chalk bg-black p-5 space-y-3">
              <div className="text-[#43B89D] font-terminal text-[0.7rem] font-bold uppercase tracking-wider">
                2. HOST SCHEDULER CORE
              </div>
              <p className="font-terminal text-xs text-[#808692]">
                Handles RS256 token validation, Raft consensus, and capability matchmaking:
              </p>
              <pre className="overflow-x-auto bg-[#07090C] p-3 text-[#F4F4F4] border hairline-chalk font-terminal text-[0.68rem]">
                <code>{`cd packages/scheduler
source .venv/bin/activate

# Launch API Gateway (Port 8000)
uvicorn scheduler.main:app \\
  --host 0.0.0.0 --port 8000`}</code>
              </pre>
            </div>

            {/* Component 3: Web Dashboard & Playground */}
            <div className="border hairline-chalk bg-black p-5 space-y-3">
              <div className="text-[#43B89D] font-terminal text-[0.7rem] font-bold uppercase tracking-wider">
                3. HOST WEB DASHBOARD
              </div>
              <p className="font-terminal text-xs text-[#808692]">
                Serves the visual control plane, live telemetry gauges, and interactive playground:
              </p>
              <pre className="overflow-x-auto bg-[#07090C] p-3 text-[#F4F4F4] border hairline-chalk font-terminal text-[0.68rem]">
                <code>{`cd packages/website

# Install & Run Next.js UI
npm install
npm run dev
# Opens http://localhost:3000`}</code>
              </pre>
            </div>
          </div>

          {/* Port Map Invariant */}
          <div className="border border-[#43B89D]/30 bg-[#0A0D12] p-4 font-terminal text-xs">
            <div className="text-[#43B89D] font-bold uppercase tracking-wider mb-2 text-[0.68rem]">
              [ NETWORK TOPOLOGY &amp; PORT ALLOCATION MATRIX ]
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[0.68rem] text-[#F4F4F4]">
              <div><span className="text-[#808692]">NODE API:</span> localhost:8080</div>
              <div><span className="text-[#808692]">SCHEDULER:</span> localhost:8000</div>
              <div><span className="text-[#808692]">WEB UI:</span> localhost:3000</div>
              <div><span className="text-[#808692]">OLLAMA:</span> localhost:11434</div>
            </div>
          </div>
        </section>

        {/* Architectural Principles */}
        <section className="border-2 border-dashed border-[#8B2500]/70 bg-black p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="pointer-events-none absolute -right-6 -bottom-6 opacity-10 font-gothic text-9xl text-[#8B2500]">
            &dagger;
          </div>
          <div className="font-terminal text-[0.68rem] uppercase tracking-[0.3em] text-[#8B2500]">
            PRINCIPIA ARCHITECTURAE
          </div>
          <p className="mt-4 font-editorial text-2xl sm:text-3xl italic text-[#F4F4F4] leading-relaxed max-w-3xl mx-auto">
            &ldquo;Every pull request must prove that zero unauthenticated bytes can escape the local trust perimeter. Honesty is a compiler gate.&rdquo;
          </p>
          <div className="mt-6 font-terminal text-xs text-[#43B89D]">
            Apache-2.0 &bull; Verified via PyTest, Ruff, and Strict MyPy
          </div>
        </section>
      </article>
    </PageShell>
  );
}


