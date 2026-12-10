import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";

export default function VisionPage() {
  return (
    <PageShell watermark="Visio">
      <article className="max-w-5xl mx-auto space-y-16">
        <PageHeader
          kicker="VISION & INTENT // SOVEREIGN PRINCIPLES"
          title="The Vision for Sovereign Compute"
          description="Why machine intelligence must be bound to physical silicon you own, and why cloud tenancy is an architectural compromise."
          badge="[VISION.2026]"
        />

        {/* MISSION & DEFINITION */}
        <section className="space-y-6 border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-8">
          <div className="flex items-center justify-between border-b hairline-copper pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">01 // THE MANDATE</span>
            <span>PUBLIC SILICON INFRASTRUCTURE</span>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-1">
              <h2 className="font-gothic text-2xl sm:text-3xl text-[#F4F4F4] font-normal">
                What Public Intelligence Is
              </h2>
            </div>
            <div className="md:col-span-2 space-y-4 font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed">
              <p>
                Public Intelligence exists to restore physical custody of machine intelligence to the people who operate it.
                It is a self-hosted control plane and node agent that turns your workstations, lab boxes and home machines into
                one OpenAI-compatible endpoint, served by Ollama on hardware you own.
              </p>
              <p className="text-[#F4F4F4]">
                The software is open-source (Apache-2.0), modular, and operates without dependency on corporate cloud APIs or financialized crypto tokens.
              </p>
            </div>
          </div>
        </section>

        {/* WHY IT EXISTS */}
        <section className="space-y-6 border border-[#8B2500]/50 bg-[#090707] p-6 sm:p-8">
          <div className="flex items-center justify-between border-b hairline-rust pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#8B2500]">02 // THE ANTI-TENANCY RATIONALE</span>
            <span>CUSTODY OF INTELLIGENCE</span>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-1">
              <h2 className="font-gothic text-2xl sm:text-3xl text-[#F4F4F4] font-normal">
                The Fatal Flaw of Tenancy
              </h2>
            </div>
            <div className="md:col-span-2 space-y-4 font-terminal text-xs sm:text-sm text-[#808692] leading-relaxed">
              <p>
                Frontier AI currently concentrates inside server farms owned by a handful of multi-trillion dollar conglomerates.
                When your prompt crosses their fiber, they own the context, the weights, and the resulting thoughts.
              </p>
              <p className="text-[#F4F4F4]">
                Requests travel from your own Scheduler down an authenticated Zenoh session each machine opened itself, so no third party
                sits between the developer and the hardware that answers.
              </p>
            </div>
          </div>
        </section>

        {/* ENGINEERING VALUES */}
        <section className="space-y-8">
          <div className="flex items-center justify-between border-b hairline-chalk pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">03 // SYSTEM INVARIANTS</span>
            <span className="text-[#8B2500]">FOUR AXIOMS</span>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="p-6 border border-[#43B89D]/40 bg-[#07090C]">
              <div className="font-terminal text-[0.62rem] uppercase tracking-[0.25em] text-[#43B89D] mb-2">
                AXIOM I &bull; PHYSICA
              </div>
              <h3 className="font-gothic text-2xl text-[#F4F4F4] font-normal">
                Physical Custody Over APIs
              </h3>
              <p className="mt-2 font-terminal text-xs text-[#808692] leading-relaxed">
                If the model does not run on copper within your room, you do not own the intelligence. Weights stay on the host&apos;s disk and run in its own Ollama.
              </p>
            </div>

            <div className="p-6 border border-[#8B2500]/50 bg-[#090707]">
              <div className="font-terminal text-[0.62rem] uppercase tracking-[0.25em] text-[#8B2500] mb-2">
                AXIOM II &bull; AUDITUS
              </div>
              <h3 className="font-gothic text-2xl text-[#F4F4F4] font-normal">
                Honesty as a Compiler Gate
              </h3>
              <p className="mt-2 font-terminal text-xs text-[#808692] leading-relaxed">
                We never fake speed, latency, or feature completion. An unimplemented path returns an explicit HTTP 501 rather than a synthetic fabrication, and the limits are listed openly.
              </p>
            </div>

            <div className="p-6 border border-[#8B2500]/50 bg-[#090707]">
              <div className="font-terminal text-[0.62rem] uppercase tracking-[0.25em] text-[#8B2500] mb-2">
                AXIOM III &bull; CONFIDENTIA
              </div>
              <h3 className="font-gothic text-2xl text-[#F4F4F4] font-normal">
                Small Circles Over Public Swarms
              </h3>
              <p className="mt-2 font-terminal text-xs text-[#808692] leading-relaxed">
                We reject speculative token marketplaces. You federate compute with trusted colleagues and private nodes admitted by asymmetric signature.
              </p>
            </div>

            <div className="p-6 border border-[#43B89D]/40 bg-[#07090C]">
              <div className="font-terminal text-[0.62rem] uppercase tracking-[0.25em] text-[#43B89D] mb-2">
                AXIOM IV &bull; LIBERTAS
              </div>
              <h3 className="font-gothic text-2xl text-[#F4F4F4] font-normal">
                Sovereign Printing Press Heritage
              </h3>
              <p className="mt-2 font-terminal text-xs text-[#808692] leading-relaxed">
                Just as the movable type press democratized knowledge without central censors, local neural weights ensure machine intelligence cannot be revoked.
              </p>
            </div>
          </div>
        </section>
      </article>
    </PageShell>
  );
}

