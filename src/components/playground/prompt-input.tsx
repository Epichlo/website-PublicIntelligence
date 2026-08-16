"use client";

import { useState } from "react";

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  onStop?: () => void;
  isGenerating?: boolean;
  disabled?: boolean;
}

export function PromptInput({ onSubmit, onStop, isGenerating, disabled }: PromptInputProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!prompt.trim() || isGenerating || disabled) return;
    onSubmit(prompt.trim());
    setPrompt("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border border-[#43B89D]/40 bg-black p-4 space-y-3 font-terminal">
      <div className="relative">
        <textarea
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled || isGenerating}
          placeholder="Inscribe prompt text... [ Enter to submit, Shift+Enter for newline ]"
          className="w-full border hairline-chalk bg-black p-3 text-xs text-[#F4F4F4] placeholder-[#808692] focus:border-[#43B89D] outline-none disabled:opacity-50 font-terminal resize-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[10px] text-[#808692]">
          LOCAL PERIMETER INVOCATION &bull; SSE STREAM
        </span>

        {isGenerating ? (
          <button
            type="button"
            onClick={onStop}
            className="snap-invert inline-flex items-center gap-2 border border-[#8B2500] bg-black px-4 py-2 text-xs uppercase tracking-wider font-bold text-[#8B2500] hover:bg-[#8B2500] hover:text-[#F4F4F4] transition-none"
          >
            <span className="h-2 w-2 bg-[#8B2500]" />
            ABORT STREAM
          </button>
        ) : (
          <button
            type="submit"
            disabled={!prompt.trim() || disabled}
            className="snap-invert inline-flex items-center gap-2 border-2 border-[#43B89D] bg-black px-5 py-2 text-xs uppercase tracking-[0.2em] font-bold text-[#43B89D] hover:bg-[#43B89D] hover:text-black transition-none disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span>&rarr; TRANSMIT PROMPT</span>
          </button>
        )}
      </div>
    </form>
  );
}

