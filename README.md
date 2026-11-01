# CopyCtrlPaste

A community AI prompt library: browse, search, copy, save, remix and share prompts, with optional Before/After images.

Stack: Next.js 15 (App Router) · React 19 · TypeScript · Tailwind 3 · Prisma 6 + PostgreSQL · NextAuth v4 (credentials + optional Google) · Cloudinary (optional).

## Quick start

```bash
npm install
cp .env.example .env        # then set NEXTAUTH_SECRET
npm run db:up               # PostgreSQL via Docker (or point DATABASE_URL at your own)
npx prisma migrate dev      # applies prisma/migrations
npm run db:seed             # categories, AI tools, admin + demo creators and prompts
npm run dev                 # http://localhost:3000
```

Seeded logins: `admin@copyctrlpaste.dev / Admin12345!` (admin), `mira|devon|sana@example.com / Demo12345!`. Change or remove these before any public deployment.

## Configuration

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_URL`, `NEXTAUTH_SECRET` | Auth.js base URL and signing secret (`openssl rand -base64 32`) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Optional. The Google button appears only when both are set |
| `CLOUDINARY_CLOUD_NAME` / `_API_KEY` / `_API_SECRET` | Optional. Without them uploads go to `public/uploads` (development only, not for production) |

Branding (name, logo mark, tagline, nav, social links, upload limits, default categories/tools) lives in `src/config/site.ts`. After seeding, categories and AI tools are managed in the admin panel (`/admin`).

## What is implemented

- Public: home, explore (search over title/description/prompt/category/tags, combinable filters, 5 sorts, pagination), categories, prompt pages, creator profiles.
- Prompt page: side-by-side Before/After with lightbox and optional slider, full prompt with copy, expandable long prompts, `[VARIABLE]` fill-in with a customized copy (original never modified), related prompts, remixes, report.
- Auth: register, login, logout, forgot/reset password (hashed tokens, 1h expiry), bcrypt, JWT sessions, suspended accounts blocked on every request.
- Contributors: upload with drag-and-drop image uploader (progress, type/size/magic-byte validation), drafts, visibility (public/unlisted/private), duplicate warning (exact hash + word-3-gram similarity), edit with version history, remix with attribution.
- Library: saved, liked, private collections (create, rename, delete, add, remove). Dashboard with real metrics and Published/Drafts filters.
- Admin: stats, report review (dismiss, resolve, remove prompt, suspend author), prompt feature/remove/restore, user suspension, category and tool management. Every admin route re-checks the role on the server.
- Trending: `copies7d + 3·likes7d + 4·saves7d + 0.1·all-time`, divided by `1 + ageDays/30`, computed in SQL from `CopyEvent`/`Like`/`SavedPrompt` timestamps. Popular creators are ranked by their prompts' real engagement.

## Notes and known gaps

- No email provider is bundled. Password reset links are logged to the server console and, outside production, shown on screen. Wire a real sender in `src/app/api/auth/forgot-password/route.ts`.
- Rate limiting is an in-memory throttle (per server instance). Use a shared store (Redis) if you run several instances.
- Privacy policy and terms are placeholder text and need legal review.
- The version history UI lists versions; restore exists as `POST /api/prompts/[id]/versions` but has no button yet.
- `npm run build` needs network access for Google Fonts.
