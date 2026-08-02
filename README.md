# HousingInUS

A free, English-first housing marketplace for the entire United States. Users can post and browse:

- **Roommates** — find or offer a roommate
- **Sublease** — seek or offer a sublease
- **Relet** — seek or offer a relet

All contact happens through **on-site messages only**. No email or phone numbers are exposed on listings.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Prisma + SQLite (local dev)
- Cookie-based session auth (signup / login / logout)

## Getting started

```bash
npm install
npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Main routes

| Route | Description |
|-------|-------------|
| `/` | Home |
| `/roommates`, `/sublease`, `/relet` | Category listings |
| `/roommates/new`, etc. | Create a listing (requires login) |
| `/signup`, `/login` | Authentication |
| `/profile` | Your account and listings |
| `/messages` | In-site conversations |

## Environment

Copy `.env.example` to `.env`:

```
DATABASE_URL="file:./dev.db"
SESSION_SECRET="change-this-to-a-long-random-string-in-production"
```

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run db:push` — sync Prisma schema to database
- `npm run db:studio` — open Prisma Studio

## Notes

- Listings are free; no payment flow is implemented.
- SQLite is used for local development. Switch to PostgreSQL for production by updating `prisma/schema.prisma` and `DATABASE_URL`.
