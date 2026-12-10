import { BENCHMARK } from "./benchmark-data";

/**
 * The demo video and the measured gateway overhead. Every frame of the video is
 * the real software running; the figures come from benchmark-data.ts, which
 * demo-reel.test.ts pins to the report scripts/bench.py wrote.
 */
export function DemoReel() {
  return (
    <section id="demo" className="relative bg-black text-[#F4F4F4] py-28 border-t hairline-copper">
      <div className="pointer-events-none absolute inset-0 grid-faraday opacity-25" aria-hidden />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="border-b hairline-chalk pb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 font-terminal text-[0.7rem] uppercase tracking-[0.35em] text-[#43B89D]">
                <span className="inline-block h-2 w-2 bg-[#43B89D] copper-glow" />
                <span>SECTION 01 // THE REAL SOFTWARE, RUNNING</span>
              </div>
              <h2 className="mt-4 font-gothic text-4xl sm:text-6xl text-[#F4F4F4] font-normal leading-[1.05]">
                Watch It Serve a Model.
              </h2>
            </div>
            <div className="max-w-xs font-terminal text-xs text-[#808692] leading-relaxed">
              [ 2 min 28 s, recorded on one machine. The NAT in it is simulated with Linux network
              namespaces; a consumer router has not been crossed yet. Captions were added. Nothing
              else was. ]
            </div>
          </div>
        </div>

        <div className="mt-12 border-2 border-[#43B89D] bg-[#07080A] p-2 shadow-[0_0_40px_rgba(67,184,157,0.1)]">
          <video className="block w-full" controls preload="metadata" playsInline poster="/media/poster.png">
            <source src="/media/demo.mp4" type="video/mp4" />
            <a href="/media/demo.mp4">Download the demo video (MP4)</a>
          </video>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] items-start">
          <div>
            <div className="font-terminal text-[0.68rem] uppercase tracking-[0.3em] text-[#8B2500]">
              MEASURED // NOT ESTIMATED
            </div>
            <h3 className="mt-3 font-gothic text-3xl sm:text-4xl font-normal leading-snug">
              What the Gateway Costs a Request.
            </h3>
            <p className="mt-5 font-terminal text-xs sm:text-[0.82rem] leading-relaxed text-[#808692]">
              The same streamed completion, sent {BENCHMARK.runsPerCell}{" "}times to Ollama directly
              and through the gateway, which dispatches it to a node over the mesh. Both ran on one
              machine, so this is the software&apos;s overhead, not a network&apos;s: about 15 ms on
              the first token, and nothing measurable on the decode rate.
            </p>
            <p className="mt-5 font-terminal text-[0.62rem] uppercase tracking-[0.18em] text-[#808692]">
              {BENCHMARK.hardware}{" "}&bull; medians
            </p>
          </div>

          <div className="border hairline-chalk bg-[#07090C] p-4 sm:p-6 overflow-x-auto">
            <table className="w-full border-collapse font-terminal text-xs">
              <thead>
                <tr className="border-b hairline-chalk text-left uppercase tracking-[0.16em] text-[#808692]">
                  <th className="py-3 pr-4 font-normal">Model</th>
                  <th className="py-3 pr-4 font-normal">Path</th>
                  <th className="py-3 pr-4 text-right font-normal">First token</th>
                  <th className="py-3 text-right font-normal">Decode</th>
                </tr>
              </thead>
              <tbody>
                {BENCHMARK.rows.map((row) => (
                  <tr key={`${row.model}-${row.path}`} className="border-b hairline-chalk">
                    <td className="py-3 pr-4 text-[#F4F4F4]">{row.model}</td>
                    <td className={`py-3 pr-4 ${row.path.startsWith("through") ? "text-[#43B89D]" : "text-[#808692]"}`}>
                      {row.path}
                    </td>
                    <td className="py-3 pr-4 text-right tabular-nums text-[#F4F4F4]">{row.ttftMs} ms</td>
                    <td className="py-3 text-right tabular-nums text-[#F4F4F4]">{row.decodeTokS} tok/s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
