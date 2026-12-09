# Deployment and privacy

## GitHub Pages eligibility

As of 2026-12-09, GitHub Pages is available on GitHub Free for public repositories. A private repository requires an eligible paid plan. Pages sites are public by default even if the source repository is private; private publication has stricter plan requirements.

### One-time owner setup (eligible plan)

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Ensure Actions are enabled.
4. Push to `main` or manually dispatch **Deploy static workspace to GitHub Pages**.
5. Verify the deployment URL under Actions → workflow run → deploy job.

The workflow uses `actions/configure-pages`, but its `GITHUB_TOKEN` cannot perform the one-time repository-level Pages enablement here. Owner setup in Settings is therefore required. If the Settings page does not offer Pages because the plan is GitHub Free, deployment from this private repository is not supported.

### GitHub Free + private source

Keep the source private. Use a free static host that supports private GitHub repositories (for example Cloudflare Pages): connect the hosting account, authorize its GitHub App, choose this repository, set the build command empty and output directory to the repository root. The owner must perform account authorization.

## Data handling

Published static assets are publicly accessible. This prototype contains demo content only and local browser storage. Never put secrets, private API keys, customer data, interview transcripts, credentials or sensitive financial information in the site bundle. Browser localStorage is not a secure vault.

## Future backend

Store secrets only server-side. Add authentication, authorization, rate limits, audit logging, input validation and per-user data isolation before storing private workspace data.
