---
title: "Smart Agricultural Marketplace"
description: "Marketplace connecting farmers, buyers and delivery partners, with blockchain-backed proofs."
longDescription: "Relational data holds the working marketplace: users, products, carts, orders, payment references, delivery updates and reviews. Trust-critical events are recorded on-chain instead, so product registration, order creation, escrow confirmation, shipment and dispute resolution can be verified rather than taken on faith."
technologies:
  - Next.js
  - Hono
  - Cloudflare Workers
  - PostgreSQL
  - Blockchain
features:
  - Farmer, buyer, delivery partner and administrator roles
  - Direct listings from farmers instead of intermediary resale
  - On-chain proofs for registration, orders, escrow, shipment and delivery
  - Admin moderation, verification and dispute resolution
  - Web and mobile clients over the same API
gallery: []
category: "Web Development"
featured: false
order: 6
status: "in-progress"
year: 2025
---

Agricultural trade breaks down when nobody can prove what happened: which farm a product came from, whether payment actually cleared, whether the delivery arrived. The design splits that in two.

## The split

- Off-chain, the application keeps everything a marketplace needs to run daily: profiles, products, carts, orders, payments, delivery updates, notifications, admin actions and reviews
- On-chain, only the events people argue about get a proof: product registration, order creation, escrow and payment confirmation, shipment, delivery completion and dispute resolution

## Roles

Four of them, with different views of the same data: farmers list and manage produce, buyers browse and track, delivery partners update logistics, and administrators verify accounts and resolve disputes.
