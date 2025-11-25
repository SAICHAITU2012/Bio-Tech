"""
Lightweight Prolog-like rule engine mock (no SWI-Prolog dependency)
This provides deterministic rule-based confidences for demo/testing.
"""

import asyncio
from typing import Dict, List

class PrologEngine:
    """Prolog engine wrapper: uses ai_engine.prolog_engine.SWIPrologEngine if available,
    otherwise falls back to the lightweight Python rule set.
    """
    def __init__(self):
        self._ready = False
        self.engine = None

    async def initialize(self):
        try:
            await asyncio.sleep(0.01)
            from ai_engine.prolog_engine import SWIPrologEngine
            self.engine = SWIPrologEngine()
            self._ready = self.engine.is_ready()
        except Exception:
            # fallback available
            self.engine = None
            self._ready = True

    def is_ready(self):
        return self._ready

    async def diagnose(self, features: Dict[str, int]) -> List[Dict]:
        if self.engine:
            try:
                return self.engine.diagnose(features)
            except Exception:
                pass

        # Comprehensive fallback rule-set
        await asyncio.sleep(0.01)
        results = []
        
        fever = features.get('fever', 0)
        cough = features.get('cough', 0)
        runny_nose = features.get('runny_nose', 0)
        sore_throat = features.get('sore_throat', 0)
        headache = features.get('headache', 0)
        muscle_aches = features.get('muscle_aches', 0)
        chills = features.get('chills', 0)
        sweating = features.get('sweating', 0)
        nausea = features.get('nausea', 0)
        vomiting = features.get('vomiting', 0)
        diarrhea = features.get('diarrhea', 0)
        abdominal_pain = features.get('abdominal_pain', 0)
        loss_smell = features.get('loss_smell', 0)
        loss_taste = features.get('loss_taste', 0)
        dizziness = features.get('dizziness', 0)
        fatigue = features.get('fatigue', 0)
        shortness_breath = features.get('shortness_breath', 0)
        chest_pain = features.get('chest_pain', 0)
        rash = features.get('rash', 0)
        red_eyes = features.get('red_eyes', 0)
        
        # Rule-based disease diagnosis
        if fever and cough and (loss_smell or loss_taste):
            results.append({'disease': 'covid', 'confidence': 87})
        
        if fever and sore_throat and runny_nose:
            results.append({'disease': 'common_cold', 'confidence': 80})
        
        if fever and muscle_aches and chills:
            results.append({'disease': 'flu', 'confidence': 82})
        
        if fever and shortness_breath and cough:
            results.append({'disease': 'pneumonia', 'confidence': 80})
        
        if cough and shortness_breath:
            results.append({'disease': 'bronchial_asthma', 'confidence': 75})
        
        if headache and not cough and not fever:
            results.append({'disease': 'migraine', 'confidence': 70})
        
        if nausea and vomiting:
            results.append({'disease': 'gastroenteritis', 'confidence': 78})
        
        if abdominal_pain and diarrhea:
            results.append({'disease': 'gastroenteritis', 'confidence': 75})
        
        if rash and fever:
            results.append({'disease': 'chicken_pox', 'confidence': 78})
        elif rash:
            results.append({'disease': 'allergy', 'confidence': 65})
        
        if fever and headache and muscle_aches:
            results.append({'disease': 'malaria', 'confidence': 72})
        
        if red_eyes and cough:
            results.append({'disease': 'viral_infection', 'confidence': 68})
        
        if chest_pain:
            results.append({'disease': 'heart_attack', 'confidence': 70})
        
        if dizziness and nausea:
            results.append({'disease': 'vertigo', 'confidence': 70})
        
        if fatigue and fever and chills:
            results.append({'disease': 'dengue', 'confidence': 70})
        
        if sweating and fever:
            results.append({'disease': 'infection', 'confidence': 60})
        
        # Default fallback if no results
        if not results:
            results.append({'disease': 'general_illness', 'confidence': 50})
        
        return results
