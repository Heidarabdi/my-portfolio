---
title: "Student Performance Prediction"
description: "Predicts a student's grade category from demographic, attendance and engagement data."
longDescription: "A Flask application around a trained scikit-learn model. The notebook does the honest part of the work: it engineers features such as EngagementLevel, AbsenceStudyRatio and AgeCategory, upsamples minority classes so the model is not biased toward the common grade, then benchmarks six algorithms with cross-validation: Random Forest 0.995, Gradient Boosting 0.994, XGBoost 0.994, Extra Trees 0.992, SVM 0.916 and K-Nearest Neighbors 0.877. The winning model and its encoders are serialised for the web app."
technologies:
  - Python
  - Flask
  - scikit-learn
  - XGBoost
  - Pandas
  - Jupyter
features:
  - Interactive form that returns a predicted grade category
  - Feature engineering and class balancing before training
  - Six algorithms benchmarked with cross-validation, chart included
  - Prediction history and data exploration dashboards
  - Serialised model and encoders loaded by the web app
imageUrl: "/images/portfolio/student-performance.svg"
gallery:
  - "/images/portfolio/student-performance-models.jpg"
category: "Machine Learning"
featured: false
order: 14
status: "completed"
year: 2025
---

Most student-performance demos stop at a notebook cell that prints an accuracy figure. This one carries the model through to the place a teacher would actually use it.

## The pipeline

- Load and explore the dataset, then add features that describe how a student studies rather than just what they scored
- Encode categorical columns and upsample minority grade classes so the model cannot win by always predicting the majority
- Benchmark six algorithms with cross-validation. Random Forest leads at 0.995; K-Nearest Neighbors trails at 0.877, which is worth showing rather than hiding
- Save the winning model and every encoder the app needs to reproduce the training-time transformation

## The application

Prediction is one page, but the history and data-understanding views are what make it usable: a teacher can compare a new prediction against what the dataset usually looks like instead of trusting a single number.
