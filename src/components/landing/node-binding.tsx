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
    badge: "NODE AGENT",
    title: "Host a Node on Your Own Machine",
    description:
      "The node measures this machine, generates its own credential, registers with your Scheduler and opens an outbound Zenoh session to it. Requests come back down that session and are served by Ollama on this machine.",
    code: `# Needs Ollama running with a model pulled: ollama pull llama3.2:1b
git clone https://github.com/Epichlo/Public-Intelligence.git && cd Public-Intelligence
read -rs -p 'Fleet token: ' NETWORK_AUTH_TOKEN; echo; export NETWORK_AUTH_TOKEN
./install.sh --scheduler-url http://localhost:8000 \\
  --bootstrap-router tcp/127.0.0.1:7447 --start

# Registered, not only running:
curl -s http://localhost:8080/health/ready

# Day to day
./scripts/launch_host_node.sh status
./scripts/launch_host_node.sh logs
./scripts/launch_host_node.sh stop`,
    port: "Port 8080",
  },
  {
    id: "playground",
    label: "02 // CALL THE API",
    badge: "OPENAI-COMPATIBLE",
    title: "Call It Like Any OpenAI Endpoint",
    description:
      "The operator mints a key scoped to a tenant. The stock openai SDK works with one changed base URL; the request is routed to a node that has the model and streamed back over SSE.",
    code: `# On the coordinator: mint a developer key
.venv/bin/python scripts/mint_token.py --tenant alice --hours 24

# Anywhere that can reach the Scheduler
curl http://127.0.0.1:8000/v1/chat/completions \\
  -H "Authorization: Bearer $PI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "llama3.2:1b",
    "stream": true,
    "messages": [{"role": "user", "content": "Hello"}]
  }'`,
    port: "Port 8000",
  },
  {
    id: "dashboard",
    label: "03 // HOST WEB DASHBOARD",
    badge: "NEXT.JS",
    title: "Run the Dashboard on the Host",
    description:
      "Live CPU, RAM and GPU telemetry, start and stop, the credits and requests this machine served, and a streaming playground. It binds 127.0.0.1; the browser never holds a service credential.",
    code: `# From the Public-Intelligence checkout on the host
cd packages/website
npm ci && npm run build && npm start

# Dashboard:  http://localhost:3000/dashboard
# Playground: http://localhost:3000/playground`,
    port: "Port 3000",
  },
  {
    id: "scheduler",
    label: "04 // HOST SCHEDULER CORE",
    badge: "CONTROL PLANE",
    title: "Run the Scheduler and Gateway",
    description:
      "Registry, matchmaking on measured hardware, the OpenAI-compatible gateway, RS256 JWT checks, metering and the credit ledger, with a Zenoh router for the nodes. State lives in SQLite and survives a restart.",
    code: `git clone https://github.com/Epichlo/Public-Intelligence.git && cd Public-Intelligence
python3 -m venv .venv
.venv/bin/python -m pip install -e packages/shared -e packages/scheduler

# Tokens, signing keys and database path (prints no secret)
.venv/bin/python scripts/setup_coordinator.py

cd packages/scheduler && ../../.venv/bin/python -m scheduler.main
# API on :8000, Zenoh router on :7447`,
    port: "Port 8000 / 7447",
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
              <span>WEIGHTS STAY ON THE HOST &bull; NO TLS BY DEFAULT: ADD ONE OFF A LOCAL NETWORK</span>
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
            <div className="text-[#43B89D] text-[0.62rem] mt-0.5">Gateway &amp; Matchmaking</div>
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
