
# LoopMates — Letterloop‑style Starter

Minimal starter for a private group newsletter app.

## What's inside
- Next.js (App Router) structure (no deps installed here; just scaffolding)
- API route stubs for issues, cron, inbound email
- Prisma schema
- Simple MJML-based digest renderer (placeholder)
- Tailwind-ready layout (no config added)
- Environment variables example

## Quick start
1. Create a new GitHub repo and upload these files.
2. `pnpm init` (or npm/yarn) and add deps:
   - next react react-dom typescript tailwindcss @prisma/client prisma mjml zod
   - (email) resend or postmark; (db) pg; (auth) @supabase/supabase-js or next-auth
3. Set env vars from `.env.example`.
4. Run Prisma: `npx prisma init` then `npx prisma migrate dev`.
5. Implement provider SDKs (email, auth) in `/lib` based on your choices.

This repo is intentionally minimal so you can choose providers.
