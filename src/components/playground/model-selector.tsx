"use client";

import { useEffect, useState } from "react";

interface ModelObject {
  id: string;
  created?: number;
  owned_by?: string;
}

interface ModelSelectorProps {
  value: string;
  onChange: (model: string) => void;
  disabled?: boolean;
}

export function ModelSelector({ value, onChange, disabled }: ModelSelectorProps) {
  const [models, setModels] = useState<string[]>(["llama3.2:latest", "llama3:8b", "mistral:latest", "qwen2.5:7b"]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadModels() {
      setLoading(true);
      try {
        const res = await fetch("/api/models");
        if (res.ok && isMounted) {
          const data = await res.json();
          if (data.data && Array.isArray(data.data) && data.data.length > 0) {
            const modelIds = data.data.map((m: ModelObject) => m.id);
            setModels(modelIds);
          }
        }
      } catch {
        // Fallback default list remains
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadModels();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="space-y-2 font-terminal">
      <label className="block text-[10px] uppercase tracking-wider text-[#808692]">
        Select Target Model
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full border hairline-chalk bg-black px-3 py-2 text-xs text-[#F4F4F4] focus:border-[#43B89D] outline-none disabled:opacity-50 font-terminal"
        >
          {models.map((model) => (
            <option key={model} value={model} className="bg-black text-[#F4F4F4]">
              {model}
            </option>
          ))}
        </select>
        {loading && (
          <span className="absolute right-8 top-2 text-[10px] text-[#43B89D] font-terminal animate-pulse">
            syncing...
          </span>
        )}
      </div>
    </div>
  );
}

