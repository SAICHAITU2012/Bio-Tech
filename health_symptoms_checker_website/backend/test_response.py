import asyncio
from main import SymptomRequest, DiagnosisResult, DoctorRecommendation, DiagnosisResponse
from datetime import datetime
from app.services.ai_engine import AIEngine

async def test():
    ai_engine = AIEngine()
    await ai_engine.initialize()
    
    # Test full response creation
    request = SymptomRequest(symptoms=['fever', 'cough'])
    diagnosis_results = await ai_engine.analyze_symptoms(request.symptoms, age=None, gender=None)
    
    analysis_id = f"DX{datetime.utcnow().strftime('%Y%m%d%H%M%S')}"
    
    # Try to create response
    try:
        diagnosis_result_objects = []
        for result in diagnosis_results['results']:
            diagnosis_result_objects.append(
                DiagnosisResult(
                    disease=result['disease'],
                    final_confidence=result['final_confidence'],
                    prolog_confidence=result['prolog_confidence'],
                    ml_probability=result['ml_probability']
                )
            )
        
        doc_rec = diagnosis_results['doctor_recommendation']
        doctor_rec_obj = DoctorRecommendation(
            specialist=doc_rec['specialist'],
            reason=doc_rec['reason']
        )
        
        response_obj = DiagnosisResponse(
            results=diagnosis_result_objects,
            recommendations=diagnosis_results['recommendations'],
            health_tips=diagnosis_results.get('health_tips', []),
            emergency_percentage=diagnosis_results.get('emergency_percentage', 0),
            doctor_recommendation=doctor_rec_obj,
            symptoms_analyzed=request.symptoms,
            analysis_id=analysis_id,
            timestamp=datetime.utcnow().isoformat(),
            age=request.age,
            gender=request.gender
        )
        print('SUCCESS! Response created')
        print('Top disease:', response_obj.results[0].disease)
        print('Response:', response_obj.model_dump_json()[:200])
    except Exception as e:
        import traceback
        print('ERROR creating response:')
        traceback.print_exc()

asyncio.run(test())
