"use client";

import { useEffect, useRef, useState } from "react";

interface LogEntry {
  id: string;
  timestamp: string;
  stream: "stdout" | "stderr" | "system";
  message: string;
  raw: string;
}

export function SandboxLogViewer() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [filterStream, setFilterStream] = useState<"all" | "stdout" | "stderr">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [autoScroll, setAutoScroll] = useState(true);
  const [streamState, setStreamState] = useState<"connecting" | "streaming" | "disconnected">("connecting");
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let eventSource: EventSource | null = null;

    try {
      eventSource = new EventSource("/api/sandbox/logs/stream");

      eventSource.onopen = () => {
        setStreamState("streaming");
      };

      eventSource.onmessage = (event) => {
        if (!event.data || event.data.startsWith(":")) return; // ignore keep-alives

        try {
          const parsed = JSON.parse(event.data);
          const entry = parsed.entry || {};
          const formattedLog = parsed.log || event.data;

          const newEntry: LogEntry = {
            id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: entry.timestamp || new Date().toISOString(),
            stream: entry.stream === "stderr" ? "stderr" : "stdout",
            message: entry.message || formattedLog,
            raw: formattedLog,
          };

          setLogs((prev) => [...prev.slice(-499), newEntry]);
        } catch {
          // Plain text log fallback
          const newEntry: LogEntry = {
            id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date().toISOString(),
            stream: "stdout",
            message: event.data,
            raw: event.data,
          };
          setLogs((prev) => [...prev.slice(-499), newEntry]);
        }
      };

      eventSource.onerror = () => {
        setStreamState("disconnected");
      };
    } catch {
      // EventSource initialization failed asynchronously or on unsupported environment
    }

    return () => {
      if (eventSource) {
        eventSource.close();
      }
    };
  }, []);

  useEffect(() => {
    if (autoScroll && logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  const filteredLogs = logs.filter((log) => {
    if (filterStream !== "all" && log.stream !== filterStream) return false;
    if (searchQuery && !log.raw.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <div className="border border-[#43B89D]/40 bg-black p-5 space-y-4 font-terminal">
      {/* Header Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b hairline-copper pb-3">
        <div className="flex items-center gap-3">
          <h3 className="font-gothic text-lg text-[#F4F4F4] font-normal">
            Sandbox Isolation Log Feed
          </h3>
          <span
            className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] uppercase tracking-wider ${
              streamState === "streaming"
                ? "border-[#43B89D] text-[#43B89D]"
                : "border-[#8B2500] text-[#8B2500]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 ${
                streamState === "streaming" ? "bg-[#43B89D] telemetry-blink" : "bg-[#8B2500]"
              }`}
            />
            {streamState === "streaming" ? "LIVE STREAM" : "DISCONNECTED"}
          </span>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {/* Stream Filter Buttons */}
          <div className="inline-flex border hairline-chalk">
            <button
              onClick={() => setFilterStream("all")}
              className={`px-2.5 py-1 text-[10px] uppercase tracking-wider transition-none ${
                filterStream === "all" ? "bg-[#43B89D] text-black font-bold" : "text-[#808692] hover:text-[#F4F4F4]"
              }`}
            >
              ALL
            </button>
            <button
              onClick={() => setFilterStream("stdout")}
              className={`border-l hairline-chalk px-2.5 py-1 text-[10px] uppercase tracking-wider transition-none ${
                filterStream === "stdout" ? "bg-[#43B89D] text-black font-bold" : "text-[#808692] hover:text-[#F4F4F4]"
              }`}
            >
              STDOUT
            </button>
            <button
              onClick={() => setFilterStream("stderr")}
              className={`border-l hairline-chalk px-2.5 py-1 text-[10px] uppercase tracking-wider transition-none ${
                filterStream === "stderr" ? "bg-[#8B2500] text-[#F4F4F4] font-bold" : "text-[#808692] hover:text-[#F4F4F4]"
              }`}
            >
              STDERR
            </button>
          </div>

          {/* Search Query Input */}
          <input
            type="text"
            placeholder="FILTER LOGS..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-36 sm:w-44 border hairline-chalk bg-black px-2.5 py-1 text-xs text-[#F4F4F4] placeholder-[#808692] outline-none focus:border-[#43B89D]"
          />

          {/* Auto Scroll Toggle */}
          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`border hairline-chalk px-2.5 py-1 text-[10px] uppercase tracking-wider transition-none ${
              autoScroll ? "border-[#43B89D] text-[#43B89D]" : "text-[#808692]"
            }`}
          >
            AUTO-SCROLL: {autoScroll ? "ON" : "OFF"}
          </button>

          {/* Clear Logs Button */}
          <button
            onClick={clearLogs}
            className="border hairline-rust px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#8B2500] hover:bg-[#8B2500] hover:text-[#F4F4F4] transition-none"
          >
            PURGE
          </button>
        </div>
      </div>

      {/* Terminal Display Container */}
      <div
        ref={logContainerRef}
        className="h-80 w-full overflow-y-auto border border-zinc-900 bg-black p-4 font-terminal text-xs text-[#F4F4F4] space-y-1 select-text"
      >
        {filteredLogs.length === 0 ? (
          <div className="flex h-full items-center justify-center text-[#808692] italic">
            [ No sandbox activity captured. Start node execution to stream isolated container logs. ]
          </div>
        ) : (
          filteredLogs.map((log) => (
            <div
              key={log.id}
              className={`flex gap-3 leading-relaxed hover:bg-zinc-950 px-1 py-0.5 ${
                log.stream === "stderr" ? "text-[#8B2500]" : "text-[#F4F4F4]"
              }`}
            >
              <span className="text-[#808692] shrink-0 text-[10px]">
                {log.timestamp.includes("T") ? log.timestamp.split("T")[1]?.slice(0, 8) : log.timestamp}
              </span>
              <span
                className={`uppercase font-bold text-[10px] shrink-0 ${
                  log.stream === "stderr" ? "text-[#8B2500]" : "text-[#43B89D]"
                }`}
              >
                [{log.stream}]
              </span>
              <span className="break-all whitespace-pre-wrap">{log.message}</span>
            </div>
          ))
        )}
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between text-[10px] text-[#808692] pt-1">
        <span>LOG BUFFER: {logs.length} / 500 MAXIMUM</span>
        <span>SANDBOX SECURITY: 512MB RAM &bull; 60s TIMEOUT &bull; NO NETWORK EGRESS</span>
      </div>
    </div>
  );
}
