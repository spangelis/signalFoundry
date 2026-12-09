# Architecture and module boundaries

## Current prototype

The current user-facing prototype is a static React application built with Vite. It uses Mantine for accessible UI primitives, Motion for interactions, Lucide icons and a custom Night City CSS design system.

The prototype runs entirely in the browser with explicitly simulated seed data persisted in localStorage. It does not contain a backend, real AI calls, live market collection, email sending or a shared database. Demo interactions must never be presented as real external actions.

GitHub Pages hosts the static production build in `dist/`. This is a reviewable UI deployment, not the future private founder workspace.

## Target application shape

Move to a **modular monolith** with explicit ports and adapters. Keep the frontend independently deployable from a serverless API. The target hosting can use Cloudflare Workers for static assets and API delivery, connected to managed PostgreSQL through Hyperdrive.

GitHub remains the source repository and CI/CD control plane. GitHub Pages is not the target backend host.

## Layers

- **Domain:** entities, invariants, scoring, state transitions. No browser APIs, SQL, HTTP or vendor SDKs.
- **Application:** use cases and orchestration. Depends on domain and ports, not concrete providers.
- **Ports:** source connectors, repositories, AI providers, clock and job dispatch.
- **Adapters:** PostgreSQL first; SQLite may be added behind the same repository ports if a real local/offline use case justifies it.
- **Delivery:** HTTP handlers, scheduled jobs and React UI rendering.

Dependency direction is inward: adapters depend on ports/domain; domain never imports adapters.

## Cohesive modules

| Module              | Owns                                           |
| ------------------- | ---------------------------------------------- |
| Radar               | source registry, collection, rate limits       |
| Evidence            | provenance, timestamps, quality, deduplication |
| Sensemaking         | clusters, velocity, topic shifts               |
| Opportunities       | buyer/pain/value hypotheses and status         |
| Experiments         | falsifiable tests, thresholds and outcomes     |
| Projects            | repo templates, milestones and artifacts       |
| Agent orchestration | task contracts, budgets and model routing      |
| Growth              | channel experiments and funnel measurements    |
| Finance             | costs, price, margin, CAC/payback scenarios    |
| Governance          | permissions, audit trail and approval gates    |

## Data flow

`SourceAdapter → RawObservation → Normalization → Deduplication → EvidenceRecord → TopicCluster → OpportunityCandidate → Experiment → Project`

Every transformation should be reproducible from stored inputs and versioned rules. Preserve raw payload references where allowed. Never overwrite source timestamps with collection timestamps.

## AI provider contract

Expose one generic `generate(task, input, outputSchema, budget)` port. Adapters implement OpenAI-compatible HTTP, local Ollama and other providers. Validate outputs against schemas; bound retries; record model, prompt version, latency, token estimate and cost.

## Hosting boundaries

GitHub Pages is only a static demo/documentation host. It cannot run server processes, scheduled collectors or protect secrets. The future founder workspace needs a backend with authentication and a managed database. Never treat a public static site as an admin console.
