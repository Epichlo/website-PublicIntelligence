import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";

const completed = [
  "Gateway \u2014 OpenAI-compatible /v1/chat/completions and /v1/models, streamed over SSE, behind RS256 JWTs scoped to a tenant",
  "Nodes \u2014 report the hardware and models they really have, hold their own credential, open an outbound Zenoh session, serve through Ollama",
  "Matchmaking & metering \u2014 a two-stage matchmaker, per-request metering that stores no prompt text, a credit ledger",
  "Persistence \u2014 registry, credentials, ledger, meter and invites in SQLite; they survive a restart, observations deliberately do not",
  "Hosting \u2014 install.sh and install.ps1 register the node and say why when they cannot; a host dashboard and a streaming playground",
  "Verification \u2014 one gate, run by CI on Linux, macOS and Windows; a kernel-NAT harness and a real-browser walkthrough on every run",
  "v1.1.0 \u2014 the demo video, a measured benchmark, a new README; the cut experimental code deleted",
];

const finalRelease = [
  "About 3,400 tests (2,900 Python, 530 web) behind one gate",
  "The gateway adds about 15 ms to the first token and nothing measurable to decoding",
  "A host behind a simulated NAT serves a real model, on every gate run",
  "Why it stopped: serving from owned hardware costs about 15\u00d7 a commodity API, and nobody asked for pooling",
];

const future = [
  "Split inference across machines \u2014 prototyped and cut: pooling adds capacity, never speed",
  "Raft consensus \u2014 prototyped and cut: one Scheduler with SQLite did not need it",
  "A real home router or carrier-grade NAT \u2014 never tested; only a simulated NAT has been crossed",
  "TLS in front of the Scheduler \u2014 never tested; put your own in front of it",
  "Payouts \u2014 cut: credits are an accounting unit, not money",
  "An external security audit \u2014 never done",
];

export default function RoadmapPage() {
  return (
    <PageShell watermark="Chronicon">
      <article className="max-w-5xl mx-auto space-y-16">
        <PageHeader
          kicker="DEVELOPMENT TIMELINE // MILESTONES"
          title="Execution Roadmap & Chronology"
          description="What was built, what was cut, and why the project stopped. Public Intelligence is finished at v1.1.0, the final release."
          badge="[ROADMAP.2026]"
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
                <span className="text-[#43B89D]">FINAL RELEASE &bull; V1.1.0</span>
                <span className="text-[#F4F4F4]">FINISHED</span>
              </div>
              <h2 className="font-gothic text-3xl sm:text-4xl text-[#F4F4F4] font-normal">
                Finished, Not Abandoned
              </h2>
              <p className="font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed max-w-3xl">
                The software works within the limits listed on the home page, and it is not maintained further. It was built
                as a learning project; the reasons it stopped are written up in the repository&apos;s docs/LESSONS.md.
              </p>
              
              <div className="pt-2 border-t hairline-copper">
                <p className="font-terminal text-[0.62rem] uppercase tracking-[0.2em] text-[#43B89D] mb-3 font-bold">
                  [ WHERE IT ENDED ]
                </p>
                <ul className="space-y-2.5 font-terminal text-xs text-[#F4F4F4]">
                  {finalRelease.map((item) => (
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
                <span className="text-[#8B2500]">WHAT WAS BUILT</span>
                <span className="text-[#808692]">IN THE CODE</span>
              </div>
              <h2 className="font-gothic text-2xl sm:text-3xl text-[#F4F4F4] font-normal">
                The Gateway, the Nodes & the Control Plane
              </h2>
              <p className="font-terminal text-xs text-[#808692] leading-relaxed max-w-3xl">
                A Scheduler, a node agent and a dashboard, built and tested together in one repository.
              </p>
              
              <div className="pt-2 border-t hairline-rust">
                <p className="font-terminal text-[0.62rem] uppercase tracking-[0.2em] text-[#8B2500] mb-3 font-bold">
                  [ CAPABILITIES ]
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
                <span>NOT BUILT</span>
                <span>AND WHY</span>
              </div>
              <h2 className="font-gothic text-2xl sm:text-3xl text-[#F4F4F4] font-normal">
                Cut, Untested or Never Started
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

