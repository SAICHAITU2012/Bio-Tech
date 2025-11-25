from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
import os
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import logging
from datetime import datetime

from app.services.ai_engine import AIEngine
from app.services.database import DatabaseManager

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Health Symptoms Checker API",
    description="AI-powered symptom analysis and disease prediction",
    version="2.0.0"
)

# Serve built frontend (dist) if available
frontend_dist = os.path.join(os.path.dirname(__file__), '..', '..', 'frontend', 'dist')
frontend_dist = os.path.abspath(frontend_dist)
if os.path.isdir(frontend_dist):
    # mount under /static and redirect root to index so API routes are preserved
    app.mount('/static', StaticFiles(directory=frontend_dist), name='frontend')
    from fastapi.responses import RedirectResponse

    @app.get("/")
    async def serve_index():
        return RedirectResponse(url='/static/index.html')

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    # Allow both localhost and 127.0.0.1 origins (user may open site via either)
    allow_origins=[
        "http://localhost:3000", "http://127.0.0.1:3000",
        "http://localhost:3001", "http://127.0.0.1:3001",
        "http://localhost:3002", "http://127.0.0.1:3002",
        "http://localhost:3003", "http://127.0.0.1:3003",
        "http://localhost:3004", "http://127.0.0.1:3004",
        "http://localhost:3005", "http://127.0.0.1:3005",
        "http://localhost:3006", "http://127.0.0.1:3006",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
ai_engine = AIEngine()
db_manager = DatabaseManager()

class SymptomRequest(BaseModel):
    symptoms: List[str]
    age: Optional[int] = None
    gender: Optional[str] = None

class DiagnosisResult(BaseModel):
    disease: str
    final_confidence: float
    prolog_confidence: float
    ml_probability: float

class DoctorRecommendation(BaseModel):
    specialist: str
    reason: str

class DiagnosisResponse(BaseModel):
    results: List[DiagnosisResult]
    recommendations: List[str]
    health_tips: List[str]
    emergency_percentage: float
    doctor_recommendation: DoctorRecommendation
    symptoms_analyzed: List[str]
    analysis_id: str
    timestamp: str
    age: Optional[int] = None
    gender: Optional[str] = None

@app.on_event("startup")
async def startup_event():
    """Initialize AI engine on startup"""
    try:
        await ai_engine.initialize()
        logger.info("AI Engine initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize AI Engine: {e}")
        raise

@app.get("/api/info")
async def info():
    """Basic API info endpoint"""
    return {
        "message": "Health Symptoms Checker API",
        "version": "2.0.0",
        "status": "operational"
    }

@app.get("/api/health")
async def health_check():
    """Comprehensive health check"""
    try:
        ml_ready = getattr(ai_engine.ml_engine, 'is_ready', lambda: False)()
        prolog_ready = getattr(ai_engine.prolog_engine, 'is_ready', lambda: False)()
        db_ready = db_manager.is_connected()
        
        return {
            "status": "healthy" if all([ml_ready, prolog_ready, db_ready]) else "degraded",
            "components": {
                "ml_engine": "ready" if ml_ready else "unavailable",
                "prolog_engine": "ready" if prolog_ready else "unavailable",
                "database": "connected" if db_ready else "disconnected"
            },
            "timestamp": datetime.utcnow().isoformat()
        }
    except Exception as e:
        logger.error(f"Health check failed: {e}")
        raise HTTPException(status_code=503, detail="Service unavailable")

@app.post("/api/diagnose")
async def diagnose_symptoms(request: SymptomRequest):
    """
    Analyze symptoms and provide AI-powered diagnosis
    """
    try:
        print(f"\n=== DIAGNOSIS REQUEST ===")
        print(f"Received diagnosis request for symptoms: {request.symptoms}")
        logger.info(f"Received diagnosis request for symptoms: {request.symptoms}")
        
        # Validate input
        if not request.symptoms:
            raise HTTPException(status_code=400, detail="No symptoms provided")
        
        if len(request.symptoms) > 500:
            raise HTTPException(status_code=400, detail="Too many symptoms provided (max: 500)")
        
        # Perform AI analysis with age/gender context
        try:
            logger.info("Starting AI analysis...")
            start_time = datetime.utcnow()
            diagnosis_results = await ai_engine.analyze_symptoms(
                request.symptoms,
                age=request.age,
                gender=request.gender
            )
            analysis_time = (datetime.utcnow() - start_time).total_seconds()
            logger.info(f"AI analysis completed in {analysis_time:.2f}s")
        except Exception as e:
            logger.error(f"AI analysis failed: {e}", exc_info=True)
            raise HTTPException(status_code=500, detail=f"AI analysis error: {str(e)}")
        
        # Generate unique analysis ID
        analysis_id = f"DX{datetime.utcnow().strftime('%Y%m%d%H%M%S')}"
        
        # Skip database logging for now
        logger.info(f"Analysis result: {diagnosis_results['results'][0]['disease'] if diagnosis_results['results'] else 'unknown'}")
        logger.info(f"Analysis logged - ID: {analysis_id}")
        
        # Build response dictionary
        try:
            logger.info("Building response...")
            response_dict = {
                "results": [
                    {
                        "disease": result['disease'],
                        "final_confidence": result['final_confidence'],
                        "prolog_confidence": result['prolog_confidence'],
                        "ml_probability": result['ml_probability']
                    }
                    for result in diagnosis_results['results']
                ],
                "recommendations": diagnosis_results['recommendations'],
                "health_tips": diagnosis_results.get('health_tips', []),
                "emergency_percentage": diagnosis_results.get('emergency_percentage', 0),
                "doctor_recommendation": diagnosis_results['doctor_recommendation'],
                "symptoms_analyzed": request.symptoms,
                "analysis_id": analysis_id,
                "timestamp": datetime.utcnow().isoformat(),
                "age": request.age,
                "gender": request.gender
            }
            logger.info("Response built successfully")
            return response_dict
            
        except Exception as e:
            logger.error(f"Response building failed: {e}", exc_info=True)
            raise HTTPException(status_code=500, detail=f"Response formatting error: {str(e)}")
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"ERROR: {e}")
        print(f"ERROR TYPE: {type(e)}")
        import traceback
        print(traceback.format_exc())
        logger.error(f"Unexpected diagnosis error: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")

@app.get("/api/stats")
async def get_statistics():
    """Get system statistics"""
    try:
        stats = await db_manager.get_system_stats()
        return {
            "total_analyses": stats.get('total_analyses', 0),
            "average_symptoms": stats.get('average_symptoms', 0),
            "most_common_condition": stats.get('most_common_condition', 'unknown'),
            "system_uptime": "unknown"  # Could be implemented with startup time
        }
    except Exception as e:
        logger.error(f"Stats error: {e}")
        raise HTTPException(status_code=500, detail="Could not retrieve statistics")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8002)
