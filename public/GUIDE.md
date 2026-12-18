# `public/` — Static Public Assets Guide

Everything in this folder is served publicly at the root URL (`https://oddbranch-board.vercel.app/<filename>`).

## Contents
- `brief.md` — Rendered inside the **Oddbranch brief** accordion on the Roadmap tab. See `docs/guides/BRIEF_GUIDE.md` for formatting rules.
- Optional static images (e.g., `/screenshot.png`) referenced via absolute root path inside `brief.md` or task `briefMd`.

## Security Rule
- **NEVER** store private client credentials, API keys, `.env` values, or personal sensitive files inside `public/`.
