# Signal Foundry

**Research → Opportunities → Experiments → Products → Revenue**

A personal opportunity-intelligence workspace: discover signals, separate evidence from hype, form business hypotheses, validate demand, then automate repeatable project creation.

## Current state
This is a static interactive foundation. Dashboard signals and trends are **demo / research hypotheses**, not live market metrics or investment recommendations. Opportunities and experiments are stored in the current browser's localStorage; they do not sync across devices.

Run locally without dependencies, build step or API key:
```bash
python -m http.server 4173
```
Open http://localhost:4173.

## Architecture principles
- **Low coupling / high cohesion:** domain concepts stay separate from UI and infrastructure.
- **Ports and adapters:** external sources, repositories and model providers implement narrow contracts.
- **Evidence-first:** preserve source URL, publication date, event date (when known), collection time, region and confidence.
- **Model agnostic:** workflows do not depend on one vendor; local models are valid adapters.
- **Human in the loop:** agents recommend and prepare; the founder approves commercial actions.
- **Cost-aware:** deterministic aggregation and deduplication happen before LLM calls.
- **No premature microservices:** begin with a modular monolith and extract only for measured reasons.

## Product loop
1. Radar: collect public signals from RSS, Hacker News, GitHub, Steam and regional sources.
2. Normalize: deduplicate, timestamp and classify.
3. Sensemaking: cluster evidence and detect changes against baselines.
4. Opportunity lab: identify buyer, painful workflow, willingness to pay, competitors and distribution.
5. Validation: interviews, concierge pilots, pricing tests and tiny MVPs.
6. Foundry: generate repo templates, architecture notes, backlog and launch assets.
7. Feedback: record outcomes, revenue, retention, cost and lessons.

## Free-first deployment
GitHub Pages is **not available from a private repository on GitHub Free**. Pages on Free requires a public repository; private source requires an eligible paid plan. Pages sites are public by default even if the source repository is private on an eligible plan.

The Pages workflow is ready, but one-time owner setup is required on an eligible plan: **Settings → Pages → Build and deployment → Source = GitHub Actions**. The workflow token cannot enable Pages at repository level. On GitHub Free, keep this repo private and use a free static host that supports private GitHub repositories (e.g. Cloudflare Pages), or deliberately publish a separate public frontend repository after removing private material.

Do not switch this repository to public just to make Pages work. Never publish API keys, credentials, interview notes or private customer/commercial data in static assets. GitHub Pages is suitable for a project showcase/demo, not for running a commercial SaaS product.

## Strategy and design
- [Vision and product strategy](docs/vision.md)
- [Architecture and module boundaries](docs/architecture.md)
- [Agent council and operating model](docs/agents.md)
- [Market validation and go-to-market](docs/go-to-market.md)
- [Evidence and scoring model](docs/scoring.md)
- [Roadmap](docs/roadmap.md)
- [Deployment and privacy](docs/deployment.md)

## Semantic commits
Use Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`.

## License
Private project. No license is granted for reuse.
