"use client";

interface PlaygroundControlsProps {
  temperature: number;
  setTemperature: (v: number) => void;
  topP: number;
  setTopP: (v: number) => void;
  maxTokens: number;
  setMaxTokens: (v: number) => void;
  systemPrompt: string;
  setSystemPrompt: (v: string) => void;
  jwtToken: string;
  setJwtToken: (v: string) => void;
  disabled?: boolean;
}

export function PlaygroundControls({
  temperature,
  setTemperature,
  topP,
  setTopP,
  maxTokens,
  setMaxTokens,
  systemPrompt,
  setSystemPrompt,
  jwtToken,
  setJwtToken,
  disabled,
}: PlaygroundControlsProps) {
  return (
    <div className="border border-[#43B89D]/40 bg-black p-5 space-y-5 font-terminal">
      <div className="flex items-center justify-between border-b hairline-copper pb-2">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#808692]">
          Parameters &amp; Cryptographic Auth
        </h3>
        <span className="text-[9px] text-[#43B89D] uppercase">INFERENCE SPEC</span>
      </div>

      {/* System Prompt */}
      <div className="space-y-1.5">
        <label className="block text-[10px] uppercase tracking-wider text-[#808692]">
          System Directive
        </label>
        <textarea
          rows={3}
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          disabled={disabled}
          placeholder="You are a helpful assistant..."
          className="w-full border hairline-chalk bg-black px-3 py-2 text-xs text-[#F4F4F4] placeholder-[#808692] focus:border-[#43B89D] outline-none disabled:opacity-50 font-terminal resize-none"
        />
      </div>

      {/* Temperature Slider */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <label className="text-[10px] uppercase tracking-wider text-[#808692]">Thermal Entropy (Temp)</label>
          <span className="text-[#43B89D] font-bold">{temperature.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="0.0"
          max="2.0"
          step="0.05"
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          disabled={disabled}
          className="w-full accent-[#43B89D] bg-zinc-900 cursor-pointer disabled:cursor-not-allowed"
        />
        <div className="flex justify-between text-[9px] text-[#808692]">
          <span>0.0 (DETERMINISTIC)</span>
          <span>1.0 (BALANCED)</span>
          <span>2.0 (SURREAL)</span>
        </div>
      </div>

      {/* Top_P Slider */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <label className="text-[10px] uppercase tracking-wider text-[#808692]">Nucleus Boundary (Top-P)</label>
          <span className="text-[#43B89D] font-bold">{topP.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="0.0"
          max="1.0"
          step="0.05"
          value={topP}
          onChange={(e) => setTopP(parseFloat(e.target.value))}
          disabled={disabled}
          className="w-full accent-[#43B89D] bg-zinc-900 cursor-pointer disabled:cursor-not-allowed"
        />
      </div>

      {/* Max Tokens Slider */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <label className="text-[10px] uppercase tracking-wider text-[#808692]">Token Confinement Cap</label>
          <span className="text-[#43B89D] font-bold">{maxTokens}</span>
        </div>
        <input
          type="range"
          min="64"
          max="4096"
          step="64"
          value={maxTokens}
          onChange={(e) => setMaxTokens(parseInt(e.target.value, 10))}
          disabled={disabled}
          className="w-full accent-[#43B89D] bg-zinc-900 cursor-pointer disabled:cursor-not-allowed"
        />
      </div>

      {/* JWT Authorization Token Field */}
      <div className="space-y-1.5 pt-3 border-t hairline-chalk">
        <label className="block text-[10px] uppercase tracking-wider text-[#808692]">
          RS256 Bearer JWT Key
        </label>
        <input
          type="password"
          value={jwtToken}
          onChange={(e) => setJwtToken(e.target.value)}
          disabled={disabled}
          placeholder="Bearer eyJhbGciOiJSUzI1Ni..."
          className="w-full border hairline-chalk bg-black px-3 py-2 text-xs text-[#F4F4F4] placeholder-[#808692] focus:border-[#43B89D] outline-none disabled:opacity-50 font-terminal"
        />
        <p className="text-[9px] text-[#808692]">
          Sent to this site&apos;s same-origin /api/chat/completions proxy, which forwards it to the Scheduler. Leave empty to use the server&apos;s SCHEDULER_PLAYGROUND_JWT.
        </p>
      </div>
    </div>
  );
}

