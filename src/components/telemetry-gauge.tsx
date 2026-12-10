"use client";

import { useEffect, useState } from "react";

export interface TelemetryData {
  node_id: string;
  cpu_utilization: number;
  ram_used_bytes: number;
  ram_total_bytes: number;
  gpu_utilization?: number;
  vram_used_bytes: number;
  vram_total_bytes: number;
  wan_connected: boolean;
  status: string;
  last_updated?: string | number;
  telemetry_count?: number;
}

interface TelemetryGaugesProps {
  telemetry: TelemetryData;
}

function formatBytesToGB(bytes: number): string {
  if (!bytes || bytes <= 0) return "0.00 GB";
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + " GB";
}

function getProgressColor(percentage: number): string {
  if (percentage >= 90) return "bg-[#8B2500]";
  if (percentage >= 70) return "bg-[#E87A2A]";
  return "bg-[#43B89D]";
}

export function TelemetryGauges({ telemetry }: TelemetryGaugesProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const cpuPct = Math.min(100, Math.max(0, telemetry.cpu_utilization || 0));
  
  const ramTotal = telemetry.ram_total_bytes || 1;
  const ramUsed = telemetry.ram_used_bytes || 0;
  const ramPct = Math.min(100, Math.max(0, (ramUsed / ramTotal) * 100));

  const vramTotal = telemetry.vram_total_bytes || 1;
  const vramUsed = telemetry.vram_used_bytes || 0;
  const vramPct = Math.min(100, Math.max(0, (vramUsed / vramTotal) * 100));

  // Heartbeat staleness check
  const lastTs = telemetry.last_updated
    ? new Date(telemetry.last_updated).getTime()
    : now;
  const deltaSec = Math.max(0, (now - lastTs) / 1000);

  let heartbeatStatus = "GROUNDED (<5s)";
  let heartbeatColor = "text-[#43B89D] border-[#43B89D] bg-black";
  if (!telemetry.last_updated) {
    heartbeatStatus = "NO SAMPLE YET";
    heartbeatColor = "text-[#808692] border-zinc-800 bg-black";
  } else if (deltaSec > 15) {
    heartbeatStatus = "STALE (>15s)";
    heartbeatColor = "text-[#8B2500] border-[#8B2500] bg-black";
  } else if (deltaSec > 5) {
    heartbeatStatus = "LAGGING (<15s)";
    heartbeatColor = "text-[#E87A2A] border-[#E87A2A] bg-black";
  }

  const aeadVerified = Boolean(telemetry.last_updated) && deltaSec <= 30;

  return (
    <div className="space-y-6 font-terminal">
      {/* Primary Hardware Gauges */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* CPU Utilization */}
        <div className="border border-[#43B89D]/40 bg-black p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider text-[#808692]">
              CPU Current
            </span>
            <span className="text-sm font-bold text-[#F4F4F4]">
              {cpuPct.toFixed(1)}%
            </span>
          </div>
          <div className="mt-3 h-2 w-full bg-zinc-950 border hairline-chalk">
            <div
              className={`h-full transition-all duration-300 ${getProgressColor(cpuPct)}`}
              style={{ width: `${cpuPct}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-[#808692]">
            <span>0%</span>
            <span>HOST LOAD</span>
            <span>100%</span>
          </div>
        </div>

        {/* RAM Usage */}
        <div className="border border-[#43B89D]/40 bg-black p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider text-[#808692]">
              Host RAM Bus
            </span>
            <span className="text-sm font-bold text-[#F4F4F4]">
              {formatBytesToGB(ramUsed)} / {formatBytesToGB(ramTotal)}
            </span>
          </div>
          <div className="mt-3 h-2 w-full bg-zinc-950 border hairline-chalk">
            <div
              className={`h-full transition-all duration-300 ${getProgressColor(ramPct)}`}
              style={{ width: `${ramPct}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-[#808692]">
            <span>0 GB</span>
            <span>{ramPct.toFixed(1)}% OCCUPIED</span>
            <span>{formatBytesToGB(ramTotal)}</span>
          </div>
        </div>

        {/* VRAM Allocation */}
        <div className="border border-[#8B2500]/50 bg-black p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider text-[#808692]">
              GPU VRAM Ward
            </span>
            <span className="text-sm font-bold text-[#43B89D]">
              {formatBytesToGB(vramUsed)} / {formatBytesToGB(vramTotal)}
            </span>
          </div>
          <div className="mt-3 h-2 w-full bg-zinc-950 border hairline-chalk">
            <div
              className={`h-full transition-all duration-300 ${getProgressColor(vramPct)}`}
              style={{ width: `${vramPct}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-[#808692]">
            <span>0 GB</span>
            <span>{vramPct.toFixed(1)}% ALLOCATED</span>
            <span>{formatBytesToGB(vramTotal)}</span>
          </div>
        </div>
      </div>

      {/* Network & Security Telemetry Matrix */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* AEAD Encrypted Telemetry Card */}
        <div className="border border-[#43B89D]/40 bg-black p-5">
          <div className="flex items-center justify-between border-b hairline-copper pb-2">
            <span className="text-[10px] uppercase tracking-wider text-[#808692]">
              AEAD Telemetry Guard
            </span>
            <span className="border border-[#43B89D] px-2 py-0.5 text-[10px] text-[#43B89D] uppercase">
              AES-256-GCM
            </span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#808692]">Envelope Check:</span>
              <span className="text-[#808692]">by the Scheduler, not shown here</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#808692]">Last Sample:</span>
              <span className={aeadVerified ? "text-[#F4F4F4]" : "text-[#8B2500]"}>
                {!telemetry.last_updated ? "none yet" : aeadVerified ? "Fresh (<= 30.0s)" : "Stale (> 30.0s)"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#808692]">Payload Frames:</span>
              <span className="text-[#F4F4F4]">{telemetry.telemetry_count ?? 0} frames</span>
            </div>
          </div>
        </div>

        {/* Heartbeat Latency Pulse */}
        <div className="border border-[#8B2500]/50 bg-black p-5">
          <div className="flex items-center justify-between border-b hairline-rust pb-2">
            <span className="text-[10px] uppercase tracking-wider text-[#808692]">
              Heartbeat Vitality
            </span>
            <span className={`border px-2 py-0.5 text-[10px] uppercase tracking-wider ${heartbeatColor}`}>
              {heartbeatStatus}
            </span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#808692]">Pulse Delta &Delta;t:</span>
              <span className="text-[#F4F4F4]">{telemetry.last_updated ? `${deltaSec.toFixed(1)}s elapsed` : "\u2014"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#808692]">Eviction Threshold:</span>
              <span className="text-[#808692]">90s at the Scheduler (default)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#808692]">Dynamic Herd:</span>
              <span className="text-[#808692]">not reported here</span>
            </div>
          </div>
        </div>

        {/* Mesh session to the Scheduler */}
        <div className="border hairline-chalk bg-black p-5">
          <div className="flex items-center justify-between border-b hairline-chalk pb-2">
            <span className="text-[10px] uppercase tracking-wider text-[#808692]">
              Scheduler Mesh Session
            </span>
            <span
              className={`border px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                telemetry.wan_connected
                  ? "border-[#43B89D] text-[#43B89D]"
                  : "border-zinc-800 text-[#808692]"
              }`}
            >
              {telemetry.wan_connected ? "CONNECTED" : "NOT CONNECTED"}
            </span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#808692]">Transport:</span>
              <span className="text-[#F4F4F4]">Zenoh, outbound</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#808692]">Gossip Scouting:</span>
              <span className="text-[#808692]">not reported here</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#808692]">Flow Control:</span>
              <span className="text-[#808692]">not reported here</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
