# MILK & BEAN

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Neon Postgres · Drizzle ORM.

Live: https://milk-and-bean.vercel.app

## Run locally

```bash
npm install
cp .env.example .env.local     # fill in the values (see below)
npm run db:push                # create tables in Neon
npm run db:seed                # add categories + sample products (insert-only, never overwrites)
npm run dev                    # http://localhost:3000
```

Other scripts: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run db:check`, `npm run db:generate`.

## Environment variables

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon pooled connection string (server only) |
| `ADMIN_EMAIL` | Admin sign-in email |
| `ADMIN_PASSWORD_HASH` | Generate with `npm run admin:hash -- "a long password"` |
| `ADMIN_SESSION_SECRET` | Long random string used to sign the admin session cookie |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for metadata, sitemap and Open Graph |

## Admin

`/admin` (sign in at `/admin/login`). Manage products (add, edit, delete/hide, prices, stock, images), view and update orders, read messages and see newsletter subscribers. Every admin page and every admin server action checks the session itself.

Deleting a product that appears in past orders hides it instead, so order history stays intact.

## Media

- Photos: `public/images/{hero,products,cold-coffee,hot-coffee,about,journal,bakery}/` (Unsplash). Credits in `public/images/CREDITS.md`.
- Videos: `public/videos/cold-coffee.mp4` and `public/videos/hot-coffee.mp4` (Pixabay). Replace either file with your own footage using the same name. A missing file is detected and the section falls back to a poster photo.
- Brand: `public/brand/` (horizontal logo for light and dark backgrounds, icon, light icon). The favicon is `src/app/icon.svg`.

## Editing content

- Business details, social links, navigation: `src/lib/site.ts` (sample content, replace before launch)
- Journal articles: `src/lib/journal.ts`
- Products and categories: the admin dashboard (initial data in `src/db/seed-data.ts`)

## Orders and payments

Checkout creates an **order request** (status `inquiry`). No payment is taken online. Prices, availability and stock are always read from the database on the server; stock is reserved atomically per line.

## Deploy to Vercel

1. Push the repo to GitHub and import it in Vercel (or run `vercel` from this folder).
2. Add the five environment variables above in Project Settings → Environment Variables.
3. Deploy. Run `npm run db:push` and `npm run db:seed` once against your database.
