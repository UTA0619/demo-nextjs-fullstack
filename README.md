# Full-Stack Web App with Next.js + Supabase

Production-ready full-stack task manager built with Next.js 15 App Router, Supabase Auth, Postgres with RLS, and Tailwind CSS. Deployed on Vercel.

## Stack

- **Framework**: Next.js 15 (App Router, Server Components)
- **Database**: Supabase (Postgres + Row Level Security)
- **Auth**: Supabase Auth (email/password, session cookies)
- **Styling**: Tailwind CSS
- **Language**: TypeScript (strict mode)
- **Deployment**: Vercel

## Features

- Server-side rendering with Next.js Server Components
- Supabase Auth with cookie-based sessions (`@supabase/ssr`)
- Protected routes via server-side auth check
- Real-time UI updates with optimistic state
- Row Level Security — users only see their own data
- API routes for client-side mutations
- Fully typed with TypeScript

## Project Structure

```
app/
├── auth/login/          # Login page
├── dashboard/           # Protected dashboard (SSR)
└── api/tasks/           # REST API routes
components/
└── TaskList.tsx         # Client component with optimistic UI
lib/supabase/
├── server.ts            # Server-side Supabase client
└── client.ts            # Client-side Supabase client
```

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Set up environment variables
cp .env.example .env.local
# Fill in your Supabase project URL and anon key

# 3. Start dev server
pnpm dev
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |

---

Built by [Takeshi](https://www.upwork.com/freelancers/takeshironceros) · Available for hire on Upwork
