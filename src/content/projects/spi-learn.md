---
title: "SPI Learn"
description: "Learning platform for the Somali Polytechnic Institute, from course catalogue to paid enrollment."
longDescription: "React and TanStack Start on Cloudflare Workers, Convex for data and auth, Better Auth accounts, Bunny Storage for documents and covers, and Bunny Stream for resumable video. Published course revisions are immutable, so the public catalogue always reads a validated snapshot while drafts stay private."
technologies:
  - TypeScript
  - TanStack Start
  - Convex
  - Better Auth
  - Cloudflare Workers
  - Bunny Stream
features:
  - Public catalogue and course outlines built from immutable published revisions
  - Free self-enrollment, plus paid enrollment verified against a receipt
  - Admin course drafts, modules, lessons, covers and PDF uploads
  - Sequential lesson progression with saved completion and resume
  - Announcements and inbox notifications with delivery status and retry
  - Date-filtered CSV exports for learning and payment records
liveUrl: "https://preview.spielearning.com"
gallery: []
category: "Web Development"
featured: true
order: 1
status: "in-progress"
year: 2026
---

The institute needed a platform where a student could find a course, pay for it, and pick up where they left off, while the office kept control of what was published.

## What the build covers

- Publication as a revision, not an edit: drafts stay private until validation passes, and version conflicts are checked before a publish lands
- Accounts with optional email verification, password recovery, live student admin authorisation and profile preferences
- Media handled by Bunny: resumable video uploads, course collections, processing jobs, thumbnails and signed player embeds
- Access rules that follow the student: protected lessons and downloads, sequential progression, My Courses and a wishlist
- Admin tooling for suspension and reactivation with audit history, plus CSV exports for learning and payments

## Still open

Online checkout is not connected, so paid enrollment relies on an administrator verifying an external receipt. Email delivery is wired through Resend but waits on a verified sending domain. AI features and assessments are outside the current release scope.
