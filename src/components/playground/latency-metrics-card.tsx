"use client";

export interface LatencyMetrics {
  ttftMs: number | null;
  tokensPerSec: number | null;
  elapsedTimeSec: number | null;
  promptTokens: number;
  completionTokens: number;
}

interface LatencyMetricsCardProps {
  metrics: LatencyMetrics;
  isStreaming?: boolean;
}

export function LatencyMetricsCard({ metrics, isStreaming }: LatencyMetricsCardProps) {
  return (
    <div className="space-y-4 font-terminal">
      <div className="flex items-center justify-between border-b hairline-copper pb-2">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#808692]">
          Galvanic Latency Metrics
        </h3>
        {isStreaming && (
          <span className="flex items-center gap-1.5 text-[10px] text-[#43B89D] uppercase tracking-wider font-bold">
            <span className="h-1.5 w-1.5 bg-[#43B89D] copper-glow telemetry-blink" />
            STREAMING
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {/* Time to First Token (TTFT) */}
        <div className="border border-[#43B89D]/40 bg-black p-3 text-center">
          <span className="block text-[9px] uppercase tracking-wider text-[#808692]">
            TTFT
          </span>
          <span className="mt-1 block text-base font-bold text-[#43B89D]">
            {metrics.ttftMs !== null ? `${metrics.ttftMs.toFixed(0)}ms` : "--"}
          </span>
          <span className="text-[9px] text-[#808692]">1st Token</span>
        </div>

        {/* Tokens / Sec Generation Speed */}
        <div className="border hairline-chalk bg-black p-3 text-center">
          <span className="block text-[9px] uppercase tracking-wider text-[#808692]">
            Throughput
          </span>
          <span className="mt-1 block text-base font-bold text-[#F4F4F4]">
            {metrics.tokensPerSec !== null ? `${metrics.tokensPerSec.toFixed(1)}` : "--"}
          </span>
          <span className="text-[9px] text-[#808692]">tok / sec</span>
        </div>

        {/* Elapsed Time */}
        <div className="border border-[#8B2500]/50 bg-black p-3 text-center">
          <span className="block text-[9px] uppercase tracking-wider text-[#808692]">
            Elapsed
          </span>
          <span className="mt-1 block text-base font-bold text-[#8B2500]">
            {metrics.elapsedTimeSec !== null ? `${metrics.elapsedTimeSec.toFixed(2)}s` : "--"}
          </span>
          <span className="text-[9px] text-[#808692]">Duration</span>
        </div>
      </div>

      {/* Token Counts breakdown */}
      <div className="flex justify-between items-center text-[10px] pt-1 text-[#808692] border-t hairline-chalk">
        <span>PROMPT: <strong className="text-[#F4F4F4]">{metrics.promptTokens}</strong></span>
        <span>OUTPUT: <strong className="text-[#F4F4F4]">{metrics.completionTokens}</strong></span>
        <span>TOTAL: <strong className="text-[#43B89D]">{metrics.promptTokens + metrics.completionTokens}</strong></span>
      </div>
    </div>
  );
}

