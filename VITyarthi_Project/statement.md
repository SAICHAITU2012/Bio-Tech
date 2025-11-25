# Problem Statement & Project Scope

## Problem Statement
Early symptom triage is an important first step in healthcare that helps users decide whether to self-care, consult a general practitioner, or seek urgent medical attention. Many users lack access to quick, trustworthy triage tools that give both evidence-based suggestions and transparent reasoning.

## Scope
HealthGuard AI provides a lightweight, accessible web application to:
- Collect user-reported symptoms, age, and gender
- Run a hybrid diagnostic analysis combining statistical ML and rule-based reasoning
- Present the top likely conditions with confidence values
- Provide clear next steps (self-care, GP, emergency) and doctor recommendations
- Log anonymized analytics for insights and improvements

## Target Users
- General public looking for first-level symptom assessment
- Medical students learning differential diagnosis workflows
- Educators who want a demonstrative tool for AI in medicine courses

## High-level Features
- Symptom input UI with categories
- Hybrid AI analysis with explainability
- Emergency assessment and triage recommendations
- Results export and sharing
- Admin endpoints for analytics and monitoring

## Constraints
- Educational/demo tool only — not for clinical diagnosis
- No sensitive personal data storage; anonymized analytics only
- Must be deployable locally and on basic cloud platforms (Heroku, DigitalOcean)

---

For submission, the repository contains code, documentation, diagrams, and a project report suitable for academic evaluation.