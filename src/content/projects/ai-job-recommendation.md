---
title: "AI Job Recommendation"
description: "Recommends job roles from a student's academics, skills and interests, then searches matching listings."
longDescription: "A Flask app with a trained model that maps academic background, skills and interests onto job roles. The input is a multi-step form rather than one long page, every prediction is stored per user with the inputs that produced it, and a prediction can push straight into a paginated job search."
technologies:
  - Python
  - Flask
  - scikit-learn
  - SQLite
  - Chart.js
features:
  - Multi-step prediction form for academics, skills and interests
  - Per-user career history with individual delete
  - Job search by keyword with pagination and apply links
  - Prediction results used to prefill the job search
  - Profile management and notification centre
  - Admin panel for notifications and user oversight
imageUrl: "/images/portfolio/ai-job-recommendation.svg"
gallery: []
category: "Machine Learning"
featured: false
order: 12
status: "completed"
year: 2025
---

The prediction is the easy part. The hard part is what a student does thirty seconds later, so the recommendation hands off directly into a job search for the roles it just named.

## Flow

- A student enters academics, skills and interests across three steps instead of one intimidating form
- The model returns ranked job roles from the training data
- That result becomes a populated search, so browsing openings follows immediately
- Every prediction and its inputs stay in the account history, and can be deleted

## Admin side

Notifications are the connective tissue: admins can send them to users, and the header badge keeps an unread count visible wherever the user is in the app.
