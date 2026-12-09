# Roadmap

## Phase 0 — Night City UI prototype

- React + Vite application with a custom Night City design system.
- Large category districts instead of a generic CRM sidebar and Kanban board.
- Project command center with milestone-derived progress, agent council, task queue and conversion ladder.
- Local demo controls for sprint actions, approvals, founder messages, budget allocation and Action Registry proposals.
- Explicit demo labeling; no live collection, model calls, email sending or real financial events.
- GitHub Pages preview to validate the product experience before backend implementation.

## Phase 1 — Backend foundation

- Cloudflare Worker application shell and authenticated private workspace.
- PostgreSQL schema and versioned SQL migrations.
- Repository ports with PostgreSQL adapter; keep domain logic database-agnostic.
- Append-only event log, task contracts, task runs, artifacts and approval records.
- Budget reservation / settlement ledger and policy engine.
- Action Registry manifests and feature flags.
- Tests for invariants, idempotency, budgets, policy and state transitions.

## Phase 2 — Sprint Engine

- One project, one sprint with budget, deadline, success criterion and stop condition.
- Deterministic task runner, one analyst, one independent Red Team pass and coordinator.
- Evidence IDs and programmatic acceptance checks.
- Founder approval queue.
- Dry-run B2B workflow with simulated replies; real sending remains disabled.

## Phase 3 — Reliable radar

- RSS / Atom adapter with conditional requests and per-source rate limits.
- Hacker News and GitHub public events/releases.
- Canonical URL normalization and deterministic deduplication.
- Snapshot history and delta calculations.
- Source health, freshness and collection error dashboard.

## Phase 4 — Evidence and B2B conversion

- Evidence ledger with publish/event/collection dates.
- Topic clustering and human merge/split.
- Lead ladder: message → Offer Pack → concierge → paid pilot → MVP.
- Interview and reply handling with privacy boundaries.
- Small, approved real-world experiments only after dry-run validation.

## Phase 5 — Toolsmith and project foundry

- Toolsmith proposals for configuration-only actions.
- Repository template generation and task decomposition.
- Architecture / threat model / CI scaffolding.
- Distribution assets and launch checklist.
- Project-level unit economics and lifecycle tracking.

## Non-goals until evidence demands them

Kubernetes, Kafka, microservices, vector databases, multi-tenant billing, autonomous spending, broad scraping of every platform and agent swarms on every item.
