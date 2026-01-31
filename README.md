# Zercel Studio — MVP

This repository contains a production-ready MVP for Zercel Studio: a premium, cinematic web design agency built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and a lightweight Three.js scene using @react-three/fiber. Contact submissions are saved to Supabase.

Getting started

1. Install dependencies

```bash
npm install
```

2. Environment variables (create `.env.local`)

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

3. Create the `contacts` table in your Supabase project — run the SQL in `supabase/contact_table.sql` (Supabase SQL editor or psql).

4. Run locally

```bash
npm run dev
```

Deployment

- Deploy the Next.js app to Vercel (recommended). Add the two `NEXT_PUBLIC_SUPABASE_*` env vars in Vercel.
- Keep the database in Supabase; use the SQL migration to create the `contacts` table.

Notes & future improvements

- Add server-side validation and rate-limiting for form submissions.
- Add admin UI or Zapier integration for new lead notifications.
- Replace placeholder concept work with real case studies and richer imagery.
