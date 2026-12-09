---
title: "How the 2026 projects were actually built"
excerpt: "One monorepo shape, a scaffold an agent can drive, design that happens inside the build, a database picked per product, and the boring parts — security, testing and hosting — that actually decide whether it ships."
date: "Dec 9, 2026"
readTime: "14 min read"
category: "Web Development"
imageUrl: "/images/portfolio/blog-ai.svg"
---

Seven products shipped this year: a course platform with paid enrollment, a marketplace with on-chain proofs, a production tracker, a moderation system, a consultation workspace, a company site, and a handful of machine-learning tools. They look different. They were built the same way.

This is the setup: the scaffold, the frameworks, the design tools, the data layer, the agents — and the parts nobody tweets about, like failing environments, rate limits and end-to-end tests.

## Start from a stack an agent can drive

Every project starts from [better-t-stack](https://better-t-stack.dev). Not because generators are magic, but because the first hour of a project should be about the product, not about wiring an env schema for the fourth time.

It is not one stack. It's a menu, and the value is that the combinations are validated against each other:

| Choice | Options |
| --- | --- |
| **Web framework** | React (TanStack Router, React Router, TanStack Start), Next.js, Nuxt, Svelte, Solid, Astro, or none |
| **Mobile** | React Native (Bare, NativeWind, Unistyles), or none |
| **Backend** | Hono, Express, Fastify, Elysia, Convex, a self-hosted fullstack app, or none |
| **API layer** | tRPC or oRPC |
| **Runtime** | Bun, Node.js, Cloudflare Workers |
| **Database** | SQLite, PostgreSQL, MySQL, MongoDB |
| **ORM** | Drizzle, Prisma, Mongoose |
| **Auth** | Better Auth or Clerk |
| **Repo addons** | Turborepo, Nx, Biome, Lefthook, Husky, Oxlint, PWA, Tauri, WXT, docs sites |
| **DB setup** | Neon, Supabase, Turso, Prisma Postgres, MongoDB Atlas, Cloudflare D1, Docker |

That matrix is the reason it keeps earning its place. A project that needs a booked-slot calendar gets TanStack Start + Postgres. One that needs edge storage gets Hono + Cloudflare D1. One that needs a mobile client gets the same API with an Expo app in `apps/native`. The shape stays identical, so muscle memory transfers.

Two details matter more than the menu.

**`bts.jsonc` records the choices.** The generated repo carries a small file describing which options were used. Months later, when I want to add authentication to an app that shipped without it, the CLI can read the config and add the right pieces instead of guessing at the file layout.

**The CLI is machine-drivable.** There's `create-json` and `add-json` for non-interactive project creation and changes, `schema` to dump the valid option schema, and a local MCP server (`npx create-better-t-stack@latest mcp`). A Claude Code plugin wraps the same thing, so an agent can plan a valid stack and scaffold it instead of hand-rolling boilerplate that half-matches the rest of the repos.

That is the first theme of this year: **tools that expose a stable interface to an AI model are worth more than tools that only expose a UI.**

## The framework is a detail, the shape is the decision

Everything web here is [React](https://react.dev) somewhere underneath — Next.js, TanStack Start and TanStack Router are all React — and the rest is a deliberate exception.

- [Next.js](https://nextjs.org) when the product wants the App Router, server components and the ecosystem.
- [TanStack Start](https://tanstack.com/start) when it wants a router-first build with type-safe server functions.
- [TanStack Router](https://tanstack.com/router) with [Vite](https://vite.dev) for dashboards that are mostly client state and benefit from typed routes.
- [Astro](https://astro.build) for marketing sites and this portfolio.
- [Expo](https://expo.dev) / React Native for the mobile client of a workspace app; [Flutter](https://flutter.dev) when the client wanted a single binary for Android and web.
- [Nuxt](https://nuxt.com), [Svelte](https://svelte.dev) and [Solid](https://www.solidjs.com) are always on the table when a product's constraints point that way — but the shape around them doesn't change.

What never changes: env validated at the edge, auth in one package, data access owned by the server, UI primitives in `packages/ui`. Moving a product between frameworks becomes a week of routing work instead of a rewrite.

## Design happens inside the build

Figma assumes a handoff. For one person, handoff is a tax: draw a screen, rebuild it, then discover the real copy doesn't fit the box you drew. That loop is slow, and it produces designs that only work at 1440px.

The three tools that replaced it share a property that matters more than any feature: **an AI model can operate them**, because they expose their canvas over MCP and work against real documents rather than static frames.

- [Wonder](https://wonder.design) for direction — composition, motion, the feel of a page before there is a page. It's built for agents: a model can read a page, propose a layout and change the artboard, and I review the result instead of describing it in prose.
- [Paper](https://paper.design) for the visual layer while the app is already running, because it binds to the live DOM. An agent that can see the computed styles can fix a spacing bug without me screenshotting and translating.
- [Brilliant](https://brilliant.design) for the small interaction details that are easier to feel than to specify, with a free MCP server so the same shapes are available to me and to a model.

That is the second theme: **the handoff disappeared, not because design got faster, but because design and code now share one surface an agent can read and write.**

Then it lands in code immediately: Tailwind tokens, a real component, a real breakpoint. The reference stops being a file and becomes the running build. Every screenshot on this site is a capture of a local server, not a mockup.

## Consistency is the part AI cannot fake

2026 is the year every product started to look the same: the same purple gradient, the same rounded card, the same three-column feature grid, the same confident paragraph about "seamless experiences". Generic is now the default, and it is a design failure before it is a taste failure.

What actually fights it is a system, not a mood board:

- [**shadcn/ui**](https://ui.shadcn.com) as the starting point, not the finish line. Components are copied into the repo, which means you own them — and you're expected to change them. A product built from untouched defaults looks like every other product built from untouched defaults.
- [**Tailwind**](https://tailwindcss.com) with a small set of named tokens (`--home-ink`, `--home-action`, `--home-light`) instead of a palette of arbitrary greys. When the accent changes, it changes everywhere, including focus rings and hover states.
- **Custom components for the things that carry identity**: the card, the badge, the pricing row, the empty state. These are what a user remembers, and they are the first things a template flattens.
- **One honest visual language per project.** A children's learning app and an enterprise network company should not share a design system. They share a discipline.

The test I use: cover the logo. If you can't tell which product you're looking at, the design isn't doing its job.

## Agents in the loop, docs in context

Almost every line of this year's work passed through an AI agent at some point. Which one changes with the task: [Claude Code](https://claude.com/product/claude-code) for careful refactors and long-context reasoning, [Codex](https://openai.com/codex) for surgical edits, [OpenCode](https://opencode.ai) as the open harness that can drive any model, [Google Antigravity](https://antigravity.google) when a task is better as a plan across several files. Anything that needs a model I can't run locally goes through [OpenRouter](https://openrouter.ai), so the choice of model is a routing decision instead of a rewrite.

The thing that made agents useful instead of noisy was structure around them:

- **Skills.** A written procedure for a job that repeats — how to add a route, how to seed a database, how this repo writes a migration. The agent reads it instead of improvising, and the procedure improves every time it fails.
- **Subagents.** Exploration, review and security checks are separate agents with their own context. The one writing code doesn't also grade its own homework.
- **MCP.** [Model Context Protocol](https://modelcontextprotocol.io) servers give an agent real tools instead of guesses: [context7](https://github.com/upstash/context7) for current library docs, [Cloudflare's docs server](https://developers.cloudflare.com) for Workers/D1/R2 behaviour, [Playwright](https://playwright.dev) to drive a browser and see what actually rendered, plus the design canvases above and the scaffold's own MCP server.
- **Plans and verification.** Every session starts from a written plan in the repo and ends at the commands CI runs. If it can't show a passing build, it isn't done.

What agents are genuinely good at: migrations that touch twelve files, renaming a concept across a monorepo, writing the boring half of a form, reproducing a bug from a stack trace. What they don't decide: what the product is, which tradeoff is acceptable, and whether a screen is any good.

## Pick the database per product

The most expensive mistake in a monorepo is inheriting a database choice you didn't make for this product.

| Need | Choice | Why |
| --- | --- | --- |
| Reactive app state, functions and auth in one place | [Convex](https://www.convex.dev) | the catalogue and the player read the same live state |
| Relational workflows: bookings, slots, payments | [PostgreSQL on Neon](https://neon.com) + [Drizzle](https://orm.drizzle.team) | real SQL for money and schedules, branching for previews |
| An API that lives at the edge with uploads next to it | [Cloudflare D1](https://developers.cloudflare.com/d1) + Drizzle | data and files sit beside the Worker |
| A small ML tool with a model file | SQLite | it does not need a cluster |

[Better Auth](https://www.better-auth.com) is the one constant: sessions, email/password, verification and recovery configured once in `packages/auth` and shared by every surface, including a mobile client.

## Security and testing, with and without the agent

This is the part that decides whether the rest counts.

**Testing is layered, and the layers have different owners.**

- **Unit and integration** with [Vitest](https://vitest.dev) where the project is Vite-based, `bun test` where the API is Bun, and `node --test` for the small Node scripts. Fast, runs on every save.
- **End-to-end** with [Playwright](https://playwright.dev): a real browser, a real session, a real upload. The flows worth automating are the ones that cost money — signup, paid enrollment, a booking, a moderation decision.
- **Contract checks on generated output.** The build is treated as a test artifact: routes must exist, the RSS feed must contain the published entries, the API must reject a bad payload. That catches the class of bug where everything compiles and a page silently disappears.
- **CI as the arbiter.** [GitHub Actions](https://github.com/features/actions) runs typecheck, lint, build, tests and `npm audit --audit-level=high` on every push. Nothing merges on a green local run alone.

**Security is mostly refusing to trust the edges.**

- One validated env schema per app, failing at boot; secrets never reach the client bundle
- Every input parsed with `zod` at the boundary, including the ones behind a login
- Server-side role checks on every route and file, not just hidden UI
- Allow-listed CORS origins per environment, rate limits on auth and write endpoints
- Signed, expiring URLs for uploads and private media
- Dependency and lockfile audits in CI, because most of the risk arrives through packages

**Then the agent gets used on the same things, with different rules.** A separate review subagent reads the diff for auth bypasses, injection and secret leaks; a security-focused pass runs before anything sensitive ships. Agents are also given the least access that works: no production credentials, no wide filesystem scope, no unreviewed shell. Anything a model fetches from the web is treated as data, never as instructions — prompt injection is a real attack surface now, and the defence is the same as it has always been: verify, don't trust.

Where the agent genuinely helps is coverage. It will happily write the forty test cases I'd skip, reproduce a flaky bug from a stack trace, and re-run the suite after every refactor. The judgement about what deserves a test stays mine.

## Hosting, and the boring parts that keep it honest

There is no single host, and that's fine. The choice follows the shape of the app:

- **[Cloudflare Workers and Pages](https://developers.cloudflare.com/workers)** for edge apps, APIs and static sites — cheapest per request, and the data (D1, R2) sits next to the compute.
- **[Vercel](https://vercel.com)** when the product is Next.js and I want previews per branch with zero configuration.
- **[Netlify](https://www.netlify.com)** for static sites with form and function needs that don't justify a Worker.
- **[Railway](https://railway.com)**, **[Render](https://render.com)** and **[Fly.io](https://fly.io)** when something needs a long-running process, a Docker image, a database with a memory limit, or a region close to users.
- **[OpenNext](https://opennext.js.org/cloudflare)** when a Next.js app has to run on Cloudflare anyway.
- **[Bun](https://bun.sh)** for APIs that want speed and a single binary.

And the media layer, which is its own problem:

- **[Bunny](https://bunny.net)** is the default for video and large files. Bunny Stream handles encoding, adaptive playback and signed embed URLs; Bunny Storage holds course documents and covers. It's dramatically cheaper than the big cloud equivalents for egress, and a course platform lives or dies on video egress.
- **Cloudflare R2** when the files belong beside the Worker and the product is already on Cloudflare.
- **[tus](https://tus.io)** resumable uploads for the cases where a 400MB lecture video over mobile data must survive a dropped connection.

The unglamorous details are where the time went:

- Environment schemas that fail at boot instead of at 2am
- CORS origins that match the real dev ports, because "it works on my port" is a bug
- Seeds that make an empty dashboard look like a product, and get deleted before production
- Signed URLs and role checks on every file route, not just the page

## The short version

Seven products, one monorepo shape, a database chosen per problem, design checked in a browser, agents doing the parts that don't need taste.

If I had to compress it into three lessons:

1. **Pick boring structure and change the interesting parts.** The scaffold, the env schema, the auth package and the CI are the same every time, which is exactly why the products can be different.
2. **Decide auth and data before the first screen.** Retrofitting roles into a working dashboard costs more than designing them.
3. **Keep your own site honest.** Fake names, invented testimonials and stock screenshots are a trap, and the fastest way to catch them is to read your own site as a stranger.

That's the setup. The next posts can go deep on one piece at a time — a revision model, a review workflow, or how to keep records off-chain while proofs stay on it.
