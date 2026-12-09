# Architecture and module boundaries

## Shape

Start as a **modular monolith** with explicit ports and adapters. Static frontend can deploy separately from a serverless API. Do not add queues, microservices or vector databases before a measured need exists.

## Layers

- **Domain:** entities, invariants, scoring, state transitions. No browser APIs, SQL, HTTP or vendor SDKs.
- **Application:** use cases and orchestration. Depends on domain and ports, not concrete providers.
- **Ports:** source connectors, repositories, AI providers, clock and job dispatch.
- **Adapters:** RSS/HN/GitHub/Steam clients, D1 repositories, local storage, OpenAI-compatible providers, Ollama.
- **Delivery:** HTTP handlers, scheduled jobs and UI rendering.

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

GitHub Pages is only a static demo/documentation host. It cannot run server processes, scheduled collectors or protect secrets. The private founder workspace ultimately needs a backend with authentication. Never treat a public static site as an admin console.
