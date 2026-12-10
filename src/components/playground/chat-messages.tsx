"use client";

import { useEffect, useRef } from "react";

export interface ChatMessage {
  id: string;
  role: "system" | "user" | "assistant";
  content: string;
  timestamp?: string;
}

interface ChatMessagesProps {
  messages: ChatMessage[];
  isStreaming?: boolean;
  onClearMessages?: () => void;
}

/**
 * Follow the newest message by scrolling the thread's own container.
 *
 * This used to call `scrollIntoView` on a sentinel at the end of the thread.
 * That scrolls every scrollable ancestor, the window included, which dragged
 * the page down on load and on every streamed token.
 */
export function scrollToLatest(thread: { scrollTop: number; scrollHeight: number } | null): void {
  if (thread) thread.scrollTop = thread.scrollHeight;
}

export function ChatMessages({ messages, isStreaming, onClearMessages }: ChatMessagesProps) {
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToLatest(threadRef.current);
  }, [messages, isStreaming]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="flex flex-col h-[520px] border hairline-chalk bg-black font-terminal">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b hairline-chalk px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 bg-[#43B89D] copper-glow" />
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#808692]">
            Dialogue Ledger
          </h3>
        </div>

        {onClearMessages && messages.length > 0 && (
          <button
            onClick={onClearMessages}
            disabled={isStreaming}
            className="text-[10px] uppercase tracking-wider text-[#8B2500] hover:text-[#F4F4F4] disabled:opacity-40 transition-none"
          >
            [PURGE THREAD]
          </button>
        )}
      </div>

      {/* Messages Thread Container */}
      <div
        ref={threadRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 text-xs leading-relaxed">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center text-[#808692] p-6 space-y-2">
            <div className="font-gothic text-3xl text-[#43B89D] font-normal">
              Silent Silicon
            </div>
            <p className="text-xs max-w-sm">
              The ward is receptive. Inscribe a prompt below to stream a reply from a model running on hardware in your own fleet.
            </p>
          </div>
        ) : (
          messages.map((msg, idx) => {
            const isUser = msg.role === "user";
            const isSystem = msg.role === "system";
            const isLastAssistant = !isUser && !isSystem && idx === messages.length - 1;

            return (
              <div
                key={msg.id}
                className={`flex flex-col space-y-1 ${
                  isUser ? "items-end" : "items-start"
                }`}
              >
                {/* Role Header */}
                <div className="flex items-center gap-2 px-1 text-[10px] text-[#808692] uppercase tracking-wider">
                  <span className={isUser ? "text-[#43B89D]" : isSystem ? "text-[#8B2500]" : "text-[#F4F4F4]"}>
                    {isUser ? "> INITIATOR" : isSystem ? "! WARD INSTRUCTION" : "< SOVEREIGN ORACLE"}
                  </span>
                  {msg.timestamp && <span>&bull; {msg.timestamp}</span>}
                </div>

                {/* Message Content Bubble */}
                <div
                  className={`group relative max-w-[90%] p-3.5 text-xs leading-relaxed border ${
                    isUser
                      ? "border-[#43B89D] bg-[#07090C] text-[#F4F4F4]"
                      : isSystem
                      ? "border-[#8B2500]/60 bg-[#0A0505] text-[#8B2500] italic w-full"
                      : "border-zinc-800 bg-black text-[#F4F4F4]"
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words">
                    {msg.content}
                    {isLastAssistant && isStreaming && (
                      <span className="cursor-blink inline-block ml-1 w-2 h-3.5 bg-[#43B89D] align-middle" />
                    )}
                  </p>

                  {/* Copy Button */}
                  {msg.content && !isStreaming && (
                    <button
                      onClick={() => copyToClipboard(msg.content)}
                      className="snap-invert absolute right-2 bottom-2 opacity-0 group-hover:opacity-100 border hairline-chalk bg-black px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#808692] hover:text-[#F4F4F4] transition-none"
                    >
                      [COPY]
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
