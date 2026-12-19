# توکن چیه؟ — LLM Explainer

A bilingual interactive guide to how large language models work — from tokens and embeddings to attention, transformers, training, parameters, and context windows.

- Persian (RTL): [http://localhost:3000/](http://localhost:3000/)
- English (LTR): [http://localhost:3000/en](http://localhost:3000/en)

Built with Next.js (App Router), React, TypeScript, and Tailwind CSS. Vazirmatn is self-hosted, so the site makes no external font requests.

## What's inside

- 17 numbered sections plus an intro and a 6-concept summary, with bridging questions between concepts
- A real tokenizer demo powered by `gpt-tokenizer` (`o200k_base`), lazy-loaded in the browser
- Persian/English token comparison with real token counts
- Interactive embedding explorer with clickable points, Euclidean distance, and per-word vector dimensions
- Contextual embedding (`mouse`) demo that shifts as surrounding words are toggled on and off
- Attention explorer and a step-by-step Query/Key/Value demo
- Positional information, feed-forward network, and transformer block demos
- Training loop with loss, gradient, and learning-rate controls
- Parameter memory calculator with model-size presets and precision choices
- 9-step pipeline walkthrough from text to next-token probabilities
- Context window demo and a collapsible 23-term glossary
- Per-section “Helpful / Not helpful” buttons with anonymous vote counts
- Light/dark theme, sticky desktop TOC, mobile drawer navigation, and a reading progress bar
- Persian (RTL) and English (LTR) versions with a language switcher that preserves the current section
- Accessible controls and live regions, reduced-motion support

## Notes on accuracy

- Token counts and token IDs come from the real `o200k_base` tokenizer (the GPT-4o/newer OpenAI-family encoding). Other models use different tokenizers, so results can differ.
- Attention weights, embedding vectors, distances, losses, probabilities, parameter counts, and pipeline activations are simplified teaching examples unless labeled otherwise. The UI marks them as such.
- The guide focuses on concepts, not on reproducing the exact behavior of a specific production model.

## Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) for Persian or [http://localhost:3000/en](http://localhost:3000/en) for English.

## Build

```bash
pnpm build
pnpm start
```

## Deployment

The project is a standard Next.js app and can be deployed to Vercel or any Node.js host. Import the repository and use the default build settings; no extra configuration is required.

### Feedback storage

The “Helpful / Not helpful” buttons send an anonymous vote (section, language, and up/down only) to `POST /api/feedback`.

- **Local / self-hosted Node:** votes are counted in `.data/feedback.json` (gitignored).
- **Vercel / serverless:** connect an Upstash Redis database (for example from the Vercel Marketplace) and set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Votes are stored as fields in the `llm-explainer:feedback` hash (for example `fa:attention:up`).

You can view the aggregated counts at `/feedback` (Persian) or `/en/feedback` (English). Those pages are marked `noindex`.

## License

MIT
