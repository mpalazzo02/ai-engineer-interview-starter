# Page Studio — AI engineering interview starter

A small Next.js and TypeScript application for creating marketing-page copy, built with shadcn/ui. The fictional Aura One campaign includes approved product facts, an editable page, a retail-style preview, and a simulated AI provider.

Read the [candidate brief](CANDIDATE_BRIEF.md) for the 20-minute practical and 40-minute system design exercise.

See the [example marketing brief](EXAMPLE_BRIEF.md) for an illustration of the system design input.

## Run locally

Requires Node.js 20.9+ and pnpm. No API keys or external AI services are required.

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. To choose another port, run `pnpm dev --port 8766`.

Manual edits update the preview immediately. Save to persist them in the running server. AI revisions generate from saved copy and are currently applied immediately. Try “Make it shorter”, “Emphasise battery life”, or “Make it warmer”. The provider is deterministic and takes about a second; you may extend it to support your feature.

The page is held in memory in one Node.js process. Server restarts reset it. This starter does not provide database persistence or coordination across server instances.

## The practical — 20 minutes

A marketing team uses this application to try different versions of product-page copy. Review the ideas in [BACKLOG.md](BACKLOG.md) and choose a feature that offers useful value within the time available.

Explain your choice, the scope you intend to deliver, and how you will decide it is done. Implement a useful first version, demonstrate it, and show how you checked it. Explain limitations or unfinished work.

Use your normal editor, AI assistants, coding agents, documentation, and other development tools. Share your working screen and explain important decisions. Install dependencies and get the app running before the timed exercise.

Suggested timing: 3 minutes to inspect and plan, 12 minutes to implement, and 5 minutes to demonstrate and discuss. Clarify the product need with the interviewer. There is no prescribed feature choice or implementation.

## Code map

| File | Responsibility |
| --- | --- |
| `app/page.tsx` | Server-rendered workspace entry point |
| `components/page-editor.tsx` | Editor state, API calls, and workspace UI |
| `components/headphones.tsx` | Static product illustration |
| `components/ui/` | shadcn/ui components |
| `app/globals.css` | Theme and workspace/preview styling |
| `app/api/page/route.ts` | Read and save the page |
| `app/api/generate/route.ts` | Generate and save a revision |
| `lib/page-store.ts` | Page types and in-memory store |
| `lib/mock-ai.ts` | Simulated provider |
| `lib/product.ts` | Fictional campaign and approved facts |
| `lib/page-store.test.ts` | Baseline behaviour checks |

## Checks

```sh
pnpm test
pnpm lint
pnpm typecheck
pnpm build
```

The baseline tests cover existing behaviour. Choose appropriate checks for your own definition of done.

## Existing API

- `GET /api/page` returns `{"page": ...}`.
- `POST /api/page` accepts `{"page": {"title": "...", "body": "..."}}` and returns the saved page.
- `POST /api/generate` accepts `{"instruction": "..."}` and returns the generated, saved page.

A saved page includes `id`, `version`, `title`, and `body`. You may change the API or data model to support your feature. Product claims, names, and artwork are fictional demo content.
