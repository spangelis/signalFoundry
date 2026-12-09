# Signal Foundry

**Research → Opportunities → Experiments → Products → Revenue**

Signal Foundry is a personal opportunity-intelligence workspace: discover signals, separate evidence from hype, form business hypotheses, validate demand, then automate repeatable project creation.

## Current state

This repository contains a static, GitHub Pages-compatible workspace foundation. It is intentionally honest about its data: all dashboard signals and trends are **demo / research hypotheses**, not live market metrics or investment recommendations.

### Run locally

No build step, dependencies, API keys, or paid service are required.

```bash
python -m http.server 4173
```

Open http://localhost:4173.

The dashboard stores opportunities and experiments in the current browser's localStorage. It is not multi-user and does not sync across devices yet.

## Architecture principles

- **Low coupling / high cohesion:** domain concepts (signals, evidence, opportunities, experiments) stay separate from UI and infrastructure.
- **Ports and adapters:** external sources and model providers implement narrow contracts.
- **Evidence-first:** every claim should preserve its source URL, publication date, event date (when known), collection time, region and confidence.
- **Model agnostic:** analysis workflows must not depend on one model vendor; local models are valid adapters.
- **Human in the loop:** agents recommend and prepare; the founder approves commercial and deployment decisions.
- **Cost-aware:** deterministic aggregation and deduplication happen before LLM calls.
- **No premature microservices:** begin with a modular monolith and extract only when a measured constraint requires it.

## Product loop

1. Radar: collect public signals from RSS, Hacker News, GitHub, Steam and regional sources.
2. Normalize: deduplicate, timestamp and classify.
3. Sensemaking: cluster evidence and detect changes against a baseline.
4. Opportunity lab: identify buyer, painful workflow, willingness to pay, competitors and distribution.
5. Validation: interviews, concierge pilots, pricing tests and tiny MVPs.
6. Foundry: generate repo templates, architecture notes, backlog and launch assets.
7. Feedback: record outcomes, revenue, retention, cost and lessons.

## Free-first deployment

The UI is static and can be deployed on GitHub Pages. A private repository on GitHub Free is **not eligible** for GitHub Pages: Pages for private repositories requires a paid GitHub plan. This workflow is included so it can be enabled if the account plan supports it. The site itself is public when published publicly; never put API keys or sensitive personal/customer data into static files.

For a zero-cost private source repository, deploy the static frontend through a free static hosting provider that supports private GitHub repositories, or make the repository public only after consciously deciding that its contents may be public. GitHub Pages must not be used as free hosting for a commercial SaaS product; check current GitHub Pages acceptable-use limits before expanding beyond a project showcase.

## Next milestones

- [ ] Connect source adapters (HN, GitHub, RSS) to a scheduled collector.
- [ ] Persist source records and snapshots in D1 or another replaceable repository adapter.
- [ ] Implement deterministic deduplication and time-window deltas.
- [ ] Add evidence bundles and source-date validation.
- [ ] Add one analyst + independent Red Team workflow with budget and schema limits.
- [ ] Import/export workspace data as JSON/Markdown.
- [ ] Add authentication before any server-side personal workspace data is exposed.
- [ ] Validate a paid B2B concierge offer before building a multi-tenant SaaS.

## Repository layout

```text
index.html
assets/styles.css
src/app.js
src/data.js
docs/
.github/workflows/
```

## Semantic commits

Use Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`.

## License

Private project. No license is granted for reuse.
