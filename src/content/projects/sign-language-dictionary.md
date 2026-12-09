---
title: "Sign Language Dictionary"
description: "Searchable sign language dictionary with images, videos, accounts and admin content tools."
longDescription: "A React and Vite front end over a Node and Express API with PostgreSQL, deployed on Cloudflare: Workers proxy the API and serve media from R2, with the backend running in containers. Users search by keyword, browse by category such as greetings or numbers, or work through the alphabet, while admins manage entries, media and accounts."
technologies:
  - React
  - Vite
  - Node.js
  - Express
  - PostgreSQL
  - Cloudflare R2
features:
  - Keyword search across signs and phrases
  - Browse by category or by alphabet
  - Media-rich entries with streaming video support
  - Accounts with personal profiles
  - Admin tools for entries, media and users
  - Accessible, responsive interface
imageUrl: "/images/portfolio/sign-language-dictionary.svg"
gallery: []
category: "Web Development"
featured: false
order: 15
status: "completed"
year: 2025
---

A dictionary is only as good as its media, and media is what usually makes these projects expensive. The architecture here is deliberately built to stay inside Cloudflare's cheaper tiers.

## How it is put together

- React and Vite on the front, Node and Express behind it, PostgreSQL for entries and accounts
- Workers proxy the API and serve media, with R2 holding the images and video
- Search works by keyword, by category or alphabetically, because that is how learners actually look things up

## On accessibility

The README is upfront that full ARIA compliance is planned rather than finished, which is the honest way to describe an accessibility roadmap.
