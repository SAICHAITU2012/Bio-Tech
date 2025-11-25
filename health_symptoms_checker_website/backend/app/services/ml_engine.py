"""
Placeholder ML Engine - simple deterministic predictions
This module provides a lightweight stand-in for a trained ML model so the backend can run without heavy dependencies.
"""

import asyncio
from typing import Dict, List

class MLEngine:
    """ML Engine that attempts to load a trained model from ai_engine/models.
    Falls back to simple heuristics if model not available.
    """
    def __init__(self):
        self._ready = False
        self.model = None

    async def initialize(self):
        # Try to load model from ai_engine/models
        try:
            await asyncio.sleep(0.01)
            from ai_engine.ml_model import MedicalMLModel
            loader = MedicalMLModel()
            try:
                loader.load()
                self.model = loader
                self._ready = True
            except Exception:
                # model not present, fall back
                self._ready = True
        except Exception:
            # import failure or other issues; keep falling back
            self._ready = True

    def is_ready(self):
        return self._ready

    async def predict(self, features: Dict[str, int]) -> List[Dict]:
        # If real model loaded, use it
        if self.model:
            try:
                results = self.model.predict(features)
                # convert probabilities to required format
                return [{'disease': r['disease'], 'probability': r['probability']} for r in results]
            except Exception:
                pass

        # Comprehensive fallback heuristic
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
        
        # Disease prediction logic
        if fever and cough and loss_smell and loss_taste:
            results.append({'disease': 'covid', 'probability': 88})
        elif fever and cough and (loss_smell or loss_taste):
            results.append({'disease': 'covid', 'probability': 85})
        
        if fever and cough and sore_throat and runny_nose:
            results.append({'disease': 'common_cold', 'probability': 82})
        elif fever and (cough or sore_throat or runny_nose):
            results.append({'disease': 'common_cold', 'probability': 75})
        
        if fever and muscle_aches and chills and headache:
            results.append({'disease': 'flu', 'probability': 85})
        elif fever and muscle_aches and chills:
            results.append({'disease': 'flu', 'probability': 80})
        
        if fever and shortness_breath and cough:
            results.append({'disease': 'pneumonia', 'probability': 82})
        elif shortness_breath and cough:
            results.append({'disease': 'bronchial_asthma', 'probability': 75})
        
        if cough and not fever:
            results.append({'disease': 'bronchial_asthma', 'probability': 70})
        
        if headache and not cough:
            results.append({'disease': 'migraine', 'probability': 72})
        elif headache and fever:
            results.append({'disease': 'fever_with_headache', 'probability': 60})
        
        if nausea and vomiting and abdominal_pain:
            results.append({'disease': 'gastroenteritis', 'probability': 85})
        elif nausea and (vomiting or abdominal_pain):
            results.append({'disease': 'gastroenteritis', 'probability': 78})
        
        if abdominal_pain and diarrhea:
            results.append({'disease': 'gastroenteritis', 'probability': 80})
        
        if rash and (headache or fever):
            results.append({'disease': 'chicken_pox', 'probability': 80})
        elif rash:
            results.append({'disease': 'allergy', 'probability': 70})
        
        if fever and headache and muscle_aches:
            results.append({'disease': 'malaria', 'probability': 75})
        
        if red_eyes and (cough or sore_throat):
            results.append({'disease': 'viral_infection', 'probability': 70})
        
        if chest_pain:
            results.append({'disease': 'heart_attack', 'probability': 65})
        
        if dizziness and (nausea or vomiting):
            results.append({'disease': 'vertigo', 'probability': 72})
        
        if fatigue and fever:
            results.append({'disease': 'dengue', 'probability': 68})
        
        # Default fallback if no results
        if not results:
            results.append({'disease': 'allergies', 'probability': 50})
        
        return results
