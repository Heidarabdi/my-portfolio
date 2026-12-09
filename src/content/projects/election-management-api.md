---
title: "Election Management API"
description: "Node API for running an election, from voter registration to audited results."
longDescription: "An Express and Prisma API built around the security a vote actually needs: JWT access and refresh tokens, TOTP two-factor authentication, breach-checked passwords, account lockout after failed attempts, CSRF protection, input validation, rate limiting and security headers. Above that sit positions, candidates, a verified voting step with an audit trail, and live result analytics."
technologies:
  - Node.js
  - Express
  - Prisma
  - PostgreSQL
  - JWT
features:
  - JWT access and refresh tokens with TOTP two-factor authentication
  - Password strength checks with breach lookup and lockout policy
  - CSRF protection, input sanitisation, rate limiting and security headers
  - Position, candidate and voter management
  - Verified voting with an audit trail and integrity checks
  - Live results, metrics and health check endpoints
imageUrl: "/images/portfolio/election-management-api.svg"
gallery: []
category: "Web Development"
featured: false
order: 16
status: "completed"
year: 2024
---

Elections are the least forgiving CRUD app there is: every write has to be attributable and every read has to be trustworthy. So the security work came first.

## Security model

- Short-lived access tokens with refresh tokens, plus TOTP as a second factor
- Passwords checked for strength and against known breaches, with lockout after repeated failures
- CSRF protection, request validation and rate limiting applied at the edge of the API

## Election model

- Voters, positions and candidates are managed explicitly rather than as generic records
- Casting a vote goes through a verification step and leaves an audit trail
- Results and integrity checks are read from the same records the audit trail uses, so they cannot disagree
