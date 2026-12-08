---
title: "RetainPro"
description: "Customer retention prediction with five models, role-based dashboards and server-side filtering."
longDescription: "A Flask application with a multi-model pipeline: Decision Tree, Random Forest, LightGBM, Logistic Regression and a multilayer perceptron, all trained against the same retention dataset. Predictions are stored in SQLite through SQLAlchemy, users only ever see their own history, and every table filters, sorts and paginates on the server rather than in the browser."
technologies:
  - Python
  - Flask
  - scikit-learn
  - LightGBM
  - SQLAlchemy
  - Chart.js
features:
  - Five trained models with confidence scores per prediction
  - "Role-based dashboards: admins see everything, users see their own"
  - Server-side filtering, sorting and pagination on all tables
  - Stay versus leave and contract-length charts from real records
  - Prediction history with search and detail views
  - Bcrypt password hashing and account management
imageUrl: "/images/portfolio/retainpro.svg"
gallery: []
category: "Machine Learning"
featured: false
order: 11
status: "completed"
year: 2026
---

Churn work is only useful if someone can act on it. RetainPro keeps the model close to the records that produced it: every prediction is stored, attributable and filterable.

## Model side

- Five algorithms trained on the same feature set so their disagreement is informative
- Each prediction returns a label with a confidence score rather than a bare class
- Thresholds and model choice are visible in the dashboard instead of buried in code

## Application side

- Admin and user roles see different slices of the same data
- All list views filter, sort and paginate on the server, which keeps the page fast as history grows
- Charts read from the database, so an empty account renders an honest empty state rather than placeholder numbers
