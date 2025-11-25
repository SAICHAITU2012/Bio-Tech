# VITyarthi - HealthGuard AI: Intelligent Symptom Checker

A complete student project built for the VITyarthi "Build Your Own Project" assignment. This repository contains a full-stack Health Symptoms Checker that demonstrates the application of web development, REST APIs, asynchronous programming, and hybrid AI (ML + rule-based) design.

This project maps directly to the course requirements: it identifies a meaningful problem (early symptom triage), designs a solution, implements it with modern tools, and includes a thorough report and diagrams.

---

## Project Title
HealthGuard AI — Intelligent Symptom Checker

## Overview
HealthGuard AI helps users quickly assess likely conditions from selected symptoms, get confidence-scored predictions, emergency assessments, and personalized recommendations. It's implemented as a React frontend with a FastAPI backend and a hybrid AI engine combining an ML predictor and a Prolog-like rule engine.

## Features (high-level)
- Symptom input with categories and optional age/gender
- Hybrid AI analysis (ML prediction + Prolog rule reasoning)
- Top-N disease predictions with confidence scores
- Emergency/severity assessment and triage recommendations
- Downloadable report and shareable analysis ID
- Analytics logging and simple stats endpoint
- Responsive UI, dark/light theme with animations

## Technologies / Tools
- Frontend: React 18, Vite, Tailwind CSS, Lucide icons
- Backend: Python 3.12, FastAPI, Uvicorn
- AI: Custom ML engine (scikit-learn compatible) + Prolog rules module
- DB: SQLite for lightweight analytics
- Dev tools: npm, pip, git

## Project Structure (recommended)
```
VITyarthi_Project/
├── frontend/                # React app (source + build)
├── backend/                 # FastAPI app
├── app_design/              # Diagrams and design docs (mermaid files)
├── docs/                    # Project report and submission files
├── scripts/                 # Convenience scripts to build/run
├── README.md                # This file
├── statement.md             # Problem statement & scope
└── PROJECT_REPORT.md        # Detailed project report (for PDF conversion)
```

## How this meets the assignment requirements
- Functional modules: Frontend UI, Backend API, AI Engine (three major modules)
- Clear I/O: JSON-based API for diagnosis, static site for UI
- Workflow: Symptom selection -> API call -> AI analysis -> Results display
- Non-functional requirements: performance, security basics (CORS and input validation), usability (responsive UI), logging/monitoring (simple analytics), maintainability (modular design)

## Quick start (dev)
1. Backend:
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python main.py
```
2. Frontend (dev):
```powershell
cd frontend
npm install
npm run dev -- --host 127.0.0.1 --port 3006
```
3. Open `http://localhost:3006` in your browser and use the app.

## Submission checklist
- README.md ✔️
- statement.md ✔️
- PROJECT_REPORT.md ✔️
- Diagrams in `app_design/` ✔️
- Source code in `frontend/` and `backend/` (link to project) ✔️

---

If you'd like, I can:
- Convert `PROJECT_REPORT.md` to a PDF
- Create a new GitHub repo and push the project
- Generate presentation slides from the report

Tell me which next step you prefer and I'll proceed.