---
title: "Smart Agricultural Marketplace"
description: "Barwaaqo: a multi-role marketplace for farmers, buyers and delivery partners, with blockchain proofs for the steps people argue about."
longDescription: "Next.js for the web app, Flutter for the Android/iOS client, Hono on Cloudflare Workers for the API, D1 with Drizzle for marketplace records, and R2 for product images, avatars and verification documents. Better Auth handles accounts across all three surfaces. A Solidity ProofRegistry, called through viem, records only the trust-critical snapshots: product registration, order creation, escrow and payment confirmation, shipment, delivery and dispute resolution."
technologies:
  - Next.js
  - Flutter
  - Hono
  - Cloudflare Workers
  - Cloudflare D1
  - Drizzle
  - Solidity
  - viem
features:
  - Buyer, farmer, delivery partner and administrator roles across web and mobile
  - Cart, payment, delivery tracking, receipt confirmation and ratings
  - Farmer listings with verification documents and delivery-partner choice
  - Product reviews, disputes and proof receipts the buyer can inspect
  - Admin moderation over marketplace records
  - On-chain proofs for registration, orders, escrow, shipment and delivery
gallery:
  - "/images/portfolio/smart-agric-web-dashboard.jpg"
  - "/images/portfolio/smart-agric-web-browse.jpg"
  - "/images/portfolio/smart-agric-web-farmer.jpg"
  - "/images/portfolio/smart-agric-web-delivery.jpg"
  - "/images/portfolio/smart-agric-dashboard.jpg"
  - "/images/portfolio/smart-agric-browse.jpg"
  - "/images/portfolio/smart-agric-delivery.jpg"
category: "Web Development"
featured: false
order: 6
status: "in-progress"
year: 2026
---

Agricultural trade breaks down when nobody can prove what happened: which farm a product came from, whether payment actually cleared, whether the delivery arrived. Barwaaqo splits that in two.

## The split

- Off-chain, D1 keeps everything a marketplace needs to run daily: profiles, products, carts, orders, payments, delivery updates, notifications, admin actions and reviews
- On-chain, only the events people argue about get a proof: product registration, order creation, escrow and payment confirmation, shipment, delivery completion and dispute resolution

## Roles

Four of them, with different views of the same data. Buyers browse and track, farmers manage their shelf and choose a delivery partner, delivery partners update state and take ratings, and administrators verify accounts and resolve disputes. The Flutter client is the official mobile build; it talks to the same Hono API as the web app.

