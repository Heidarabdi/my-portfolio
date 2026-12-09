---
title: "AI Grading Platform"
description: "Grades scanned exams against a rubric, with per-question justification and a dispute flow."
longDescription: "A FastAPI application with Jinja2 templates that takes scanned exams as PDFs or images, converts and stores them, then grades against a customisable rubric. Every score carries a justification, students can dispute a specific question, and teachers or admins resolve disputes with the original pages previewed beside the answer."
technologies:
  - Python
  - FastAPI
  - Jinja2
  - SQLite
  - ApexCharts
features:
  - Scanned exam upload with multi-page PDF and image support
  - Rubric-based grading with a justification per score
  - Student disputes on individual questions
  - Tabbed, full-page file preview during dispute review
  - Separate dashboards for teachers, students and admins
  - Admin oversight of users, disputes and assessment statistics
imageUrl: "/images/portfolio/ai-grading-platform.svg"
gallery:
  - "/images/portfolio/ai-grading-dashboard.jpg"
  - "/images/portfolio/ai-grading-assessments.jpg"
category: "Machine Learning"
featured: false
order: 8
status: "completed"
year: 2025
---

Automated grading is only acceptable if it can be argued with. That constraint shaped the build more than the model did.

## Grading

- Scanned pages are converted and stored, so the evidence stays attached to the result
- Scores are produced against a rubric that a teacher can adjust
- Each score carries a written justification, which is what a student reads first

## Disputes

- A student disputes a single question, not the whole paper
- The reviewer sees the original pages and the disputed answer side by side, in tabs
- Decisions are attributed to the teacher or admin who made them
- Admin analytics cover dispute volume and resolution patterns, not just user growth
