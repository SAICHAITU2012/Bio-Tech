# VITyarthi Project Report — HealthGuard AI

## 1. Cover Page
Project Title: HealthGuard AI — Intelligent Symptom Checker
Course: [Course Name]
Student: [Your Name]
Supervisor: [Supervisor Name]
Date: November 25, 2025

---

## 2. Introduction
This project builds a full-stack web application to help users assess likely conditions based on self-reported symptoms. The system leverages both machine learning and rule-based reasoning to provide transparent, confidence-scored predictions and triage advice.

## 3. Problem Statement
(See `statement.md` for the full problem statement.)

## 4. Functional Requirements
- FR1: Symptom input UI with categories
- FR2: Submit symptom set to backend API
- FR3: Hybrid AI analysis and top-5 predictions
- FR4: Emergency assessment and recommendations
- FR5: Downloadable report with analysis ID
- FR6: Admin analytics endpoint

## 5. Non-functional Requirements
- NFR1: Performance — diagnosis response < 3s for typical cases on local machine
- NFR2: Usability — responsive UI and clear recommendations
- NFR3: Reliability — graceful error handling and retries for AI engine
- NFR4: Maintainability — modular code structure with tests

## 6. System Architecture
See `app_design/system_architecture.mmd` (mermaid) for architecture diagram. High-level components:
- Frontend (React + Vite)
- Backend API (FastAPI)
- AI Engine (ML module + Rule Engine)
- Database (SQLite analytics)

## 7. Design Diagrams
- Use case, sequence, class, and ER diagrams included in `app_design/`

## 8. Design Decisions & Rationale
- Hybrid approach for better explainability and safety
- FastAPI chosen for lightweight async API development and Swagger UI
- Tailwind for rapid UI development and consistent design

## 9. Implementation Details
- Frontend: `src/` components for Header, SymptomChecker, Results, About, ChatBot
- Backend: `app/services/` including `ml_engine.py`, `prolog_engine.py`, `ai_engine.py`, `database.py`
- CI: Local scripts for build and run

## 10. Screenshots / Results
(Include screenshots from `frontend/dist` when running locally.)

## 11. Testing Approach
- Unit tests for AI scoring functions (pytest)
- Integration test for `/api/diagnose` using sample inputs

## 12. Challenges Faced
- CORS and localhost port mapping issues during development
- Ensuring Pydantic v2 compatibility with optional fields

## 13. Learnings & Key Takeaways
- Importance of clear API contracts and CORS during full-stack dev
- Hybrid AI offers practical explainability improvements

## 14. Future Enhancements
- Add user accounts and persistent reports (with consent)
- Deploy to cloud with HTTPS and authentication
- Expand disease coverage and model retraining pipeline

## 15. References
- FastAPI docs
- Tailwind CSS docs
- scikit-learn documentation

---

This markdown can be converted to PDF for submission (I can convert it for you if you want).