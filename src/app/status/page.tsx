"use client";

import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";

type StatusPayload = {
  checked_at: string;
  scheduler: {
    status: string;
    environment?: string;
    network?: { connected: boolean; mode: string };
    nodes?: Array<{
      node_id: string;
      hostname: string;
      region: string;
      status: string;
      heartbeat_at?: string | null;
    }>;
    error?: string;
  };
  node: {
    status: string;
    runtime?: boolean;
    ollama?: boolean;
    scheduler_registered?: boolean;
    wan_connected?: boolean;
    inference_ready?: boolean;
    error?: string;
  };
  node_configured: boolean;
};

type ProbeResult = { node_id: string; result: { model: string; response: string } };

function State({ value }: { value: string | boolean | undefined }) {
  const label = typeof value === "boolean" ? (value ? "GROUNDED" : "UNGROUNDED") : value ?? "UNKNOWN";
  const positive = value === true || ["healthy", "ready", "online", "running"].includes(String(label).toLowerCase());

  return (
    <span className={`inline-flex items-center gap-2 font-terminal text-xs uppercase tracking-wider font-bold ${positive ? "text-[#43B89D]" : "text-[#8B2500]"}`}>
      <span className={`inline-block h-2 w-2 ${positive ? "bg-[#43B89D] copper-glow" : "bg-[#8B2500] rust-glow telemetry-blink"}`} />
      {label}
    </span>
  );
}

export default function StatusPage() {
  const [status, setStatus] = useState<StatusPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [model, setModel] = useState("llama3.2");
  const [prompt, setPrompt] = useState("Return a one-sentence sovereign acknowledgement.");
  const [probe, setProbe] = useState<ProbeResult | null>(null);
  const [probeError, setProbeError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/status", { cache: "no-store" });
      if (!response.ok) throw new Error(`Status request failed with ${response.status}`);
      setStatus(await response.json());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Status request failed");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/status", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Status request failed with ${response.status}`);
        return response.json() as Promise<StatusPayload>;
      })
      .then((payload) => {
        if (!cancelled) setStatus(payload);
      })
      .catch((caught: unknown) => {
        if (!cancelled) setError(caught instanceof Error ? caught.message : "Status request failed");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function runProbe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProbe(null);
    setProbeError(null);
    try {
      const response = await fetch("/api/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model, prompt, stream: false }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.detail ?? body.error ?? "Inference probe failed");
      setProbe(body);
    } catch (caught) {
      setProbeError(caught instanceof Error ? caught.message : "Inference probe failed");
    }
  }

  const nodes = status?.scheduler.nodes ?? [];

  return (
    <PageShell watermark="Status">
      <article className="mx-auto max-w-4xl space-y-16">
        <PageHeader
          kicker="SECTIO TELEMETRIA // PULSE CHECK"
          title="System Telemetry Chamber"
          description="Live diagnostic verification of Scheduler heartbeat, Zenoh P2P mesh connectivity, and end-to-end local inference."
          latinSeal="VITA ET PULSUS"
        />

        <div className="flex items-center justify-between border-b hairline-chalk pb-4">
          <button
            type="button"
            onClick={() => void refresh()}
            className="snap-invert border-2 border-[#43B89D] bg-black px-4 py-2 font-terminal text-xs uppercase tracking-[0.2em] text-[#43B89D] font-bold transition-none hover:bg-[#43B89D] hover:text-black"
          >
            {loading ? "PROBING HARDWARE..." : "&rarr; RE-POLL TELEMETRY"}
          </button>
          <span className="font-terminal text-xs text-[#808692]">
            {status?.checked_at ? `LAST PULSE: ${status.checked_at}` : "STANDBY"}
          </span>
        </div>

        {error && (
          <div className="border-2 border-[#8B2500] bg-[#0A0505] p-4 font-terminal text-xs text-[#8B2500]">
            [ ERROR: {error} ]
          </div>
        )}

        {/* Services Diagnostic Section */}
        <section className="space-y-6 border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-8">
          <div className="flex items-center justify-between border-b hairline-copper pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">01 // ORCHESTRATION & TRANSPORT</span>
            <span>AEAD ENCRYPTION</span>
          </div>

          <dl className="divide-y divide-zinc-900 font-terminal text-xs">
            <div className="flex flex-wrap items-center justify-between py-3">
              <dt className="text-[#F4F4F4]">
                SCHEDULER CORE
                <span className="ml-3 text-[#808692]">({status?.scheduler.environment ?? "STANDALONE"})</span>
              </dt>
              <dd><State value={status?.scheduler.status} /></dd>
            </div>
            <div className="flex flex-wrap items-center justify-between py-3">
              <dt className="text-[#F4F4F4]">
                ZENOH P2P TRANSPORT
                <span className="ml-3 text-[#808692]">({status?.scheduler.network?.mode ?? "ROUTER / P2P"})</span>
              </dt>
              <dd><State value={status?.scheduler.network?.connected} /></dd>
            </div>
            <div className="flex flex-wrap items-center justify-between py-3">
              <dt className="text-[#F4F4F4]">
                LOCAL COMPUTE NODE
                <span className="ml-3 text-[#808692]">({status?.node_configured ? "AUTHENTICATED" : "NODE_URL UNSET"})</span>
              </dt>
              <dd><State value={status?.node.status} /></dd>
            </div>
          </dl>
        </section>

        {/* Registered Nodes Mesh Section */}
        <section className="space-y-6 border border-[#8B2500]/50 bg-[#090707] p-6 sm:p-8">
          <div className="flex items-center justify-between border-b hairline-rust pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#8B2500]">02 // TRUSTED COVEN NODES</span>
            <span>AIRGAPPED QUORUM</span>
          </div>

          {nodes.length === 0 ? (
            <div className="p-4 border hairline-rust text-center font-terminal text-xs text-[#808692]">
              No remote physical nodes currently connected. Run <code className="text-[#43B89D]">./scripts/launch_host_node.sh</code> to register your hardware.
            </div>
          ) : (
            <ul className="divide-y divide-zinc-900 font-terminal text-xs">
              {nodes.map((node) => (
                <li key={node.node_id} className="flex flex-wrap items-center justify-between py-3">
                  <div>
                    <span className="text-[#F4F4F4] font-bold">{node.node_id}</span>
                    <span className="ml-3 text-[#808692]">{node.hostname} &bull; {node.region}</span>
                  </div>
                  <State value={node.status} />
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Ceremonic Inference Probe Section */}
        <section className="space-y-6 border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-8">
          <div className="flex items-center justify-between border-b hairline-copper pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">03 // HARDWARE INFERENCE PROBE</span>
            <span>DIRECT INJECTION</span>
          </div>

          <form onSubmit={runProbe} className="space-y-4 font-terminal text-xs">
            <div>
              <label className="block text-[#808692] uppercase tracking-[0.2em] mb-1">TARGET MODEL ID</label>
              <input
                required
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full border hairline-chalk bg-black p-3 text-[#F4F4F4] outline-none focus:border-[#43B89D]"
                placeholder="llama3.2:latest"
              />
            </div>
            <div>
              <label className="block text-[#808692] uppercase tracking-[0.2em] mb-1">DIAGNOSTIC PROMPT</label>
              <textarea
                required
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full min-h-20 border hairline-chalk bg-black p-3 text-[#F4F4F4] outline-none focus:border-[#43B89D]"
              />
            </div>
            <button
              type="submit"
              className="snap-invert border-2 border-[#43B89D] bg-black px-6 py-3 font-terminal text-xs uppercase tracking-[0.22em] text-[#43B89D] font-bold transition-none"
            >
              &rarr; INJECT TEST PROMPT
            </button>
          </form>

          {probeError && (
            <div className="border border-[#8B2500] bg-black p-4 font-terminal text-xs text-[#8B2500]">
              [ PROBE FAILURE: {probeError} ]
            </div>
          )}

          {probe && (
            <div className="border border-[#43B89D] bg-black p-4 space-y-2 font-terminal text-xs">
              <div className="flex items-center justify-between text-[#43B89D]">
                <span>NODE: {probe.node_id}</span>
                <span>STATUS 200 OK</span>
              </div>
              <p className="text-[#F4F4F4] leading-relaxed whitespace-pre-wrap">{probe.result.response}</p>
            </div>
          )}
        </section>
      </article>
    </PageShell>
  );
}

