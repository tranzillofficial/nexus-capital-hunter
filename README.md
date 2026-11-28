# NEXUS Capital Hunter

A safety-first dashboard for tracking reward opportunities, faucet adapters and watch-only wallets.

## Current release

This is an initial web preview. It includes a responsive dashboard, a status endpoint, a watch-only address input (browser-session only), and a provider-adapter catalogue. It does **not** claim funds, mine cryptocurrency, execute trades, or promise income.

## Automatic faucet claims

There is no universal safe faucet-claim API. Integrate a provider only after checking its current official terms and documented API. The adapter policy is:

- Allow automatic requests only where the provider explicitly permits automation.
- Never bypass CAPTCHA, anti-bot controls, identity checks, geo restrictions, rate limits or account limits.
- Keep human verification steps manual.
- Never request seed phrases or private keys; wallet connections must be watch-only unless a separate, explicitly reviewed signing design is added.

The listed providers are discovery examples, not endorsements or confirmation of eligibility. Verify availability and terms for your country before use.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Connect this GitHub repository to Vercel. Framework: Next.js. Build command: `npm run build`.

## Roadmap

1. Persistent reward ledger (database required).
2. Verified source directory with terms, region support, minimum withdrawal and payout asset.
3. Provider-specific claim adapters behind a strict allowlist.
4. Scheduler/worker only for providers that permit automated claims.
5. Profit accounting with fees and confirmation status.

## Important

A deployed dashboard is not an income source. Rewards depend on provider eligibility, task completion, network conditions, fees and withdrawal rules. No return is guaranteed.
