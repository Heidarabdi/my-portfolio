---
title: "Raad — SMPMS"
description: "Multimedia production management for teams that review, revise, approve and deliver assets."
longDescription: "A React and Vite dashboard in front of a Fastify API, with Neon PostgreSQL for structured records and Cloudflare R2 for media. Roles, review states and versions are modelled explicitly so every revision leaves a trace, and a separate worker process handles the jobs that should not block a request."
technologies:
  - TypeScript
  - React
  - Fastify
  - PostgreSQL
  - Cloudflare R2
  - Bun
features:
  - Explicit state transitions for review, revision and approval
  - Code-backed role permissions per workflow
  - Upload limits and predictable browser download behaviour
  - Background worker for media processing
  - Docker-free local stack against an isolated database branch
gallery:
  - "/images/portfolio/raad-projects.jpg"
  - "/images/portfolio/raad-project-detail.jpg"
  - "/images/portfolio/raad-asset-versions.jpg"
  - "/images/portfolio/raad-dashboard.jpg"
category: "Web Development"
featured: false
order: 4
status: "in-progress"
year: 2026
---

Teams that produce video, images, audio, scripts and subtitles usually track review in chat threads. Raad turns that into a system: every asset has a version, every version has a state, and every state change has an owner.

## What the build covers

- Workspaces and role identities for people who upload, review, approve and deliver
- A workflow model where each transition is checked against permissions rather than assumed
- Media stored in Cloudflare R2, with a signed local filesystem adapter for offline development
- Session and CORS behaviour hardened for a separately hosted web app and API
- A worker process for background jobs, so uploads and processing stay off the request path

## Still open

The README is candid about launch gates: deployment verification, proxy and IP validation, the remaining auth recovery states and transactional email evidence are all still open.
