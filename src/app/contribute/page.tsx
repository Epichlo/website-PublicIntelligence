import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";

const INITIATION_TRACKS = [
  {
    roman: "I",
    title: "HOST A NODE",
    latin: "DONUM SILICII",
    desc: "Run a node on your workstation, lab box or server. It measures the machine, reports the hardware and Ollama models it really has, and connects out to your Scheduler over Zenoh.",
    command: "./install.sh --scheduler-url http://localhost:8000 --bootstrap-router tcp/127.0.0.1:7447 --start",
  },
  {
    roman: "II",
    title: "AUDIT THE PROTOCOL",
    latin: "AUDITUS PROTOCOLLI",
    desc: "Read the AES-256-GCM envelope code in packages/shared and the route inventory that fails when an unauthenticated route appears, then run the one gate CI runs.",
    command: "git clone https://github.com/Epichlo/Public-Intelligence.git && cd Public-Intelligence && ./scripts/verify.sh --quick",
  },
  {
    roman: "III",
    title: "CROSS A REAL ROUTER",
    latin: "EXPERIMENTUM",
    desc: "The open experiment: the NAT harness crosses a NAT built from Linux network namespaces. Nobody has run a node behind a real home router or carrier-grade NAT yet. Needs Linux, root, ip and iptables.",
    command: "sudo .venv/bin/python scripts/verify_nat.py",
  },
  {
    roman: "IV",
    title: "READ WHY IT STOPPED",
    latin: "LECTIONES",
    desc: "The project is finished at v1.1.0 and not maintained. docs/LESSONS.md covers the economics, the decisions and what failed; it is the most useful file in the repository.",
    command: "less docs/LESSONS.md",
  },
];

export default function ContributePage() {
  return (
    <PageShell watermark="Initiatio">
      <article className="max-w-5xl mx-auto space-y-16">
        <PageHeader
          kicker="COMMUNITY & ENGINEERING // GET INVOLVED"
          title="Contributing to Public Intelligence"
          description="The project is finished at v1.1.0 and not maintained, so the way in is to run it, fork it, or audit it. Here is how."
          badge="[V1.1.0]"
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
              You can run the whole stack, the Scheduler, a node and the dashboard with its playground, on one workstation,
              with Ollama running and a model pulled. The repository&apos;s docs/QUICKSTART.md walks through it step by step.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 pt-2">
            {/* Component 1: Compute Node */}
            <div className="border hairline-chalk bg-black p-5 space-y-3">
              <div className="text-[#43B89D] font-terminal text-[0.7rem] font-bold uppercase tracking-wider">
                1. HOST COMPUTE NODE
              </div>
              <p className="font-terminal text-xs text-[#808692]">
                Serves the host&apos;s Ollama models and reports its hardware over Zenoh. Start the Scheduler first:
              </p>
              <pre className="overflow-x-auto bg-[#07090C] p-3 text-[#F4F4F4] border hairline-chalk font-terminal text-[0.68rem]">
                <code>{`# Fleet token: SCHEDULER_NETWORK_AUTH_TOKEN
# in packages/scheduler/.env
export NETWORK_AUTH_TOKEN=...
./install.sh --scheduler-url http://localhost:8000 \\
  --bootstrap-router tcp/127.0.0.1:7447 --start

# Day to day
./scripts/launch_host_node.sh status`}</code>
              </pre>
            </div>

            {/* Component 2: Scheduler Core */}
            <div className="border hairline-chalk bg-black p-5 space-y-3">
              <div className="text-[#43B89D] font-terminal text-[0.7rem] font-bold uppercase tracking-wider">
                2. HOST SCHEDULER CORE
              </div>
              <p className="font-terminal text-xs text-[#808692]">
                The gateway, RS256 token checks, matchmaking, metering and the SQLite ledger:
              </p>
              <pre className="overflow-x-auto bg-[#07090C] p-3 text-[#F4F4F4] border hairline-chalk font-terminal text-[0.68rem]">
                <code>{`python3 -m venv .venv
.venv/bin/python -m pip install \\
  -e packages/shared -e packages/scheduler
.venv/bin/python scripts/setup_coordinator.py
cd packages/scheduler
../../.venv/bin/python -m scheduler.main`}</code>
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
npm ci && npm run build && npm start

# http://localhost:3000/dashboard
# Binds 127.0.0.1 only`}</code>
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
            &ldquo;No change is done until the gate that measured it says so. The agent that wrote the code does not get to decide it works. Honesty is a compiler gate.&rdquo;
          </p>
          <div className="mt-6 font-terminal text-xs text-[#43B89D]">
            Apache-2.0 &bull; One gate: pytest, vitest, ruff, strict mypy, bandit, on 3 OSes
          </div>
        </section>
      </article>
    </PageShell>
  );
}


