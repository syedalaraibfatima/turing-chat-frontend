# TuringTech Test — Frontend

Next.js 14 (App Router, all client components) + Tailwind v4 frontend for
the ChatGPT-clone take-home.

## Stack

- **Next.js 14** — App Router with `"use client"` on every page
- **React 18** — UI framework
- **Tailwind CSS v4** — styling, via `@tailwindcss/postcss`
- **lucide-react** — icon set

## Setup

```bash
cd frontend
npm install
cp .env.example .env.local                 # set NEXT_PUBLIC_API_URL if needed
npm run dev                                # starts on http://localhost:3000
```

The backend must be running at the URL in `NEXT_PUBLIC_API_URL`
(default `http://localhost:4000/api`).

## Routes

| Path | Purpose |
|---|---|
| `/` | Redirects to `/chat` (if logged in) or `/login` |
| `/login` | Email + password login. Stores JWT in localStorage. |
| `/signup` | Create account. Auto-logs in. |
| `/chat` | Empty state — sidebar + centered logo + input |
| `/chat/[id]` | Active chat detail — messages, tabs, input |

## State management

Local component state with React hooks (`useState`, `useEffect`). For an app
this size, adding React Query / Zustand would be overhead for no benefit.
At scale, the obvious extraction point is the chat list + active-chat
messages — those would go into React Query so refetches stay in sync.

## Handling the 10–20s LLM delay

In `app/chat/[id]/page.jsx`, `sendMessage`:

1. Appends an optimistic user-message bubble with a `tmp-…` id immediately.
2. Sets `waiting=true`, which:
   - Disables the input and send button (prevents duplicate sends).
   - Shows the "Assistant is typing…" indicator below the messages.
3. Awaits `POST /api/chats/:id/messages` (the long request).
4. On success, swaps the temp message for the server's real one and
   appends the assistant reply.
5. Refreshes the sidebar so the chat title and order update.

Because the long request lives inside a normal client-side `fetch`, the
user can still:

- Open/close the sidebar
- Click into other chats (which loads instantly)
- Navigate away entirely (the request is abandoned but the user message
  is already persisted server-side)

## Why not Next.js server components / server actions?

The Figma + spec asked for Next.js; I used it for routing, file structure,
and the build pipeline, but every page is `"use client"`. Chose this for
honest scope reasons: I had ~9 hours and a 10-month .NET/Angular
background — server components, server actions, and route handlers add a
learning curve that doesn't change the UX. The chat flow is fundamentally
client-side (long-running fetch, optimistic updates), so it lives there.

If extending this beyond the test, I'd move auth to a Next route handler
+ httpOnly cookie (so the JWT isn't in localStorage) and convert the
chat-list fetch to a server component for the initial paint.

## Known gaps vs. spec

- **No Supabase / Google OAuth** — custom JWT only. The Google/Apple
  buttons on the login & signup pages are visual stubs.
- **No streaming responses** — the assistant message arrives in one chunk
  after the simulated delay. Streaming via SSE would be a clean follow-up.
- **"Quick Actions" / "Spaces" sidebar items** — visual stubs from the
  Figma; only "New chat" + chat history are wired up.
- **`Output / Steps / Questions` tabs** — visual stubs; only "Output" has
  real content.
- **Dark/light mode toggle** — visual stub; design is dark-only for now.

## Known npm audit findings

`npm audit` reports a few Next.js advisories whose fix path is a Next 16
major upgrade. They are not exploitable in a local-dev / Vercel-hosted
context for this app (no `next/image` exposed to attacker-controlled
URLs, no public middleware). Documented here for transparency; a
follow-up would be the Next 16 migration.
