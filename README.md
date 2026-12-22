# Gurukul Study Park — Student Residential Hostel Website

**Tagline:** *A Home Away From Home.*  
**Address:** A/248, Sainik Kunj, Nanda Nagar (Kunraghat), Gorakhpur, Uttar Pradesh – 273008, India (Near Sanatan Dharm Mandir and HP Defence Academy).

This repository contains the complete full-stack Next.js (App Router), TypeScript, Tailwind CSS, GSAP + Lenis, Drizzle ORM, and PostgreSQL web application for **Gurukul Study Park** (for students from KG to Class 12).

---

## Technology Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript (`strict: true`), Tailwind CSS v4, Lucide React
- **Animations:** GSAP, GSAP ScrollTrigger, Lenis smooth scrolling, Framer Motion
- **Backend:** Next.js Route Handlers, `proxy.ts` route protection, Zod server-side validation, `scrypt` password hashing, `jose` HS256 signed HttpOnly session cookies
- **Database:** PostgreSQL (Neon / Vercel Marketplace PostgreSQL) with Drizzle ORM & SQL migrations (`drizzle/migrations/`)
- **Images:** `next/image` with AVIF/WebP optimization and centralized placeholder configuration (`lib/images.ts`)

---

## 1. Install Dependencies

```bash
npm install
```

---

## 2. Configure Environment Variables

Copy `.env.example` to `.env.local` (never commit `.env` or `.env.local`):

```bash
cp .env.example .env.local
```

Set the required variables:

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (Neon / Vercel Marketplace PostgreSQL or local PostgreSQL). |
| `AUTH_SECRET` | Random 32+ character signing secret for admin session cookies (`openssl rand -hex 32`). |
| `NEXT_PUBLIC_SITE_URL` | Canonical public URL without trailing slash (e.g. `https://gurukulstudypark.in`). |
| `WHATSAPP_PHONE_NUMBER` | Optional hostel WhatsApp number without `+` or spaces (e.g. `919876543210`). If left empty, WhatsApp actions disable gracefully. |
| `ADMIN_SEED_NAME` | Administrator display name used when running `npm run db:seed-admin`. |
| `ADMIN_SEED_EMAIL` | Administrator sign-in email used when running `npm run db:seed-admin`. |
| `ADMIN_SEED_PASSWORD` | Administrator password (min 8 chars) used when running `npm run db:seed-admin`. |
| `NEXT_PUBLIC_GOOGLE_MAPS_URL` | Optional verified Google Maps place URL (falls back to address directions automatically). |
| `NEXT_PUBLIC_SUPABASE_IMAGES_HOST` | Optional Supabase Storage hostname for future uploaded images. |

---

## 3. Configure PostgreSQL & Apply Drizzle Migrations

1. Provision a PostgreSQL database (recommended on Vercel: **Neon** via the Vercel Marketplace).
2. Ensure `DATABASE_URL` is set in `.env.local` (and in Vercel Environment Variables for Production/Preview).
3. Apply the included SQL migrations:

```bash
npm run db:migrate
```

*(If you modify `lib/db/schema.ts`, generate a new migration with `npm run db:generate` before migrating.)*

---

## 4. Create the Initial Administrator

There is intentionally **no public admin registration page**. Create (or update) the initial administrator via the secure seed script:

```bash
npm run db:seed-admin
```

This hashes `ADMIN_SEED_PASSWORD` with `crypto.scrypt`, creates/updates the `admin_users` record, and seeds default visit time slots, website content, and gallery placeholders if those tables are empty.

---

## 5. Run Locally

```bash
npm run dev
```

- Public website: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin/login`
- Admin dashboard: `http://localhost:3000/admin`
- Health check: `http://localhost:3000/api/health`

Run quality checks anytime:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

---

## 6. How to Replace Placeholder Photographs

All current photographs in `public/images/` are temporary editorial placeholders.

1. Replace the image files under `public/images/` keeping the descriptive structure (`hero/`, `about/`, `morning/`, `study/`, `dining/`, `food/`, `sports/`, `rooms/`, `building/`, `activities/`), **or**
2. Update paths/captions in `lib/images.ts`, **or**
3. Use the **Admin Dashboard -> Photo Gallery** (`/admin/gallery`) to add, reorder, publish, or hide gallery photographs stored in PostgreSQL (supports both `/images/...` and future HTTPS Supabase Storage URLs—set `NEXT_PUBLIC_SUPABASE_IMAGES_HOST` in `.env` when using external Supabase URLs).

---

## 7. How to Configure WhatsApp

Set `WHATSAPP_PHONE_NUMBER` on the server using international digits with **no `+`, spaces, or dashes**:

```env
WHATSAPP_PHONE_NUMBER="919876543210"
```

- When configured, the floating WhatsApp button, Navbar/Contact links, and post-booking WhatsApp follow-up button (pre-filled with the booking reference and visit details) become active automatically.
- When left blank, no fake number is shown and WhatsApp actions inform visitors gracefully that direct contact details are being updated.

---

## 8. Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repository into **Vercel** (Framework Preset: **Next.js**).
3. In Vercel -> **Integrations / Marketplace**, provision **Neon Postgres** (or another Vercel Marketplace PostgreSQL provider) and connect it to both Production and Preview environments (`DATABASE_URL`).
4. Add environment variables in **Vercel Project Settings -> Environment Variables**:
   - `DATABASE_URL` (auto-linked by Neon integration; keep Production and Preview databases separate)
   - `AUTH_SECRET` (generate a unique 32+ char secret)
   - `NEXT_PUBLIC_SITE_URL` (your production domain)
   - `WHATSAPP_PHONE_NUMBER` (hostel's verified WhatsApp number)
5. Run migrations against your production database (`DATABASE_URL=... npm run db:migrate`) or set your Vercel Build Command to:
   ```bash
   npx drizzle-kit migrate && npm run build
   ```
6. Run `npm run db:seed-admin` once against your production database (using production `DATABASE_URL` and `ADMIN_SEED_*` env vars) to create the administrator account.
7. Verify `/api/health` returns `{"ok":true,"databaseConfigured":true,"databaseConnected":true}`, submit a test visit booking, sign in at `/admin/login`, confirm the booking, and verify persistence.

---

## 9. Troubleshooting Common Errors

- **`503 Visit booking database is not configured yet`:** Verify `DATABASE_URL` is set in `.env.local` or Vercel Environment Variables and redeploy.
- **Database SSL / connection errors:** Managed providers like Neon require `?sslmode=require` in `DATABASE_URL`. `lib/db/index.ts` handles SSL automatically for remote hosts.
- **`401 Authentication required` on `/admin`:** Run `npm run db:seed-admin` with your `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD` and ensure `AUTH_SECRET` is set consistently across server instances.
- **GSAP horizontal gallery or pinning looks misaligned after window resize:** Refresh the page or wait for lazy images; `ScrollTrigger` automatically refreshes on resize.
