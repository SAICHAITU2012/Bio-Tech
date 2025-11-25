from pydantic import BaseModel
from typing import List

class DiagnosisResult(BaseModel):
    disease: str
    final_confidence: float
    prolog_confidence: float
    ml_probability: float

class DiagnosisResponse(BaseModel):
    results: List[DiagnosisResult]
    recommendations: List[str]
    symptoms_analyzed: List[str]
    analysis_id: str
    timestamp: str
