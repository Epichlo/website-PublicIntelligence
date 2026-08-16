"use client";

import { useState } from "react";

const BINDING_COMMAND = `curl -fsSL https://raw.githubusercontent.com/Epichlo/Public-Intelligence/main/scripts/bootstrap.sh \\
  | bash -s -- --scheduler-url https://your-scheduler --fleet-token TOKEN --invite-code CODE`;

export function NodeBinding() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(BINDING_COMMAND);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative border-t hairline-copper bg-black py-28 text-[#F4F4F4]">
      <div className="pointer-events-none absolute inset-0 grid-faraday opacity-25" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <div className="font-terminal text-[0.68rem] uppercase tracking-[0.3em] text-[#43B89D]">
            THE BINDING // ONE INVOCATION
          </div>
          <h2 className="mt-5 font-gothic text-4xl font-normal leading-tight sm:text-5xl">
            Summon a node onto
            <br />
            <span className="text-[#8B2500]">silicon you own.</span>
          </h2>
          <p className="mt-6 max-w-md font-terminal text-xs leading-relaxed text-[#808692] sm:text-sm">
            One line fetches the harness, installs it, and leaves a node running in the
            room. Everything after <span className="text-[#F4F4F4]">bash -s --</span> is
            passed to the installer; re-running it updates in place. It never asks for
            root, embeds no secret, and reaches no cloud.
          </p>
          <p className="mt-5 max-w-md font-terminal text-[0.7rem] leading-relaxed text-[#808692]">
            Requires Ollama with a model pulled. Against a warded Scheduler, ask its
            operator for a fleet token and an invite. Prefer to read first? Clone the
            repo and run <span className="text-[#F4F4F4]">./install.sh --start</span> —
            the two paths are identical.
          </p>
        </div>

        <div className="border hairline-copper bg-[#070909]">
          <div className="flex items-center justify-between border-b hairline-copper px-4 py-3 font-terminal text-[0.6rem] uppercase tracking-[0.24em] text-[#808692]">
            <span>bind.sh</span>
            <button
              type="button"
              onClick={copy}
              className="snap-invert uppercase tracking-[0.24em] text-[#43B89D] hover:text-[#6BE8CD]"
            >
              {copied ? "[ copied ]" : "[ copy ]"}
            </button>
          </div>
          <pre className="overflow-x-auto px-5 py-6 font-terminal text-xs leading-relaxed text-[#F4F4F4]">
            <span className="select-none text-[#43B89D]">$ </span>
            {BINDING_COMMAND}
          </pre>
          <div className="flex items-center gap-3 border-t hairline-copper px-5 py-3 font-terminal text-[0.6rem] uppercase tracking-[0.24em] text-[#808692]">
            <span className="inline-block h-1.5 w-1.5 bg-[#43B89D]" aria-hidden />
            zero cloud egress &middot; runs on your hardware
          </div>
        </div>
      </div>
    </section>
  );
}
