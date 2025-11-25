import asyncio
from main import diagnose_symptoms, SymptomRequest
from datetime import datetime
import logging

logging.basicConfig(level=logging.DEBUG)

async def test():
    try:
        print("Testing diagnose endpoint...")
        request = SymptomRequest(symptoms=['fever', 'cough'])
        print(f"Request: {request}")
        
        result = await diagnose_symptoms(request)
        print("SUCCESS!")
        print(f"Top disease: {result.results[0].disease}")
        print(f"Confidence: {result.results[0].final_confidence}")
        print(f"Doctor: {result.doctor_recommendation.specialist}")
    except Exception as e:
        import traceback
        print("ERROR:")
        traceback.print_exc()

asyncio.run(test())
