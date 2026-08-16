"use client";

import { useEffect, useState } from "react";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { NodeControlToggle } from "@/components/node-control-toggle";
import { TelemetryGauges, TelemetryData } from "@/components/telemetry-gauge";
import { SandboxLogViewer } from "@/components/sandbox-log-viewer";

const defaultTelemetry: TelemetryData = {
  node_id: "local-host-node",
  cpu_utilization: 0,
  ram_used_bytes: 0,
  ram_total_bytes: 16 * 1024 * 1024 * 1024,
  gpu_utilization: 0,
  vram_used_bytes: 0,
  vram_total_bytes: 8 * 1024 * 1024 * 1024,
  wan_connected: false,
  status: "stopped",
  last_updated: new Date().toISOString(),
  telemetry_count: 0,
};

export default function DashboardPage() {
  const [telemetry, setTelemetry] = useState<TelemetryData>(defaultTelemetry);
  const [loading, setLoading] = useState(true);
  const [nodeStatus, setNodeStatus] = useState<"ready" | "running" | "stopped" | "unreachable">("stopped");

  useEffect(() => {
    let isMounted = true;

    const runFetch = async () => {
      try {
        const res = await fetch("/api/node/telemetry", { cache: "no-store" });
        if (res.ok && isMounted) {
          const data = await res.json();
          setTelemetry((prev) => ({
            ...data,
            last_updated: new Date().toISOString(),
            telemetry_count: (prev.telemetry_count || 0) + 1,
          }));
          if (data.status === "ready" || data.status === "running") {
            setNodeStatus("running");
          } else if (data.status === "stopped") {
            setNodeStatus("stopped");
          } else {
            setNodeStatus("unreachable");
          }
        } else if (isMounted) {
          setNodeStatus("unreachable");
        }
      } catch {
        if (isMounted) {
          setNodeStatus("unreachable");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    runFetch();
    const interval = setInterval(runFetch, 2500);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const handleStatusChange = (newStatus: "ready" | "running" | "stopped" | "unreachable") => {
    setNodeStatus(newStatus);
  };

  return (
    <PageShell watermark="Sanctum">
      <div className="space-y-12 max-w-5xl mx-auto">
        <PageHeader
          kicker="SECTIO TELEMETRIA // LOCAL SILICON SANCTUM"
          title="Host Contributor Sanctum"
          description="Monitor real-time host hardware telemetry, control background runtime execution, verify AEAD encryption status, and view Docker sandbox container logs."
          latinSeal="SANCTUM SILICII"
        />

        {/* Host Control Toggle */}
        <section className="border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-8">
          <div className="flex items-center justify-between border-b hairline-copper pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692] mb-6">
            <span className="text-[#43B89D]">01 // RUNTIME CONTROL RELAY</span>
            <span>PROCESS HARNESS</span>
          </div>
          <NodeControlToggle
            status={nodeStatus}
            nodeId={telemetry.node_id}
            onStatusChange={handleStatusChange}
          />
        </section>

        {/* Telemetry Gauges Section */}
        <section className="border border-[#8B2500]/50 bg-[#090707] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b hairline-rust pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#8B2500]">02 // GALVANIC TELEMETRY COILS</span>
            {loading ? (
              <span className="text-[#8B2500] animate-pulse">POLLING SILICON...</span>
            ) : (
              <span className="text-[#43B89D]">STREAMING ACTIVE</span>
            )}
          </div>
          <TelemetryGauges telemetry={telemetry} />
        </section>

        {/* Docker Sandbox Logs Section */}
        <section className="border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b hairline-copper pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">03 // DOCKER SANDBOX CONTAINMENT LOGS</span>
            <span>AIRGAPPED OUTPUT</span>
          </div>
          <SandboxLogViewer />
        </section>
      </div>
    </PageShell>
  );
}

