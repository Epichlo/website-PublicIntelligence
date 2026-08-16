"use client";

import { useState } from "react";

interface NodeControlToggleProps {
  status: "ready" | "running" | "stopped" | "unreachable" | "transitioning";
  nodeId?: string;
  onStatusChange?: (newStatus: "ready" | "running" | "stopped" | "unreachable") => void;
}

export function NodeControlToggle({
  status,
  nodeId = "local-host-node",
  onStatusChange,
}: NodeControlToggleProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isRunning = status === "running" || status === "ready";

  const handleToggle = async () => {
    setLoading(true);
    setError(null);
    const targetAction = isRunning ? "stop" : "start";

    try {
      const response = await fetch("/api/node/control", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: targetAction }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail || `Node control call failed (${response.status})`);
      }

      const result = await response.json();
      const nextStatus = result.runtime_running ? "running" : "stopped";
      if (onStatusChange) {
        onStatusChange(nextStatus);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to communicate with node API");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-[#43B89D]/40 bg-black p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="font-gothic text-xl sm:text-2xl text-[#F4F4F4] font-normal">
              Host Execution Relay
            </h2>
            <span
              className={`inline-flex items-center gap-2 border px-2.5 py-0.5 font-terminal text-[0.65rem] uppercase tracking-wider font-bold ${
                isRunning
                  ? "border-[#43B89D] bg-black text-[#43B89D]"
                  : status === "unreachable"
                  ? "border-[#8B2500] bg-black text-[#8B2500]"
                  : "border-zinc-800 bg-black text-[#808692]"
              }`}
            >
              <span
                className={`h-2 w-2 ${
                  isRunning
                    ? "bg-[#43B89D] copper-glow telemetry-blink"
                    : status === "unreachable"
                    ? "bg-[#8B2500] rust-glow"
                    : "bg-zinc-700"
                }`}
              />
              {isRunning
                ? "ACTIVE RUNTIME // BOUND"
                : status === "unreachable"
                ? "UNREACHABLE // SEVERED"
                : "DORMANT // AIRGAPPED"}
            </span>
          </div>
          <p className="mt-2 text-xs text-[#808692] font-terminal tracking-wider">
            LOCAL NODE ID: <span className="text-[#43B89D] font-bold">{nodeId}</span>
          </p>
        </div>

        <div className="flex items-center gap-3 font-terminal text-xs">
          <button
            onClick={handleToggle}
            disabled={loading || status === "unreachable"}
            className={`snap-invert border-2 px-6 py-2.5 uppercase tracking-[0.2em] font-bold transition-none disabled:opacity-40 disabled:cursor-not-allowed ${
              isRunning
                ? "border-[#8B2500] bg-black text-[#8B2500] hover:bg-[#8B2500] hover:text-[#F4F4F4]"
                : "border-[#43B89D] bg-black text-[#43B89D] hover:bg-[#43B89D] hover:text-black"
            }`}
          >
            {loading ? (
              "PROCESSING RELAY..."
            ) : isRunning ? (
              "&rarr; SEVER RUNTIME"
            ) : (
              "&rarr; CONSECRATE NODE"
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-4 border border-[#8B2500] bg-[#0A0505] p-3 font-terminal text-xs text-[#8B2500]">
          [ RELAY FAULT: {error} ]
        </div>
      )}
    </div>
  );
}

