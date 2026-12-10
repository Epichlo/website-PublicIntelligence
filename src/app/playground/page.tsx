"use client";

import { useRef, useState } from "react";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { ModelSelector } from "@/components/playground/model-selector";
import { LatencyMetricsCard, LatencyMetrics } from "@/components/playground/latency-metrics-card";
import { ErrorRateLimitBanner, PlaygroundError } from "@/components/playground/error-rate-limit-banner";
import { PlaygroundControls } from "@/components/playground/playground-controls";
import { ChatMessages, ChatMessage } from "@/components/playground/chat-messages";
import { PromptInput } from "@/components/playground/prompt-input";

function estimateTokens(text: string): number {
  if (!text) return 0;
  return Math.max(1, Math.floor(text.length / 4));
}

export default function PlaygroundPage() {
  const [selectedModel, setSelectedModel] = useState("llama3");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [temperature, setTemperature] = useState(0.7);
  const [topP, setTopP] = useState(0.9);
  const [maxTokens, setMaxTokens] = useState(1024);
  const [systemPrompt, setSystemPrompt] = useState(
    "You are a helpful, respectful, and honest assistant serving requests on a self-hosted Public Intelligence network."
  );
  const [jwtToken, setJwtToken] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorState, setErrorState] = useState<PlaygroundError | null>(null);

  const [metrics, setMetrics] = useState<LatencyMetrics>({
    ttftMs: null,
    tokensPerSec: null,
    elapsedTimeSec: null,
    promptTokens: 0,
    completionTokens: 0,
  });

  const abortControllerRef = useRef<AbortController | null>(null);

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsGenerating(false);
  };

  const handleSendPrompt = async (promptText: string) => {
    setErrorState(null);
    setIsGenerating(true);

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: "user",
      content: promptText,
      timestamp: new Date().toLocaleTimeString(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);

    // Prepare assistant placeholder message
    const assistantId = `ast-${Date.now()}`;
    const assistantPlaceholder: ChatMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages([...updatedMessages, assistantPlaceholder]);

    // Build payload messages including system prompt if provided
    const payloadMessages = [];
    if (systemPrompt.trim()) {
      payloadMessages.push({ role: "system", content: systemPrompt.trim() });
    }
    for (const m of updatedMessages) {
      payloadMessages.push({ role: m.role, content: m.content });
    }

    const estimatedPromptTokens = estimateTokens(
      payloadMessages.map((m) => m.content).join(" ")
    );

    setMetrics({
      ttftMs: null,
      tokensPerSec: null,
      elapsedTimeSec: 0,
      promptTokens: estimatedPromptTokens,
      completionTokens: 0,
    });

    const startTime = Date.now();
    let firstTokenTime: number | null = null;
    let accumulatedText = "";
    let completionTokenCount = 0;

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      if (jwtToken.trim()) {
        headers["Authorization"] = jwtToken.startsWith("Bearer ")
          ? jwtToken.trim()
          : `Bearer ${jwtToken.trim()}`;
      }

      const response = await fetch("/api/chat/completions", {
        method: "POST",
        headers,
        body: JSON.stringify({
          model: selectedModel,
          messages: payloadMessages,
          stream: true,
          temperature,
          top_p: topP,
          max_tokens: maxTokens,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errText = await response.text();
        let errMsg = errText;
        try {
          const parsed = JSON.parse(errText);
          const rawDetail = parsed.detail ?? parsed.error ?? errText;
          if (typeof rawDetail === "string") {
            errMsg = rawDetail;
          } else if (Array.isArray(rawDetail)) {
            errMsg = rawDetail
              .map((item: any) =>
                typeof item === "string"
                  ? item
                  : item?.msg
                  ? `${item.loc ? item.loc.join(".") + ": " : ""}${item.msg}`
                  : JSON.stringify(item)
              )
              .join("; ");
          } else if (typeof rawDetail === "object" && rawDetail !== null) {
            errMsg = (rawDetail as any).message || (rawDetail as any).msg || JSON.stringify(rawDetail);
          }
        } catch {
          // ignore
        }

        setErrorState({
          statusCode: response.status,
          message: typeof errMsg === "string" ? errMsg : JSON.stringify(errMsg),
        });

        // Remove empty assistant placeholder on error
        setMessages(updatedMessages);
        setIsGenerating(false);
        return;
      }

      if (!response.body) {
        throw new Error("No response body received from server");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || !trimmed.startsWith("data: ")) continue;

          const dataStr = trimmed.slice(6).trim();
          if (dataStr === "[DONE]") break;

          try {
            const parsed = JSON.parse(dataStr);
            const deltaContent =
              parsed.choices?.[0]?.delta?.content ||
              parsed.choices?.[0]?.text ||
              "";

            if (deltaContent) {
              if (firstTokenTime === null) {
                firstTokenTime = Date.now();
                const ttft = firstTokenTime - startTime;
                setMetrics((prev) => ({ ...prev, ttftMs: ttft }));
              }

              accumulatedText += deltaContent;
              completionTokenCount += estimateTokens(deltaContent);

              const now = Date.now();
              const elapsedSec = Math.max(0.01, (now - startTime) / 1000);
              const speed = completionTokenCount / elapsedSec;

              setMetrics((prev) => ({
                ...prev,
                elapsedTimeSec: elapsedSec,
                tokensPerSec: speed,
                completionTokens: completionTokenCount,
              }));

              // Update assistant message text in real time
              setMessages((prevMsgs) =>
                prevMsgs.map((m) =>
                  m.id === assistantId ? { ...m, content: accumulatedText } : m
                )
              );
            }
          } catch {
            // Raw text delta fallback
            if (dataStr && dataStr !== "[DONE]") {
              accumulatedText += dataStr;
              setMessages((prevMsgs) =>
                prevMsgs.map((m) =>
                  m.id === assistantId ? { ...m, content: accumulatedText } : m
                )
              );
            }
          }
        }
      }

      const finalElapsed = (Date.now() - startTime) / 1000;
      setMetrics((prev) => ({
        ...prev,
        elapsedTimeSec: finalElapsed,
        tokensPerSec:
          completionTokenCount > 0 ? completionTokenCount / Math.max(0.01, finalElapsed) : 0,
      }));
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") {
        // User manually stopped streaming
      } else {
        setErrorState({
          statusCode: 500,
          message: err instanceof Error ? err.message : "Inference stream failed",
        });
      }
    } finally {
      setIsGenerating(false);
      abortControllerRef.current = null;
    }
  };

  const handleClearMessages = () => {
    setMessages([]);
    setErrorState(null);
    setMetrics({
      ttftMs: null,
      tokensPerSec: null,
      elapsedTimeSec: null,
      promptTokens: 0,
      completionTokens: 0,
    });
  };

  return (
    <PageShell watermark="Oraculum">
      <div className="space-y-10 max-w-6xl mx-auto">
        {/* Header Title */}
        <PageHeader
          kicker="API TESTING // INTERACTIVE PLAYGROUND"
          title="Interactive Requester Playground"
          description="Test real-time token generation via the OpenAI-compatible REST API Gateway (POST /v1/chat/completions). Prompts go to your own Scheduler and the node it picks; no third-party API sees them."
          badge="[PLAYGROUND.v1]"
        />

        {/* Error / Rate Limit Alert Banner */}
        <ErrorRateLimitBanner error={errorState} onDismiss={() => setErrorState(null)} />

        {/* Main Playground Split Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Column: Chat Area (2 cols) */}
          <div className="lg:col-span-2 space-y-4 border border-[#43B89D]/40 bg-[#07090C] p-5 sm:p-6">
            <div className="flex items-center justify-between border-b hairline-copper pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
              <span className="text-[#43B89D]">01 // LIVE INFERENCE STREAM</span>
              <span>SSE STREAMING</span>
            </div>

            <ChatMessages
              messages={messages}
              isStreaming={isGenerating}
              onClearMessages={handleClearMessages}
            />

            <PromptInput
              onSubmit={handleSendPrompt}
              onStop={handleStop}
              isGenerating={isGenerating}
            />
          </div>

          {/* Right Column: Model Selector, Telemetry Metrics & Parameter Drawer (1 col) */}
          <div className="space-y-6">
            {/* Model Selector Card */}
            <div className="border border-[#8B2500]/50 bg-[#090707] p-5">
              <div className="border-b hairline-rust pb-2 font-terminal text-[0.65rem] uppercase tracking-[0.2em] text-[#8B2500] mb-3">
                [ TARGET MODEL SELECTOR ]
              </div>
              <ModelSelector
                value={selectedModel}
                onChange={setSelectedModel}
                disabled={isGenerating}
              />
            </div>

            {/* Latency Metrics Card */}
            <div className="border border-[#43B89D]/40 bg-[#07090C] p-5">
              <LatencyMetricsCard metrics={metrics} isStreaming={isGenerating} />
            </div>

            {/* Inference Parameters Controls */}
            <div className="border hairline-chalk bg-black p-5">
              <PlaygroundControls
                temperature={temperature}
                setTemperature={setTemperature}
                topP={topP}
                setTopP={setTopP}
                maxTokens={maxTokens}
                setMaxTokens={setMaxTokens}
                systemPrompt={systemPrompt}
                setSystemPrompt={setSystemPrompt}
                jwtToken={jwtToken}
                setJwtToken={setJwtToken}
                disabled={isGenerating}
              />
            </div>
          </div>
        </div>

        {/* Step-by-Step Local Inference Hosting Guide */}
        <section className="border border-[#43B89D]/40 bg-[#07090C] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b hairline-copper pb-3 font-terminal text-[0.68rem] uppercase tracking-[0.25em] text-[#808692]">
            <span className="text-[#43B89D]">02 // HOW TO HOST &amp; RUN LOCAL INFERENCE</span>
            <span>END-TO-END REPRODUCTION</span>
          </div>

          <div className="space-y-4 font-terminal text-xs text-[#808692]">
            <p className="text-[#F4F4F4]">
              To run this interactive playground against your local GPU/Apple Silicon with zero cloud API keys:
            </p>

            <div className="grid gap-4 sm:grid-cols-3 pt-2">
              <div className="border hairline-chalk bg-black p-4 space-y-2">
                <div className="text-[#43B89D] text-[0.7rem] font-bold uppercase tracking-wider">
                  STEP 1: INFERENCE ENGINE
                </div>
                <p className="text-[0.68rem] text-[#808692]">
                  Pull and serve local model weights via Ollama:
                </p>
                <pre className="overflow-x-auto bg-[#07090C] p-2.5 text-[#F4F4F4] border hairline-chalk text-[0.65rem]">
                  <code>{`# Pull & serve model
ollama run llama3.2`}</code>
                </pre>
              </div>

              <div className="border hairline-chalk bg-black p-4 space-y-2">
                <div className="text-[#43B89D] text-[0.7rem] font-bold uppercase tracking-wider">
                  STEP 2: LAUNCH NODE &amp; SCHEDULER
                </div>
                <p className="text-[0.68rem] text-[#808692]">
                  Start the scheduler and host compute node:
                </p>
                <pre className="overflow-x-auto bg-[#07090C] p-2.5 text-[#F4F4F4] border hairline-chalk text-[0.65rem]">
                  <code>{`# Launch node daemon
./scripts/launch_host_node.sh start`}</code>
                </pre>
              </div>

              <div className="border hairline-chalk bg-black p-4 space-y-2">
                <div className="text-[#43B89D] text-[0.7rem] font-bold uppercase tracking-wider">
                  STEP 3: OPENAI COMPATIBLE API
                </div>
                <p className="text-[0.68rem] text-[#808692]">
                  Connect playground or query via terminal:
                </p>
                <pre className="overflow-x-auto bg-[#07090C] p-2.5 text-[#F4F4F4] border hairline-chalk text-[0.65rem]">
                  <code>{`curl http://127.0.0.1:8000/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{"model":"llama3.2","messages":[{"role":"user","content":"Hello"}]}'`}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
