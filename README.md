# Marketing page editor — interview starter

A small working application for a 20-minute AI engineering practical. It has a browser editor, a Python backend, one saved page, and a simulated AI response.

Read the [candidate brief](CANDIDATE_BRIEF.md) for the complete 20-minute practical and 40-minute system design exercise.

## Run locally

Requires Python 3.10+ and a modern browser. No packages, API keys, or external services are required.

```sh
python3 server.py
```

Open http://127.0.0.1:8765. To choose another port, run `python3 server.py 8766`.

You can edit and save the page manually, or request an AI revision. Generation currently updates the saved page immediately. The simulated provider takes about a second and returns fixed copy based on the instruction: try “Make the hero shorter” or “Emphasise battery life”. Data resets when the server restarts.

## The practical — 20 minutes

A marketing team uses this application to try different versions of product-page copy. Review the ideas in [BACKLOG.md](BACKLOG.md) and choose a feature that you believe offers useful value within the time available.

Explain your choice, the scope you intend to deliver, and how you will decide it is done. Implement a useful first version, demonstrate it, and show how you checked it. Explain any limitations or unfinished work.

Use your normal editor, AI assistants, coding agents, documentation, and other development tools. Share your working screen and explain the important decisions. Complete environment setup before the timed exercise.

Suggested timing: 3 minutes to inspect and plan, 12 minutes to implement, and 5 minutes to demonstrate and discuss. You can clarify the product need with the interviewer. There is no prescribed feature choice or implementation.

## Code map

| File | Responsibility |
| --- | --- |
| `index.html` | Editor and saved-page preview |
| `app.js` | Browser state and API calls |
| `server.py` | HTTP handlers and static files |
| `service.py` | Saved page and generation workflow |
| `model.py` | Simulated provider |
| `test_service.py` | Baseline service smoke tests |

## Checks

```sh
python3 -m unittest -v
```

The baseline tests pass. They cover existing behaviour, rather than acceptance criteria for your selected feature. Choose appropriate checks for your own definition of done.

## Existing API

- `GET /api/page` returns `{"page": ...}`.
- `POST /api/page` accepts `{"page": {"title": "...", "body": "..."}}` and returns the saved page.
- `POST /api/generate` accepts `{"instruction": "..."}` and returns the generated, saved page.

A saved page includes `id`, `version`, `title`, and `body`. You may change the API or data model to support your feature.
