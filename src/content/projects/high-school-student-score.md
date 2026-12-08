---
title: "Somali High School Score Prediction"
description: "Predicts final exam scores for Somali high school students, with accounts, dashboards and a saved history."
longDescription: "The same prediction pattern as the student-performance app, aimed at the Somali secondary school exam: a trained model behind a Flask app with hashed-password accounts, session management, per-user prediction history and dashboards for looking at the results over time."
technologies:
  - Python
  - Flask
  - scikit-learn
  - Jupyter
features:
  - Grade prediction from student inputs
  - Hashed-password accounts and session handling
  - Per-user prediction history
  - Interactive dashboards over stored predictions
  - Responsive interface for low-bandwidth use
imageUrl: "/images/portfolio/high-school-student-score.svg"
gallery: []
category: "Machine Learning"
featured: false
order: 9
status: "completed"
year: 2026
---

Built for a local context: the questions a Somali secondary school can actually answer with its own data, rather than a benchmark dataset from somewhere else.

## What it does

- Takes the inputs a school already keeps and returns a predicted final score band
- Keeps every prediction against the account that made it, so a teacher can revisit a student later
- Uses a dashboard to show how predictions are distributed instead of presenting one number in isolation

## Why the plumbing matters

Authentication, session handling and stored history are the difference between a demo and something a school will leave running after the first week.
