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
          kicker="CONTRIBUTOR DASHBOARD // LOCAL NODE HARNESS"
          title="Host Contributor Dashboard"
          description="Monitor real-time host hardware telemetry, control background runtime execution, verify AEAD encryption status, and view Docker sandbox container logs."
          badge="[HOST.CONTROL]"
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
            <span className="text-[#8B2500]">02 // HARDWARE TELEMETRY GAUGES</span>
            {loading ? (
              <span className="text-[#8B2500] animate-pulse">POLLING HARDWARE...</span>
            ) : (
              <span className="text-[#43B89D]">STREAMING ACTIVE</span>
            )}
          </div>
          <TelemetryGauges telemetry={telemetry} />
        </section>

        {/* Docker Sandbox Logs Section */}
        <section className="border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b hairline-copper pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">03 // DOCKER SANDBOX ISOLATION LOGS</span>
            <span>CONTAINER OUTPUT</span>
          </div>
          <SandboxLogViewer />
        </section>

        {/* Node Daemon Hosting Instructions Manual */}
        <section className="border border-[#8B2500]/50 bg-[#090707] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b hairline-rust pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#8B2500]">04 // NODE HOSTING &amp; DAEMON COMMAND MANUAL</span>
            <span>CLI SPECIFICATIONS</span>
          </div>

          <div className="space-y-4 font-terminal text-xs text-[#808692]">
            <p className="text-[#F4F4F4] text-sm">
              To host a compute node on your workstation, rig, or home server and connect to this dashboard:
            </p>

            <div className="grid gap-4 md:grid-cols-2 pt-2">
              <div className="border hairline-chalk bg-black p-4 space-y-2">
                <div className="text-[#43B89D] text-[0.7rem] font-bold uppercase tracking-wider">
                  [ OPTION 1: BACKGROUND DAEMON LAUNCHER ]
                </div>
                <p className="text-[0.68rem] text-[#808692]">
                  Recommended for persistent background worker operation:
                </p>
                <pre className="overflow-x-auto bg-[#07090C] p-3 text-[#F4F4F4] border hairline-chalk text-[0.68rem]">
                  <code>{`# Start the node daemon in background
./scripts/launch_host_node.sh start

# Check status & PID
./scripts/launch_host_node.sh status

# Follow live daemon logs
./scripts/launch_host_node.sh logs

# Gracefully stop daemon
./scripts/launch_host_node.sh stop`}</code>
                </pre>
              </div>

              <div className="border hairline-chalk bg-black p-4 space-y-2">
                <div className="text-[#8B2500] text-[0.7rem] font-bold uppercase tracking-wider">
                  [ OPTION 2: DIRECT FOREGROUND CLI ]
                </div>
                <p className="text-[0.68rem] text-[#808692]">
                  Recommended for interactive development &amp; debugging:
                </p>
                <pre className="overflow-x-auto bg-[#07090C] p-3 text-[#F4F4F4] border hairline-chalk text-[0.68rem]">
                  <code>{`cd packages/node
source .venv/bin/activate

# Launch CLI binary directly
public-intelligence-node --host 0.0.0.0 --port 8080

# Or execute with python module
python3 -m node.main --host 0.0.0.0 --port 8080`}</code>
                </pre>
              </div>
            </div>

            <div className="mt-4 border border-[#43B89D]/40 bg-[#07090C] p-4 space-y-2 text-[0.68rem]">
              <div className="text-[#43B89D] font-bold uppercase tracking-wider">
                CORE CONFIGURATION ENVIRONMENT (packages/node/.env)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-[#F4F4F4]">
                <div><span className="text-[#808692]">SCHEDULER_URL:</span> http://localhost:8000</div>
                <div><span className="text-[#808692]">NODE_PORT:</span> 8080</div>
                <div><span className="text-[#808692]">OLLAMA_BASE_URL:</span> http://localhost:11434</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

