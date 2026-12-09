# Evidence, scoring and decision rules

Never compress everything into one "AI opportunity score". Track three dimensions separately:

1. **Signal strength:** is attention/activity changing?
2. **Evidence quality:** are observations reliable and independent?
3. **Commercial attractiveness:** is there a buyer with a painful problem and plausible budget?

A large viral spike with weak buyer evidence is a research lead, not a product opportunity.

## Evidence record

Store source and canonical URL; title/claim; published_at, event_at (nullable), collected_at; region, language and category; raw observation reference or permitted excerpt; source type (primary/secondary/community/inferred); reliability grade; confidence note; duplicate/cluster identifiers. Distinguish publication date from event date.

## Signal strength

For metric `x`, compare a current window with a comparable baseline:

`growth = (current - baseline) / max(abs(baseline), epsilon)`

Use source-specific normalized deltas, not raw counts across unlike platforms. Track volume, velocity, acceleration, persistence and geographic spread. Down-weight one-off viral anomalies and manipulation.

## Evidence quality

Evaluate primary vs secondary source, independent corroboration, freshness, method transparency, selection bias and whether a claim is directly observed or inferred. Two articles repeating one press release are one evidence lineage, not independent confirmations.

## Commercial attractiveness checklist

Score 0–5 with an explicit note: pain frequency/cost; buyer clarity/access; willingness-to-pay evidence; time-to-first-value; competitive alternatives/switching friction; distribution reach; delivery/support burden; compliance/data/platform risk.

A score prioritizes research; it is not probability of success. Keep confidence and missing evidence visible next to it.

## Kill / park conditions

Park when buyer cannot be named, problem frequency is low, workaround is good enough, no budget owner exists, acquisition is inaccessible, unit economics fail or risks are unacceptable. Do not label scenarios as expected profit without assumptions and sensitivity analysis. Investment theses are separate research artifacts, not automatic trade instructions.
