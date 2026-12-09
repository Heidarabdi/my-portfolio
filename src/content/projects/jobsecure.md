---
title: "JobSecure"
description: "Flags fraudulent job adverts with an NLP model, including imports straight from LinkedIn postings."
longDescription: "A Flask application behind a TF-IDF text pipeline, with five trained models compared side by side: XGBoost (0.994 accuracy), Logistic Regression (0.981), Support Vector Classifier (0.980), Decision Tree (0.966) and Multinomial Naive Bayes (0.973). Text can be pasted in manually or pulled from a LinkedIn URL, results are stored in MySQL against the user who ran them, and administrators get a dashboard with the overall fraud rate plus per-user and feedback analytics."
technologies:
  - Python
  - Flask
  - scikit-learn
  - XGBoost
  - NLP
  - MySQL
features:
  - Manual prediction from pasted job advert text
  - Import and predict from a LinkedIn job URL
  - Five models compared, XGBoost leading at 0.994 accuracy
  - Prediction history per user with the source recorded
  - Admin dashboard with fraud rate and trend charts
  - Feedback capture with review from the admin panel
imageUrl: "/images/portfolio/jobsecure.svg"
gallery:
  - "/images/portfolio/jobsecure-models.jpg"
category: "Machine Learning"
featured: false
order: 13
status: "completed"
year: 2025
---

Job scams share patterns: upfront fees, personal email addresses, urgency, vague employers. Those patterns are exactly what a text classifier can learn, if the data around each prediction is kept.

## What it does

- Classifies an advert as fraudulent or genuine from its text
- Accepts either pasted text or a LinkedIn URL, and records which source was used
- Keeps the input alongside the prediction so a disputed result can be reviewed
- Surfaces the aggregate fraud rate and feedback trends to admins

## Choices worth noting

Predictions and feedback both live in MySQL with timestamps, which is what makes the admin charts meaningful rather than decorative. Role promotion is deliberate and database-controlled, not a checkbox in a profile page.
