---
title: "Cataract.AI"
description: "Screens eye images for cataract with five models side by side, then explains the result in plain language."
longDescription: "A Flask application that runs a custom CNN alongside InceptionV3, MobileNetV2, ResNet50 and VGG16. Administrators choose the default model, every analysis can be compared across all five with confidence scores and probability charts, and a Groq-hosted model turns the numbers into an interpretation a clinician can read. Around the model sits a patient record system with analysis history and CSV export."
technologies:
  - Python
  - Flask
  - TensorFlow
  - Groq API
features:
  - "Five models: custom CNN, InceptionV3, MobileNetV2, ResNet50, VGG16"
  - Admin-selectable default model and all-model comparison
  - Confidence scores and probability breakdown charts
  - Plain-language interpretation through the Groq API
  - Patient records, analysis history and CSV export
  - Role-based accounts with admin panel and system settings
imageUrl: "/images/portfolio/cataract-ai.svg"
gallery: []
category: "Machine Learning"
featured: false
order: 10
status: "completed"
year: 2025
---

A single model giving a single probability is not much help to someone making a referral decision. Cataract.AI puts the models next to each other and makes disagreement visible.

## How an analysis runs

- An image is processed by the selected model and by every other model in the comparison set
- Each returns a label, a confidence score and a probability breakdown
- The interpretation layer turns the raw scores into readable medical context
- The result is stored against the patient, so the next visit has a history to compare against

## The system around it

Users and admins are separated, patients have records rather than loose uploads, and the analysis log can be exported for review. Model selection is a system setting, which means swapping the default does not require a deploy.
