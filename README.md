# Fronk Portfolio

Personal portfolio for **Kunanon Jarat** — Next.js 16 (App Router), Payload CMS 3, TypeScript, Tailwind CSS v4, and Firebase-oriented conventions (see `.cursor/rules/`).

## Prerequisites

- Node.js **20.9+**
- **pnpm** 9+ (or run via `npx pnpm@10`)
- **MongoDB** locally or a **Firestore MongoDB-compatible** connection string for production

## Setup

1. Copy environment variables:

   ```bash
   cp .env.example .env
   ```

2. Set `PAYLOAD_SECRET`, optional `REVALIDATION_SECRET`, `NEXT_PUBLIC_APP_URL`.

3. **Database (pick one)**  
   - **SQLite (simplest local):** `USE_SQLITE=true` in `.env` — creates `payload-local.sqlite` at the repo root (no Docker).  
   - **MongoDB:** `USE_SQLITE=false`, set `DATABASE_URL`, then e.g. `docker compose up -d`.

4. Install and run:

   ```bash
   pnpm install
   pnpm dev
   ```

5. Open **Payload admin**: [http://localhost:3000/admin](http://localhost:3000/admin) — create the first admin user in **development** (user registration is closed in production).

6. (Optional) Seed from legacy `data/portfolio.json` and `_posts/*.md`:

   ```bash
   pnpm seed
   ```

## Scripts

| Command              | Description                          |
| -------------------- | ------------------------------------ |
| `pnpm dev`           | Next.js dev server                   |
| `pnpm build`         | Production build                     |
| `pnpm start`         | Start production server              |
| `pnpm lint`          | ESLint                               |
| `pnpm generate:types`| Regenerate `src/payload-types.ts`    |
| `pnpm generate:importmap` | Refresh Payload admin `importMap` |
| `pnpm seed`          | Import legacy JSON + markdown        |

## Project layout

- `src/app/(frontend)/` — Public site (home, projects, blog, contact, resume)
- `src/app/(payload)/` — Payload admin + REST API (`/api/...`)
- `src/collections/` — Payload collections (`users`, `media`, `posts`, `projects`)
- `src/lib/firebase/` — Client/server Firebase stubs (wire to Secret Manager in prod)
- `public/llms.txt` — GEO / LLM summary file

## Infrastructure (next steps)

- Point `DATABASE_URL` / `FIRESTORE_MONGODB_URI` at your managed database.
- Configure Firebase App Hosting, Cloud Storage (media), GA4, and Secret Manager per `.cursor/rules/firebase.mdc`.
- Implement the Gen 2 function described in `functions/README.md` (Firestore `contacts` → Resend).

## License

Private project — all rights reserved unless otherwise stated.
