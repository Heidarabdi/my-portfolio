---
title: "Laxiriir Expert"
description: "Video-first consultation platform for booking and joining sessions with experts."
longDescription: "A TypeScript monorepo for consultations with doctors, tutors, sheikhs and advisors. The Fastify API handles Better Auth sessions, expert availability and conflict-safe booking on PostgreSQL through Drizzle, while the TanStack Start web app and the Expo mobile client share the same Zod contracts. Role-aware routing keeps clients, experts and admins on their own surfaces."
technologies:
  - TypeScript
  - Fastify
  - TanStack Start
  - PostgreSQL
  - Drizzle
  - Expo
features:
  - Role-aware client, expert and admin routes
  - Expert-managed availability with conflict-safe booking
  - 24-hour cancellation and reschedule policy
  - Shared Zod contracts across API, web and mobile
  - Embedded PostgreSQL integration tests in CI
githubUrl: "https://github.com/Heidarabdi/laxiriir_expert_monorepo"
gallery:
  - "/images/portfolio/laxiriir-experts.jpg"
  - "/images/portfolio/laxiriir-dashboard.jpg"
  - "/images/portfolio/laxiriir-sessions.jpg"
category: "Web Development"
featured: false
order: 5
status: "in-progress"
year: 2026
---

Plenty of experts already sell their time online, but the booking, the payment and the video call usually live in three different products. Laxiriir Expert is being built as one place to find an expert, hold a slot and join the session.

## What is built

- Better Auth email-password accounts, verification and recovery, with booking ownership preserved through identity reconciliation
- Expert discovery and availability APIs, with expert-side creation, editing and deletion of slots
- Client booking history, cancellation and same-expert rescheduling under a 24-hour policy
- A Fastify and TypeScript API with OpenAPI, Drizzle migrations and embedded PostgreSQL tests
- An Expo mobile client already wired to the shared environment and API-client packages

## What is next

Payments with webhook reconciliation, an authorised video room per session, and reminders over email and SMS. Payments, video, and reminders are still open in the repository roadmap.
