---
title: "Publishing as Revisions, Not Edits"
excerpt: "Why SPI Learn treats a published course as an immutable revision, and what that buys you when a catalogue has to stay trustworthy."
date: "Nov 28, 2026"
readTime: "5 min read"
category: "Web Development"
imageUrl: "/images/portfolio/blog-ai.svg"
---

Most content systems let an editor change a published page and call it done. That works until the page is a course outline that students are paying for, and the outline they enrolled against quietly changes underneath them.

SPI Learn takes the other route: publication is a revision.

## What immutability buys

- The public catalogue reads a published snapshot, not a live query against editor state
- Unpublished lesson content stays private, so a draft cannot leak through a preview
- A publish runs through validation first, and version conflicts are checked before the new revision lands
- Rolling back is a pointer change rather than a manual re-edit of someone's work

## The cost

An immutable model means every edit becomes a new record, so storage grows and you have to be deliberate about what a revision contains: modules, lesson order and enabled lessons, not just the title and description.

It also means the editing experience needs a preview step that shows the draft as a student would see it, because there is no "live" version to glance at.

## What the student sees

The homepage previews open actual enabled lessons rather than marketing copy, which means the catalogue can only promise what the published revision actually contains. That constraint is the whole point: if the promise and the content come from the same record, they cannot drift apart.
