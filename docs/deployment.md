# Deployment and privacy

## GitHub Pages eligibility

As of 2026-12-09, GitHub documents Pages on GitHub Free for public repositories; private-repository Pages requires Pro, Team, Enterprise Cloud or Enterprise Server. Repository visibility remains private by default in this project. Do not flip it public without explicit owner approval.

If the account's plan supports Pages for private repos:
1. Open Settings → Pages.
2. Select **GitHub Actions** as the build and deployment source.
3. Ensure Actions are enabled.
4. Push to main or manually dispatch **Deploy static workspace to GitHub Pages**.
5. Verify the environment deployment URL.

If GitHub Free applies, the workflow may fail to deploy because private repository Pages is not included. Keep the repo private and use another free static host that supports private source repositories, or deliberately decide whether making the source repository public is acceptable.

## Data handling

Pages publishes static assets to the internet. This frontend contains demo content only and local browser storage. Never put secrets, private API keys, customer data, interview transcripts, credentials or sensitive financial information in the site bundle. Browser localStorage is not a secure vault.

## Future backend

When a backend is introduced, put secrets only in server-side secret storage. Add authentication, authorization, rate limits, audit logging, input validation, and per-user data isolation before storing private workspace data.
