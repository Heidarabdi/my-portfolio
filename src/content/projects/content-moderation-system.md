---
title: "Content Moderation System"
description: "Social platform for posts and media where AI-assisted moderation feeds an admin review queue."
longDescription: "A separated web app and API over PostgreSQL: users publish posts and media uploads under a size limit, automated checks flag what needs attention, and administrators work the resulting review queue. Runtime logs are structured JSONL with a retention window, and admin accounts are bootstrapped rather than hand-edited."
technologies:
  - Node.js
  - Bun
  - React
  - PostgreSQL
  - Neon
features:
  - User posts and media uploads with a configurable size ceiling
  - AI-assisted moderation that routes content to an admin review queue
  - Bootstrap and seeding flow for admin accounts and demo content
  - Structured JSONL runtime logs with a retention window
  - CORS, session and upload handling split across web and API origins
gallery: []
category: "Machine Learning"
featured: false
order: 17
status: "in-progress"
year: 2026
---

Moderation is the unglamorous half of running a social product, so this build starts with it: uploading, flagging, reviewing and logging are the features, and the posting is what feeds them.

## What the build covers

- A web app and API that deploy and fail independently
- Upload handling with a byte limit and a chosen storage directory
- Admin tooling bootstrapped from a command, with demo content seeded separately
- Structured logs written as JSONL into a server-owned directory, pruned by retention days
- A one-command Windows setup that checks Node, pnpm and Bun before installing

## Notes

Environment and setup documentation lives in the README, including the database push, seed and admin bootstrap order, so a fresh clone does not depend on tribal knowledge.
