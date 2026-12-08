---
title: "Review States Beat Chat Threads"
excerpt: "Notes from building Raad, a multimedia production system where every asset has a version and every version has a state."
date: "Aug 20, 2026"
readTime: "4 min read"
category: "Web Development"
imageUrl: "/images/portfolio/blog-it.svg"
---

Media teams usually track review in whatever is open: a chat thread, a shared folder, a comment on a frame. The work gets done, but nobody can answer "which version was approved, by whom, and what changed after that" without scrolling.

Raad models the answer instead.

## Three things that have to be explicit

- **Versions.** Every upload is a version of an asset, not a replacement of it
- **States.** A version moves through review, revision and approval, and each transition is recorded
- **Permissions.** Who can move an asset into each state is checked in code, not assumed from a role name in a document

## Why the worker matters

Uploads and processing sit in a separate worker process. That keeps a slow job from holding a request open, and it means a retry does not force the reviewer to re-upload the file.

Media lives in object storage (Cloudflare R2 in production, a signed local filesystem adapter for development), while the database keeps the workflow record. Splitting those two lets you develop offline without pretending a bucket exists.

## The unglamorous part

Session handling, CORS between separately hosted web and API origins, and upload size limits are where a system like this actually fails. Getting those boring pieces right is what makes the review model worth having.
