# Public Intelligence Website

The public website for **[Public Intelligence](https://github.com/Epichlo/Public-Intelligence)**:
one OpenAI-compatible endpoint over the machines you already own. Each host connects
out to your Scheduler and serves models from its own disk through Ollama.

The project is **finished at v1.1.0**. The code, the quickstart and the write-up of
why it stopped live in the main repository; this repository is the deployed site.

## Demo

The landing page plays the 2½-minute demo (`public/media/demo.mp4`), recorded from
the real running software on one machine. The NAT in it is simulated with Linux
network namespaces; a consumer router has not been crossed yet.

The benchmark on the landing page (`docs/benchmarks/cpu-2026-12-10.json`) was measured
with the main repository's `scripts/bench.py`. `src/components/landing/demo-reel.test.ts`
fails if a figure on the page stops matching that file.

## Pages

- **Home**: the demo, the principles, the known limits, the API, and a hosting guide
- **Vision**, **Architecture**, **Research**, **Roadmap**, **Contribute**
- **Dashboard**, **Playground**, **Status**: these talk to a running Scheduler and node,
  so on the public site they show "unreachable". Run them on a host as described in the
  main repository's `docs/QUICKSTART.md`.

## Keeping it honest

`src/site-claims.test.ts` fails if the site claims something the software does not
do: zero egress, airgapping, Raft or split inference as running features, a made-up
statistic or install domain, or dashboard results nothing measured. Every pattern in
it was once on this site.

## Development

```bash
npm ci
npm run dev        # http://localhost:3000
npm test           # vitest
npm run typecheck
npm run build
```

## Tech stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Vitest.

## License

Apache-2.0
