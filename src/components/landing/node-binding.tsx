"use client";

import { useState } from "react";
import Link from "next/link";

type TabKey = "node" | "playground" | "dashboard" | "scheduler";

interface TabConfig {
  id: TabKey;
  label: string;
  badge: string;
  title: string;
  description: string;
  code: string;
  port: string;
}

const TABS: TabConfig[] = [
  {
    id: "node",
    label: "01 // HOST COMPUTE NODE",
    badge: "WORKER DAEMON",
    title: "Deploy a Compute Node on Local Silicon",
    description:
      "Binds your physical GPU/VRAM to the network. Executes LLM inference tasks inside isolated Docker sandboxes and streams AEAD-encrypted telemetry over Zenoh.",
    code: `# Method A: One-click remote installer
curl -fsSL https://public-intelligence.net/install.sh | bash

# Method B: Daemon launcher script (from repository)
./scripts/launch_host_node.sh start

# Check status, logs, and stop daemon
./scripts/launch_host_node.sh status
./scripts/launch_host_node.sh logs
./scripts/launch_host_node.sh stop`,
    port: "Port 8080",
  },
  {
    id: "playground",
    label: "02 // HOST INFERENCE PLAYGROUND",
    badge: "LOCAL INFERENCE",
    title: "Run Local Inference & OpenAI-Compatible API",
    description:
      "Serve local model weights and send real-time streaming chat completions with zero API keys and zero cloud context leakage.",
    code: `# 1. Pull and serve local model weights
ollama run llama3.2

# 2. Launch the host node daemon
./scripts/launch_host_node.sh start

# 3. Send streaming completions (OpenAI format)
curl http://127.0.0.1:8000/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "llama3.2",
    "messages": [{"role": "user", "content": "What is physical custody?"}]
  }'`,
    port: "Port 8000 / 11434",
  },
  {
    id: "dashboard",
    label: "03 // HOST WEB DASHBOARD",
    badge: "CONTROL PLANE UI",
    title: "Run the Web Dashboard & Real-Time Gauges",
    description:
      "Host the Next.js visual control plane to monitor local CPU/RAM/VRAM hardware gauges, toggle runtime execution, and inspect Docker sandbox logs.",
    code: `# 1. Clone the website repository
git clone https://github.com/Epichlo/website-PublicIntelligence.git
cd website-PublicIntelligence

# 2. Install dependencies & launch local dev server
npm install
npm run dev

# 3. Open in your browser
# Dashboard:  http://localhost:3000/dashboard
# Playground: http://localhost:3000/playground`,
    port: "Port 3000",
  },
  {
    id: "scheduler",
    label: "04 // HOST SCHEDULER CORE",
    badge: "CONSENSUS GATEWAY",
    title: "Deploy the Raft Scheduler & Ingress Matchmaker",
    description:
      "Orchestrates capability-based task allocation, RS256 token verification, rate limiting, and Raft consensus quorum across all participating nodes.",
    code: `cd packages/scheduler
source .venv/bin/activate

# Launch the Scheduler API Gateway on port 8000
uvicorn scheduler.main:app \\
  --host 0.0.0.0 \\
  --port 8000 \\
  --reload`,
    port: "Port 8000",
  },
];

export function NodeBinding() {
  const [activeTab, setActiveTab] = useState<TabKey>("node");
  const [copied, setCopied] = useState(false);

  const active = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const copy = () => {
    navigator.clipboard.writeText(active.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hosting-guide" className="relative border-t hairline-copper bg-black py-28 text-[#F4F4F4]">
      {/* Faraday Wire Background */}
      <div className="pointer-events-none absolute inset-0 grid-faraday opacity-25" aria-hidden />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="border-b hairline-copper pb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 font-terminal text-[0.7rem] uppercase tracking-[0.35em] text-[#43B89D]">
                <span className="inline-block h-2 w-2 bg-[#43B89D] copper-glow" />
                <span>SECTION 05 // LOCAL HOSTING &amp; DEPLOYMENT MANUAL</span>
              </div>
              <h2 className="mt-4 font-gothic text-4xl sm:text-6xl text-[#F4F4F4] font-normal leading-[1.05]">
                Host Nodes, Inference &amp; The Control Plane.
              </h2>
            </div>
            <div className="max-w-xs font-terminal text-xs text-[#808692] leading-relaxed">
              [ Everything runs on physical hardware you own. Zero dependencies on corporate cloud services. ]
            </div>
          </div>
        </div>

        {/* Tab Navigation Selector */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-2 border hairline-chalk bg-[#050608] p-1.5 font-terminal text-xs">
          {TABS.map((tab) => {
            const isSelected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`snap-invert px-3 py-2.5 text-left uppercase tracking-wider transition-none ${
                  isSelected
                    ? "bg-[#43B89D] text-black font-bold"
                    : "text-[#808692] hover:text-[#F4F4F4] hover:bg-zinc-900"
                }`}
              >
                <div className="text-[0.65rem] truncate">{tab.label}</div>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Deployment Terminal Box */}
        <div className="mt-6 border-2 border-[#43B89D] bg-[#07090C] shadow-[0_0_40px_rgba(67,184,157,0.08)]">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between border-b hairline-copper px-5 py-3.5 font-terminal text-xs">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-[#43B89D] copper-glow inline-block" />
              <span className="text-[#F4F4F4] font-bold text-[0.75rem]">{active.title}</span>
              <span className="border border-[#43B89D]/40 px-2 py-0.5 text-[0.62rem] text-[#43B89D]">
                {active.badge}
              </span>
            </div>

            <div className="flex items-center gap-4 text-[0.68rem]">
              <span className="text-[#808692] hidden sm:inline">{active.port}</span>
              <button
                type="button"
                onClick={copy}
                className="snap-invert border hairline-copper bg-black px-3 py-1 text-[#43B89D] uppercase tracking-wider hover:bg-[#43B89D] hover:text-black transition-none"
              >
                {copied ? "[ COPIED TO CLIPBOARD ]" : "[ COPY COMMANDS ]"}
              </button>
            </div>
          </div>

          {/* Description Callout */}
          <div className="border-b hairline-chalk bg-black/60 px-5 py-3 font-terminal text-xs text-[#808692] leading-relaxed">
            {active.description}
          </div>

          {/* Code Body */}
          <pre className="overflow-x-auto p-5 font-terminal text-xs leading-relaxed text-[#F4F4F4] bg-[#050608]">
            <code>{active.code}</code>
          </pre>

          {/* Footer Bar with Deep Links */}
          <div className="flex flex-wrap items-center justify-between border-t hairline-copper px-5 py-3 font-terminal text-[0.65rem] tracking-wider text-[#808692]">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-[#43B89D] inline-block" />
              <span>ZERO PUBLIC EGRESS &bull; PHYSICAL SILICON CUSTODY</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="text-[#43B89D] hover:underline">
                Open Dashboard &rarr;
              </Link>
              <Link href="/playground" className="text-[#43B89D] hover:underline">
                Open Playground &rarr;
              </Link>
              <Link href="/contribute" className="text-[#808692] hover:text-[#F4F4F4]">
                Full Guide &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Network Port Matrix */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 font-terminal text-xs">
          <div className="border hairline-chalk bg-[#07080A] p-4">
            <div className="text-[#808692] text-[0.65rem] uppercase tracking-wider">NODE DAEMON</div>
            <div className="text-[#F4F4F4] font-bold mt-1">127.0.0.1:8080</div>
            <div className="text-[#43B89D] text-[0.62rem] mt-0.5">Runtime &amp; Telemetry</div>
          </div>
          <div className="border hairline-chalk bg-[#07080A] p-4">
            <div className="text-[#808692] text-[0.65rem] uppercase tracking-wider">SCHEDULER API</div>
            <div className="text-[#F4F4F4] font-bold mt-1">127.0.0.1:8000</div>
            <div className="text-[#43B89D] text-[0.62rem] mt-0.5">Consensus &amp; Ingress</div>
          </div>
          <div className="border hairline-chalk bg-[#07080A] p-4">
            <div className="text-[#808692] text-[0.65rem] uppercase tracking-wider">WEB CONTROL PLANE</div>
            <div className="text-[#F4F4F4] font-bold mt-1">127.0.0.1:3000</div>
            <div className="text-[#43B89D] text-[0.62rem] mt-0.5">Dashboard &amp; Playground</div>
          </div>
          <div className="border hairline-chalk bg-[#07080A] p-4">
            <div className="text-[#808692] text-[0.65rem] uppercase tracking-wider">INFERENCE BACKEND</div>
            <div className="text-[#F4F4F4] font-bold mt-1">127.0.0.1:11434</div>
            <div className="text-[#43B89D] text-[0.62rem] mt-0.5">Ollama Model Weights</div>
          </div>
        </div>
      </div>
    </section>
  );
}
