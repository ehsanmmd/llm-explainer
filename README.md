# توکن چیه؟ — LLM Explainer

A Persian (RTL) interactive guide to how large language models work, from tokens and embeddings to attention, transformers, training, and context windows.

Built with Next.js (App Router), React, TypeScript, and Tailwind CSS. The Vazirmatn font is self-hosted, so the site works without external font requests.

## Features

- 17 progressive sections with bridging questions between concepts
- Interactive demos: next-token prediction, approximate tokenizer, Persian/English token comparison, embedding distance, polysemy (`bank`), attention weights, QKV, positional information, training steps, and context window
- Light and dark mode (system-aware, persisted)
- Sticky section navigation on desktop, drawer navigation on mobile, reading progress bar
- Accessible focus states, live regions, reduced-motion support
- Self-hosted Vazirmatn variable font

## Notes on accuracy

The tokenizer and numerical demos are simplified teaching approximations, not the output of a production model. The UI labels them as such.

## Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
pnpm build
pnpm start
```

## License

MIT
