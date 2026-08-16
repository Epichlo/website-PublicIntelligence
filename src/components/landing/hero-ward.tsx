"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function HeroWard() {
  const [isWarded, setIsWarded] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawProgress, setDrawProgress] = useState(0);
  const [flash, setFlash] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);

  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const anglesCovered = useRef<Set<number>>(new Set());
  const pointsRef = useRef<{ x: number; y: number }[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Web Audio Synthesizer for tactile feedback
  const playSound = useCallback((type: "chalk" | "seal" | "click" | "hum") => {
    if (!isAudioEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      if (type === "chalk") {
        // White noise burst for chalk friction
        const bufferSize = ctx.sampleRate * 0.05;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * 0.15;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 1800 + Math.random() * 600;
        filter.Q.value = 3;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
      } else if (type === "seal") {
        // Deep copper resonant gong + electric snap
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.type = "sawtooth";
        osc1.frequency.setValueAtTime(110, ctx.currentTime);
        osc1.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + 0.8);
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(440, ctx.currentTime);
        osc2.frequency.exponentialRampToValueAtTime(88, ctx.currentTime + 0.6);

        gain.gain.setValueAtTime(0.5, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.9);
        osc2.stop(ctx.currentTime + 0.9);
      } else if (type === "click") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.04);
      }
    } catch {
      // Audio context might fail on some strict browser policies
    }
  }, [isAudioEnabled]);

  // Handle canvas sizing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      }
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // Seal trigger
  const triggerSeal = useCallback(() => {
    if (isWarded) return;
    setIsWarded(true);
    setFlash(true);
    playSound("seal");
    setTimeout(() => setFlash(false), 450);
  }, [isWarded, playSound]);

  // Drawing handling
  const handleStartDraw = (e: React.MouseEvent<HTMLElement> | React.TouchEvent<HTMLElement>) => {
    if (isWarded) return;
    setIsDrawing(true);
    anglesCovered.current.clear();
    pointsRef.current = [];

    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    pointsRef.current.push({ x, y });
  };

  const handleDraw = (e: React.MouseEvent<HTMLElement> | React.TouchEvent<HTMLElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // Track mouse parallax
    const normX = (x / rect.width - 0.5) * 20;
    const normY = (y / rect.height - 0.5) * 20;
    setMousePos({ x: normX, y: normY });

    if (!isDrawing || isWarded) return;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate angle sector from center
    const angle = Math.atan2(y - centerY, x - centerX);
    const sector = Math.floor(((angle + Math.PI) / (Math.PI * 2)) * 36);
    anglesCovered.current.add(sector);

    const progress = Math.min(100, Math.round((anglesCovered.current.size / 28) * 100));
    setDrawProgress(progress);

    if (Math.random() < 0.25) {
      playSound("chalk");
    }

    // Append chalk point
    pointsRef.current.push({ x, y });
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.strokeStyle = "rgba(244, 244, 244, 0.85)";
        ctx.lineWidth = 3 + Math.random() * 2;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        const len = pointsRef.current.length;
        if (len > 1) {
          const p1 = pointsRef.current[len - 2];
          const p2 = pointsRef.current[len - 1];
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();

          // Chalk dust specks
          for (let i = 0; i < 3; i++) {
            ctx.fillStyle = "rgba(244, 244, 244, " + (Math.random() * 0.7 + 0.2) + ")";
            ctx.fillRect(
              p2.x + (Math.random() - 0.5) * 14,
              p2.y + (Math.random() - 0.5) * 14,
              Math.random() * 2.5,
              Math.random() * 2.5
            );
          }
        }
      }
    }

    // Check if circle is closed or covered >= 28 sectors
    if (anglesCovered.current.size >= 28) {
      triggerSeal();
    }
  };

  const handleEndDraw = () => {
    setIsDrawing(false);
  };

  const resetWard = () => {
    setIsWarded(false);
    setDrawProgress(0);
    anglesCovered.current.clear();
    pointsRef.current = [];
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    playSound("click");
  };

  return (
    <section
      ref={containerRef}
      onMouseDown={handleStartDraw}
      onMouseMove={handleDraw}
      onMouseUp={handleEndDraw}
      onTouchStart={handleStartDraw}
      onTouchMove={handleDraw}
      onTouchEnd={handleEndDraw}
      className={`relative min-h-[92vh] w-full overflow-hidden bg-black text-[#F4F4F4] select-none ${
        flash ? "lightning-flash" : ""
      }`}
    >
        {/* 19th Century Esoteric Blackletter Watermark */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.05]"
        aria-hidden
      >
        <span
          className="font-gothic text-[16vw] leading-none whitespace-nowrap text-[#F4F4F4] select-none rotate-[-3deg] tracking-widest"
          style={{ fontFamily: "var(--font-gothic), serif" }}
        >
          Custodia Silicii
        </span>
      </div>

      {/* Faraday Wire Mesh Background Grid */}
      <div className="pointer-events-none absolute inset-0 grid-faraday opacity-40" aria-hidden />

      {/* Occult Geometric Radial Grid & Planetary Orbit Lines */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <defs>
          <radialGradient id="occultGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#43B89D" stopOpacity="0.3" />
            <stop offset="70%" stopColor="#8B2500" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50%" cy="50%" r="220" fill="none" stroke="#43B89D" strokeWidth="0.5" strokeDasharray="3 6" />
        <circle cx="50%" cy="50%" r="340" fill="none" stroke="#8B2500" strokeWidth="0.75" strokeDasharray="6 12" />
        <circle cx="50%" cy="50%" r="460" fill="none" stroke="#F4F4F4" strokeWidth="0.3" strokeDasharray="1 8" />
        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#43B89D" strokeWidth="0.3" strokeDasharray="2 10" />
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#43B89D" strokeWidth="0.3" strokeDasharray="2 10" />
      </svg>

      {/* Chalk Drawing Canvas Overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-20 h-full w-full pointer-events-none"
      />

      {/* Top Banner Status Bar */}
      <div className="relative z-30 mx-auto flex max-w-7xl items-center justify-between border-b hairline-chalk px-6 py-4 font-terminal text-[0.68rem] tracking-[0.25em] text-[#808692]">
        <div className="flex items-center gap-3">
          <span
            className={`inline-block h-2 w-2 ${
              isWarded ? "bg-[#43B89D] copper-glow" : "bg-[#8B2500] rust-glow telemetry-blink"
            }`}
          />
          <span>
            {isWarded ? "PERIMETER: CONFINED // ZERO EGRESS ENFORCED" : "PERIMETER: OPEN // TRACE BOUNDARY TO CONFINE"}
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <span>ISOLATION: AIRGAP CAPABLE</span>
          <span>FARADAY RESISTANCE: &infin; &Omega;</span>
          <button
            type="button"
            onClick={() => {
              setIsAudioEnabled(!isAudioEnabled);
              playSound("click");
            }}
            className="hover:text-[#F4F4F4] transition-none underline decoration-dashed"
          >
            [AUDIO: {isAudioEnabled ? "ON" : "MUTED"}]
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="relative z-30 mx-auto flex min-h-[76vh] max-w-7xl flex-col items-center justify-center px-6 py-12">
        {/* Center 3D Silicon & Exposed Copper Die Wireframe */}
        <div
          className="relative flex items-center justify-center"
          style={{
            transform: `perspective(1000px) rotateX(${-mousePos.y * 0.4}deg) rotateY(${mousePos.x * 0.4}deg)`,
            transition: isDrawing ? "none" : "transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
        >
          {/* Summoning Ward Ring Animation when Sealed */}
          <AnimatePresence>
            {isWarded && (
              <motion.div
                initial={{ scale: 0.2, opacity: 0, rotate: -90 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.2, opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute -inset-24 flex items-center justify-center"
              >
                {/* Rotating Occult Seal Geometry */}
                <svg
                  viewBox="0 0 600 600"
                  className="h-[520px] w-[520px] animate-[spin_60s_linear_infinite]"
                  fill="none"
                >
                  <circle cx="300" cy="300" r="280" stroke="#43B89D" strokeWidth="1.5" strokeDasharray="4 8" />
                  <circle cx="300" cy="300" r="260" stroke="#8B2500" strokeWidth="1" />
                  <polygon
                    points="300,50 516,425 84,425"
                    stroke="#43B89D"
                    strokeWidth="0.75"
                    fill="none"
                    opacity="0.4"
                  />
                  <polygon
                    points="300,550 84,175 516,175"
                    stroke="#43B89D"
                    strokeWidth="0.75"
                    fill="none"
                    opacity="0.4"
                  />
                  <circle cx="300" cy="300" r="190" stroke="#F4F4F4" strokeWidth="0.5" strokeDasharray="2 6" />
                  {/* Esoteric Ward Text Along Ring */}
                  <path
                    id="textPathWard"
                    d="M 300, 300 m -240, 0 a 240,240 0 1,1 480,0 a 240,240 0 1,1 -480,0"
                    fill="none"
                  />
                  <text className="font-terminal text-[10px] tracking-[0.35em] fill-[#43B89D] uppercase" opacity="0.85">
                    <textPath href="#textPathWard" startOffset="0%">
                      &bull; PHYSICAL CUSTODY &bull; ZERO TELEMETRY LEAKAGE &bull; HARDWARE FARADAY WARD &bull;
                    </textPath>
                  </text>
                </svg>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Raw Exposed GPU & Server Die Wireframe (SVG Graphic) */}
          <div className="relative z-10 flex flex-col items-center">
            <svg
              viewBox="0 0 360 360"
              className="h-64 w-64 sm:h-80 sm:w-80 filter drop-shadow-[0_0_20px_rgba(0,0,0,0.9)]"
            >
              {/* Outer Grounding Copper Shield Frame */}
              <rect
                x="20"
                y="20"
                width="320"
                height="320"
                fill="#000000"
                stroke={isWarded ? "#43B89D" : "#8B2500"}
                strokeWidth="2"
                className={isWarded ? "copper-glow" : ""}
              />
              <rect
                x="30"
                y="30"
                width="300"
                height="300"
                fill="#07080A"
                stroke="#F4F4F4"
                strokeWidth="0.5"
                strokeDasharray="4 4"
                opacity="0.5"
              />

              {/* Heavy Copper Grounding Bus Corners */}
              <path d="M 20,40 L 40,20 M 340,40 L 320,20 M 20,320 L 40,340 M 340,320 L 320,340" stroke="#8B2500" strokeWidth="3" />
              <circle cx="40" cy="40" r="4" fill={isWarded ? "#43B89D" : "#8B2500"} />
              <circle cx="320" cy="40" r="4" fill={isWarded ? "#43B89D" : "#8B2500"} />
              <circle cx="40" cy="320" r="4" fill={isWarded ? "#43B89D" : "#8B2500"} />
              <circle cx="320" cy="320" r="4" fill={isWarded ? "#43B89D" : "#8B2500"} />

              {/* Silicon Substrate & Trace Matrix */}
              <g opacity={isWarded ? "0.9" : "0.35"}>
                {/* 8 HBM Memory Stacks */}
                <rect x="50" y="60" width="40" height="60" fill="#12151B" stroke={isWarded ? "#43B89D" : "#8B2500"} strokeWidth="1" />
                <rect x="50" y="150" width="40" height="60" fill="#12151B" stroke={isWarded ? "#43B89D" : "#8B2500"} strokeWidth="1" />
                <rect x="50" y="240" width="40" height="60" fill="#12151B" stroke={isWarded ? "#43B89D" : "#8B2500"} strokeWidth="1" />

                <rect x="270" y="60" width="40" height="60" fill="#12151B" stroke={isWarded ? "#43B89D" : "#8B2500"} strokeWidth="1" />
                <rect x="270" y="150" width="40" height="60" fill="#12151B" stroke={isWarded ? "#43B89D" : "#8B2500"} strokeWidth="1" />
                <rect x="270" y="240" width="40" height="60" fill="#12151B" stroke={isWarded ? "#43B89D" : "#8B2500"} strokeWidth="1" />

                {/* Micro Trace Routing Bus */}
                <path d="M 90,90 H 115 V 150 H 125" stroke={isWarded ? "#6BE8CD" : "#8B2500"} strokeWidth="0.75" fill="none" />
                <path d="M 90,180 H 125" stroke={isWarded ? "#6BE8CD" : "#8B2500"} strokeWidth="0.75" fill="none" />
                <path d="M 90,270 H 115 V 210 H 125" stroke={isWarded ? "#6BE8CD" : "#8B2500"} strokeWidth="0.75" fill="none" />

                <path d="M 270,90 H 245 V 150 H 235" stroke={isWarded ? "#6BE8CD" : "#8B2500"} strokeWidth="0.75" fill="none" />
                <path d="M 270,180 H 235" stroke={isWarded ? "#6BE8CD" : "#8B2500"} strokeWidth="0.75" fill="none" />
                <path d="M 270,270 H 245 V 210 H 235" stroke={isWarded ? "#6BE8CD" : "#8B2500"} strokeWidth="0.75" fill="none" />
              </g>

              {/* Central Compute Core Die with Laser Inscribed Sigil */}
              <rect
                x="125"
                y="110"
                width="110"
                height="140"
                fill="#000000"
                stroke={isWarded ? "#43B89D" : "#F4F4F4"}
                strokeWidth="1.5"
              />
              
              {/* Alchemical Symbolic Alignment Glyph */}
              <g transform="translate(180, 180)">
                <circle r="36" stroke={isWarded ? "#43B89D" : "#8B2500"} strokeWidth="1" fill="none" />
                <path
                  d="M 0,-36 L 31,18 L -31,18 Z"
                  stroke={isWarded ? "#6BE8CD" : "#8B2500"}
                  strokeWidth="1"
                  fill="none"
                />
                <circle r="6" fill={isWarded ? "#43B89D" : "#8B2500"} className={isWarded ? "telemetry-blink" : ""} />
                <line x1="0" y1="-36" x2="0" y2="36" stroke={isWarded ? "#43B89D" : "#F4F4F4"} strokeWidth="0.5" strokeDasharray="2 2" />
              </g>

              {/* Hardware Die Inscriptions */}
              <text x="180" y="130" textAnchor="middle" className="font-terminal text-[7px] fill-[#808692] uppercase tracking-[0.25em]">
                {isWarded ? "NODE // SOVEREIGN RUNTIME" : "PERIMETER UNSEALED"}
              </text>
              <text x="180" y="240" textAnchor="middle" className="font-terminal text-[6px] fill-[#8B2500] uppercase tracking-[0.3em]">
                {isWarded ? "VRAM: 24GB // AIRGAP BOUND" : "TRACE CIRCLE TO CONFINE"}
              </text>
            </svg>

            {/* Inscription Prompt beneath Hardware */}
            {!isWarded && (
              <div className="mt-4 flex flex-col items-center gap-2">
                <div className="flex items-center gap-2 font-terminal text-xs text-[#F4F4F4] uppercase tracking-[0.25em]">
                  <span className="cursor-blink inline-block h-3 w-1.5 bg-[#8B2500]" />
                  <span>{isDrawing ? `TRACING BOUNDARY: ${drawProgress}%` : "DRAG CURSOR IN A CIRCLE TO ENFORCE PERIMETER"}</span>
                </div>
                <div className="text-[0.68rem] text-[#808692] font-terminal tracking-[0.15em]">
                  [ Or activate immediate isolation ]
                </div>
                <button
                  type="button"
                  onClick={triggerSeal}
                  className="mt-2 border hairline-rust bg-black px-4 py-1.5 font-terminal text-[0.68rem] tracking-[0.2em] text-[#8B2500] uppercase transition-none hover:bg-[#8B2500] hover:text-[#F4F4F4]"
                >
                  &rarr; ENFORCE ISOLATION INSTANTLY
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Awakened Manifesto Banner (Revealed when Ward is Sealed) */}
        <AnimatePresence>
          {isWarded && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative z-30 mt-10 max-w-4xl text-center"
            >
              <div className="inline-block border hairline-copper bg-[#050608]/90 px-4 py-1 font-terminal text-[0.68rem] uppercase tracking-[0.35em] text-[#43B89D]">
                PHYSICAL CUSTODY &bull; ZERO CLOUD EGRESS VERIFIED
              </div>

              <h1 className="mt-6 font-gothic text-4xl sm:text-6xl md:text-7xl font-normal tracking-wide text-[#F4F4F4] leading-[0.95]">
                The Compute Stays in the Room.
              </h1>

              <div className="mt-4 mx-auto max-w-2xl font-terminal text-sm sm:text-base leading-relaxed text-[#808692]">
                <p>
                  Artificial intelligence should not require surrendering context, prompts, and model weights to corporate landlords.
                  <span className="text-[#F4F4F4]"> Public Intelligence binds inference workloads strictly to physical silicon you own and control.</span>
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 font-terminal text-xs">
                <a
                  href="#doctrine"
                  className="snap-invert inline-flex h-11 items-center gap-3 border hairline-chalk bg-black px-6 uppercase tracking-[0.22em] text-[#F4F4F4]"
                >
                  System Invariants &darr;
                </a>
                <a
                  href="#honesty-ledger"
                  className="snap-invert inline-flex h-11 items-center gap-3 border hairline-rust bg-black px-6 uppercase tracking-[0.22em] text-[#8B2500]"
                >
                  Unredacted Realities [Audit]
                </a>
                <button
                  type="button"
                  onClick={resetWard}
                  className="inline-flex h-11 items-center border hairline-copper px-4 uppercase tracking-[0.18em] text-[#43B89D] hover:bg-[#43B89D] hover:text-black transition-none"
                >
                  Reset Perimeter
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Technical Grid Strip */}
      <div className="relative z-30 mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4 border-t hairline-chalk font-terminal text-[0.62rem] uppercase tracking-[0.2em] text-[#808692]">
        <div className="border-r hairline-chalk p-4">
          <div className="text-[#F4F4F4]">PROTOCOL</div>
          <div className="text-[#43B89D] mt-1">OPENAI COMPATIBLE / RS256</div>
        </div>
        <div className="border-r hairline-chalk p-4">
          <div className="text-[#F4F4F4]">TOPOLOGY</div>
          <div className="text-[#43B89D] mt-1">ZENOH AUTHENTICATED P2P</div>
        </div>
        <div className="border-r hairline-chalk p-4">
          <div className="text-[#F4F4F4]">STORAGE</div>
          <div className="text-[#43B89D] mt-1">LOCAL SQLITE / ZERO CLOUD</div>
        </div>
        <div className="p-4">
          <div className="text-[#F4F4F4]">LICENSE</div>
          <div className="text-[#8B2500] mt-1">APACHE-2.0 / SOVEREIGN</div>
        </div>
      </div>
    </section>
  );
}
