"use client";

import { useEffect, useRef, useState } from "react";

const INVOCATION_CODE = `curl http://127.0.0.1:8000/v1/chat/completions \\
  -H "Authorization: Bearer $PI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "llama3.2:1b",
    "stream": true,
    "messages": [
      {
        "role": "user",
        "content": "Where is this prompt processed, and who holds the context?"
      }
    ],
    "temperature": 0.2
  }'`;

// A scripted preview, labelled as one on screen. A real reply streams the same
// way, token by token over SSE; the demo video shows one.
const ORACLE_RESPONSE =
  "Your Scheduler checked the key, picked a node that has llama3.2:1b, and sent the prompt down the session that node opened. Ollama on that machine generated this reply, which streamed back the same way. The meter recorded tokens and latency, not this text.";

export function InvocationsConsole() {
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<"idle" | "invoking" | "complete">("idle");
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearInterval(timer.current);
    };
  }, []);

  const runInvocation = () => {
    if (timer.current !== null) window.clearInterval(timer.current);
    setStatus("invoking");
    setOutput("");
    let i = 0;
    timer.current = window.setInterval(() => {
      i += 1;
      setOutput(ORACLE_RESPONSE.slice(0, i));
      if (i >= ORACLE_RESPONSE.length) {
        if (timer.current !== null) window.clearInterval(timer.current);
        timer.current = null;
        setStatus("complete");
      }
    }, 16);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(INVOCATION_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative bg-black text-[#F4F4F4] py-28 border-t hairline-copper">
      {/* Faraday Wire Background */}
      <div className="pointer-events-none absolute inset-0 grid-faraday opacity-25" aria-hidden />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 items-center">
          {/* Left Column: Local Gateway Treatise */}
          <div>
            <div className="flex items-center gap-3 font-terminal text-[0.7rem] uppercase tracking-[0.35em] text-[#43B89D]">
              <span className="inline-block h-2 w-2 bg-[#43B89D] copper-glow" />
              <span>SECTION 04 // OPENAI-COMPATIBLE GATEWAY</span>
            </div>

            <h2 className="mt-4 font-gothic text-4xl sm:text-6xl text-[#F4F4F4] font-normal leading-[1.05]">
              Standard OpenAI API.
              <br />
              <span className="text-[#43B89D]">One Changed URL.</span>
            </h2>

            <p className="mt-6 font-terminal text-sm leading-relaxed text-[#808692]">
              Any agent, CLI, or IDE that speaks the OpenAI protocol connects immediately.
              Point the base URL at your Scheduler (<code>127.0.0.1:8000/v1</code>) and use a key it
              issued. The stock <code>openai</code> SDK works unchanged. No proprietary SDK, no cloud proxy.
            </p>

            <div className="mt-8 border border-[#43B89D]/40 bg-[#07090C] p-4 font-terminal text-xs text-[#43B89D] space-y-2">
              <div className="flex items-center justify-between">
                <span>GATEWAY OVERHEAD:</span>
                <span className="text-[#F4F4F4] font-bold">~15 MS TO FIRST TOKEN</span>
              </div>
              <div className="flex items-center justify-between">
                <span>TRANSPORT ENCRYPTION:</span>
                <span className="text-[#F4F4F4]">ZENOH, AES-256-GCM ENVELOPES</span>
              </div>
              <div className="flex items-center justify-between">
                <span>AUTHENTICATION:</span>
                <span className="text-[#F4F4F4]">RS256 JWT, PER TENANT</span>
              </div>
            </div>
          </div>

          {/* Right Column: Exposed Terminal Interface */}
          <div className="border-2 border-[#43B89D] bg-[#07080A] shadow-[0_0_40px_rgba(67,184,157,0.1)]">
            {/* Terminal Header Bar */}
            <div className="flex items-center justify-between border-b hairline-copper px-5 py-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692] bg-black">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 bg-[#43B89D] rounded-none" />
                <span className="text-[#F4F4F4]">TERMINAL // PORT 8000</span>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="snap-invert border hairline-chalk px-2 py-0.5 text-[0.6rem] text-[#F4F4F4] hover:bg-[#F4F4F4] hover:text-black"
                >
                  {copied ? "[COPIED TO CLIPBOARD]" : "[COPY CURL]"}
                </button>
              </div>
            </div>

            {/* Code Invocation Body */}
            <div className="p-6 space-y-6">
              <pre className="overflow-x-auto font-terminal text-xs text-[#F4F4F4]/90 leading-relaxed bg-black/60 p-4 border hairline-chalk">
                <code>{INVOCATION_CODE}</code>
              </pre>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={runInvocation}
                  className="snap-invert inline-flex h-11 items-center gap-3 border-2 border-[#43B89D] bg-black px-6 font-terminal text-xs uppercase tracking-[0.22em] text-[#43B89D] font-bold"
                >
                  {status === "idle"
                    ? "\u2192 PLAY SCRIPTED PREVIEW"
                    : status === "invoking"
                    ? "STREAMING..."
                    : "\u2192 REPLAY"}
                </button>
                <div className="font-terminal text-[0.65rem] text-[#808692] uppercase tracking-[0.15em]">
                  [ SCRIPTED, NOT A LIVE CALL ]
                </div>
              </div>

              {/* Streaming Oracle Response */}
              <div className="border-t hairline-copper pt-4 min-h-[100px]">
                <div className="flex items-center justify-between font-terminal text-[0.65rem] uppercase tracking-[0.2em] text-[#808692]">
                  <span>RESPONSE STREAM:</span>
                  <span className="text-[#43B89D]">PREVIEW</span>
                </div>
                <p className="mt-3 font-terminal text-xs sm:text-sm leading-relaxed text-[#F4F4F4]">
                  {output}
                  {status === "invoking" && (
                    <span className="cursor-blink ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-[#43B89D]" />
                  )}
                  {status === "idle" && (
                    <span className="text-[#808692] italic">[ Awaiting transmission trigger... ]</span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
