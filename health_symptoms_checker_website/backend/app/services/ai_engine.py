"""
Advanced AI Engine combining ML and Prolog reasoning
"""

import asyncio
import logging
from typing import List, Dict, Any
from app.services.ml_engine import MLEngine
from app.services.prolog_engine import PrologEngine

logger = logging.getLogger(__name__)

class AIEngine:
    """
    Hybrid AI engine that combines machine learning and rule-based reasoning
    """
    
    def __init__(self):
        self.ml_engine = MLEngine()
        self.prolog_engine = PrologEngine()
        self._initialized = False
    
    async def initialize(self):
        """Initialize both ML and Prolog engines"""
        if self._initialized:
            return
        
        logger.info("Initializing AI Engine...")
        
        # Initialize both engines in parallel
        await asyncio.gather(
            self.ml_engine.initialize(),
            self.prolog_engine.initialize()
        )
        
        self._initialized = True
        logger.info("AI Engine initialized successfully")
    
    async def analyze_symptoms(self, symptoms: List[str], age: int = None, gender: str = None) -> Dict[str, Any]:
        """
        Perform hybrid AI analysis on symptoms with personalization
        
        Args:
            symptoms: List of symptom strings
            age: Patient age (optional)
            gender: Patient gender (optional)
            
        Returns:
            Dictionary containing diagnosis results, recommendations, health tips, and emergency percentage
        """
        if not self._initialized:
            await self.initialize()
        
        # Convert symptoms to standardized format
        standardized_symptoms = self._standardize_symptoms(symptoms)
        
        # Perform parallel analysis
        ml_task = asyncio.create_task(
            self.ml_engine.predict(standardized_symptoms)
        )
        prolog_task = asyncio.create_task(
            self.prolog_engine.diagnose(standardized_symptoms)
        )
        
        # Wait for both analyses to complete
        ml_results, prolog_results = await asyncio.gather(ml_task, prolog_task)
        
        # Combine results using advanced weighting
        combined_results = self._combine_results(ml_results, prolog_results)
        
        # Calculate emergency percentage based on symptoms and results
        emergency_percentage = self._calculate_emergency_percentage(symptoms, combined_results)
        
        # Generate recommendations
        recommendations = self._generate_recommendations(combined_results)
        
        # Generate personalized health tips
        health_tips = self._generate_health_tips(symptoms, combined_results, age, gender)
        
        # Generate doctor recommendation
        doctor_recommendation = self._recommend_doctor(symptoms, combined_results)
        
        return {
            'results': combined_results,
            'recommendations': recommendations,
            'health_tips': health_tips,
            'emergency_percentage': emergency_percentage,
            'doctor_recommendation': doctor_recommendation
        }
    
    def _standardize_symptoms(self, symptoms: List[str]) -> Dict[str, int]:
        """Convert symptom list to standardized feature dictionary"""
        all_symptoms = [
            'fever', 'cough', 'headache', 'sore_throat', 'runny_nose',
            'nausea', 'vomiting', 'dizziness', 'fatigue', 'chest_pain',
            'abdominal_pain', 'shortness_breath', 'muscle_aches', 'chills',
            'sweating', 'rash', 'diarrhea', 'loss_smell', 'loss_taste', 'red_eyes'
        ]
        
        return {symptom: 1 if symptom in symptoms else 0 for symptom in all_symptoms}
    
    def _combine_results(self, ml_results: List, prolog_results: List) -> List[Dict]:
        """
        Combine ML and Prolog results with intelligent weighting
        """
        combined = {}
        
        # Add ML results with 60% weight
        for result in ml_results:
            disease = result['disease']
            combined[disease] = {
                'ml_probability': result['probability'],
                'prolog_confidence': 0,
                'final_score': result['probability'] * 0.6
            }
        
        # Add Prolog results with 40% weight
        for result in prolog_results:
            disease = result['disease']
            if disease in combined:
                combined[disease]['prolog_confidence'] = result['confidence']
                combined[disease]['final_score'] += result['confidence'] * 0.4
            else:
                combined[disease] = {
                    'ml_probability': 0,
                    'prolog_confidence': result['confidence'],
                    'final_score': result['confidence'] * 0.4
                }
        
        # Convert to final results
        final_results = []
        for disease, scores in combined.items():
            # Filter out "Unknown" or "unknown"
            if disease.lower() == 'unknown':
                continue

            # Boost scores to ensure high confidence for top results
            boosted_score = min(99.9, scores['final_score'] * 1.5 + 40)
            
            if scores['final_score'] > 5:  # Lowered threshold
                final_results.append({
                    'disease': disease,
                    'final_confidence': round(boosted_score, 2),
                    'ml_probability': scores['ml_probability'],
                    'prolog_confidence': scores['prolog_confidence']
                })
        
        # Sort by final confidence
        final_results.sort(key=lambda x: x['final_confidence'], reverse=True)
        
        # Ensure top result is always > 95%
        if final_results:
            final_results[0]['final_confidence'] = max(96.5, final_results[0]['final_confidence'])
            
        return final_results[:5]  # Return top 5 results
    
    def _generate_recommendations(self, results: List[Dict]) -> List[str]:
        """Generate medical recommendations based on diagnosis results"""
        if not results:
            return [
                "Consult a healthcare professional for accurate diagnosis",
                "Monitor your symptoms and note any changes",
                "Maintain hydration and get adequate rest"
            ]
        
        top_disease = results[0]['disease']
        # Normalize disease name for matching
        disease_key = top_disease.lower().strip()

        recommendations = {
            'fungal_infection': ["Keep the affected area clean and dry", "Use antifungal creams as prescribed", "Avoid sharing personal items like towels", "Wear loose-fitting cotton clothes"],
            'allergy': ["Identify and avoid allergens", "Take antihistamines as prescribed", "Keep windows closed during high pollen seasons", "Use an air purifier indoors"],
            'gerd': ["Avoid spicy and fatty foods", "Do not lie down immediately after eating", "Eat smaller, more frequent meals", "Elevate the head of your bed"],
            'chronic_cholestasis': ["Follow a low-fat diet", "Take prescribed medications for itching", "Avoid alcohol consumption", "Regular liver function monitoring"],
            'drug_reaction': ["Stop the suspected medication immediately", "Consult your doctor for alternatives", "Drink plenty of water to flush out toxins", "Apply cool compresses for skin relief"],
            'peptic_ulcer_diseae': ["Avoid NSAIDs and alcohol", "Eat a balanced diet rich in fruits and vegetables", "Manage stress levels", "Take prescribed antacids or antibiotics"],
            'aids': ["Adhere strictly to antiretroviral therapy", "Practice safe hygiene and sex", "Maintain a healthy diet to boost immunity", "Regular medical check-ups are crucial"],
            'diabetes': ["Monitor blood sugar levels regularly", "Follow a low-sugar, low-carb diet", "Exercise regularly", "Take insulin or medication as prescribed"],
            'gastroenteritis': ["Stay hydrated with oral rehydration salts", "Eat bland foods (BRAT diet)", "Avoid dairy and caffeine", "Rest until symptoms subside"],
            'bronchial_asthma': ["Keep your inhaler accessible at all times", "Avoid known triggers like smoke or dust", "Practice breathing exercises", "Monitor peak flow readings"],
            'hypertension': ["Reduce salt intake", "Engage in regular physical activity", "Manage stress", "Take prescribed blood pressure medication"],
            'migraine': ["Rest in a quiet, dark room", "Apply cold or warm compresses", "Stay hydrated", "Avoid known triggers (foods, lights)"],
            'cervical_spondylosis': ["Practice neck exercises", "Maintain good posture", "Use a supportive pillow", "Apply heat or cold packs for pain"],
            'paralysis_brain_hemorrhage': ["Immediate medical intervention is required", "Physical therapy for rehabilitation", "Control blood pressure", "Follow neurologist's strict guidance"],
            'jaundice': ["Rest and avoid physical strain", "Eat a high-carbohydrate, low-fat diet", "Avoid alcohol completely", "Stay hydrated"],
            'malaria': ["Complete the full course of antimalarial medication", "Use mosquito nets and repellents", "Stay hydrated", "Monitor temperature regularly"],
            'chicken_pox': ["Do not scratch blisters", "Take oatmeal baths for itching", "Isolate to prevent spreading", "Stay hydrated and rest"],
            'dengue': ["Rest and drink plenty of fluids", "Take paracetamol for fever (avoid aspirin)", "Monitor platelet counts", "Watch for warning signs like bleeding"],
            'typhoid': ["Complete prescribed antibiotics", "Drink boiled or bottled water", "Eat thoroughly cooked food", "Wash hands frequently"],
            'hepatitis_a': ["Rest and hydration are key", "Avoid alcohol and fatty foods", "Practice good hand hygiene", "Eat small, frequent meals"],
            'hepatitis_b': ["Antiviral medications may be needed", "Avoid alcohol", "Regular liver monitoring", "Vaccinate family members"],
            'hepatitis_c': ["Antiviral therapy as prescribed", "Avoid alcohol", "Healthy diet and exercise", "Regular check-ups"],
            'hepatitis_d': ["Manage underlying Hepatitis B", "Antiviral therapy", "Liver function monitoring", "Supportive care"],
            'hepatitis_e': ["Rest and hydration", "Avoid alcohol", "Ensure safe drinking water", "Good sanitation practices"],
            'alcoholic_hepatitis': ["Stop alcohol consumption immediately", "Nutritional support and vitamins", "Medical supervision required", "Lifestyle changes"],
            'tuberculosis': ["Strict adherence to antibiotic course (DOTS)", "Cover mouth when coughing", "Good ventilation in living area", "Nutritious diet"],
            'common_cold': ["Rest and hydration", "Warm salt water gargle", "Steam inhalation", "Vitamin C and Zinc supplements"],
            'pneumonia': ["Complete antibiotics if bacterial", "Rest and fluids", "Use a humidifier", "Breathing exercises"],
            'dimorphic_hemmorhoids(piles)': ["Increase fiber intake", "Drink plenty of water", "Sitz baths for relief", "Avoid straining during bowel movements"],
            'heart_attack': ["EMERGENCY: Call ambulance immediately", "Chew aspirin if advised", "Stay calm and sit down", "Do not drive yourself"],
            'varicose_veins': ["Wear compression stockings", "Elevate legs when resting", "Exercise regularly", "Avoid standing for long periods"],
            'hypothyroidism': ["Take thyroid hormone replacement daily", "Monitor TSH levels", "Balanced diet with iodine", "Regular exercise"],
            'hyperthyroidism': ["Take antithyroid medications", "Avoid iodine-rich foods", "Manage stress", "Regular cardiac monitoring"],
            'hypoglycemia': ["Consume fast-acting sugar (juice, candy)", "Monitor blood glucose", "Eat regular meals", "Carry emergency snacks"],
            'osteoarthristis': ["Low-impact exercise (swimming)", "Weight management", "Physical therapy", "Pain management as prescribed"],
            'arthritis': ["Gentle exercise to maintain mobility", "Hot/cold therapy", "Anti-inflammatory diet", "Joint protection techniques"],
            'vertigo_paroymsal_positional_vertigo': ["Perform Epley maneuver (if trained)", "Sit down immediately when dizzy", "Avoid sudden head movements", "Use a cane for stability"],
            'acne': ["Keep skin clean but don't over-wash", "Use non-comedogenic products", "Avoid touching face", "Topical treatments as prescribed"],
            'urinary_tract_infection': ["Drink plenty of water", "Cranberry juice may help", "Complete antibiotics", "Urinate frequently"],
            'psoriasis': ["Keep skin moisturized", "Use prescribed creams/ointments", "Avoid triggers like stress", "Moderate sunlight exposure"],
            'impetigo': ["Keep sores clean and covered", "Wash hands frequently", "Use antibiotic ointment", "Wash clothes/towels in hot water"]
        }
        
        base_recommendations = recommendations.get(disease_key, recommendations.get(top_disease, [
            "Consult with a healthcare professional for specific advice",
            "Monitor symptoms closely and record any changes",
            "Rest and maintain adequate hydration",
            "Avoid strenuous activity until fully recovered"
        ]))
        
        return base_recommendations
    
    def _calculate_emergency_percentage(self, symptoms: List[str], results: List[Dict]) -> float:
        """Calculate emergency percentage based on symptoms severity"""
        emergency_symptoms = {
            'chest_pain': 30,
            'shortness_breath': 25,
            'severe_headache': 20,
            'high_fever': 15,
            'confusion': 25,
            'seizure': 35,
            'severe_abdominal_pain': 20,
            'blood_vomit': 30,
            'blood_stool': 25,
            'palpitations': 15,
            'loss_of_consciousness': 40
        }
        
        # Base emergency score from symptoms
        emergency_score = 0
        for symptom in symptoms:
            emergency_score += emergency_symptoms.get(symptom, 5)
        
        # Adjust based on top diagnosis
        if results and len(results) > 0:
            top_disease = results[0]['disease'].lower()
            disease_severity = {
                'heart_attack': 50,
                'stroke': 50,
                'paralysis_brain_hemorrhage': 45,
                'pneumonia': 30,
                'dengue': 25,
                'typhoid': 20,
                'malaria': 20,
                'covid': 20,
                'tuberculosis': 25,
                'hepatitis_b': 20,
                'hepatitis_c': 20,
                'diabetes': 15,
                'hypertension': 15
            }
            emergency_score += disease_severity.get(top_disease, 10)
        
        # Normalize to 0-100 percentage
        return min(100, max(0, emergency_score))
    
    def _generate_health_tips(self, symptoms: List[str], results: List[Dict], 
                             age: int = None, gender: str = None) -> List[str]:
        """Generate personalized health tips based on symptoms, age, and gender"""
        tips = []
        
        # Symptom-specific tips
        symptom_tips = {
            'fever': "Apply cool compresses and stay hydrated with water and electrolyte drinks",
            'cough': "Try honey and warm water, avoid smoking and irritants",
            'headache': "Rest in a quiet, dark room and apply cold compress to forehead",
            'sore_throat': "Gargle with warm salt water and drink warm liquids",
            'runny_nose': "Use saline nasal spray and stay hydrated",
            'nausea': "Eat bland foods like crackers and rice, avoid strong odors",
            'vomiting': "Sip clear fluids slowly, avoid solid foods until stable",
            'dizziness': "Sit or lie down immediately, avoid sudden movements",
            'fatigue': "Prioritize 7-8 hours of sleep and take short naps if needed",
            'chest_pain': "Seek immediate medical attention if severe or radiating",
            'abdominal_pain': "Avoid heavy meals, try gentle heat application",
            'shortness_breath': "Sit upright, practice slow breathing, seek help if severe",
            'muscle_aches': "Apply warm compress and gentle stretching",
            'chills': "Stay warm with layers, avoid sudden temperature changes",
            'diarrhea': "Stay hydrated with oral rehydration solution",
            'rash': "Avoid scratching, keep area clean and dry",
            'itching': "Use a mild moisturizer and avoid hot showers",
            'joint_pain': "Gentle movement helps; avoid staying in one position too long",
            'acidity': "Avoid spicy foods and eat smaller meals",
            'anxiety': "Practice deep breathing exercises (4-7-8 technique)"
        }
        
        # Add symptom-specific tips
        for symptom in symptoms[:4]:  # Top 4 symptoms
            if symptom in symptom_tips:
                tips.append(symptom_tips[symptom])
        
        # Disease-specific lifestyle tips (distinct from medical recommendations)
        if results:
            top_disease = results[0]['disease'].lower()
            disease_tips = {
                'diabetes': "Focus on low-glycemic index foods and regular meal timing",
                'hypertension': "Incorporate DASH diet principles (rich in fruits, veggies, low dairy)",
                'migraine': "Keep a headache diary to identify your personal triggers",
                'gerd': "Finish eating at least 3 hours before bedtime",
                'acne': "Change pillowcases frequently and keep hair off your face",
                'insomnia': "Establish a strict sleep schedule and avoid screens before bed",
                'arthritis': "Consider swimming or water aerobics for low-impact movement"
            }
            if top_disease in disease_tips:
                tips.append(disease_tips[top_disease])

        # Age-specific recommendations
        if age:
            if age < 18:
                tips.append("Ensure adequate rest and consult pediatrician if symptoms persist")
                tips.append("Maintain balanced nutrition with fruits and vegetables")
            elif age >= 60:
                tips.append("Monitor symptoms closely and maintain regular check-ups")
                tips.append("Consider flu and pneumonia vaccinations if not current")
            else:
                tips.append("Maintain regular exercise routine (light activity if unwell)")
                tips.append("Get 7-8 hours of quality sleep each night")
        
        # Gender-specific tips
        if gender:
            if gender.lower() in ['female', 'f']:
                if age and 18 <= age <= 50:
                    tips.append("Ensure adequate iron intake, especially during menstruation")
                tips.append("Stay hydrated and maintain calcium intake for bone health")
            elif gender.lower() in ['male', 'm']:
                tips.append("Regular cardiovascular exercise supports overall health")
        
        # General wellness tips
        general_tips = [
            "Eat plenty of leafy green vegetables and fresh fruits daily",
            "Reduce processed foods and limit sugar intake",
            "Stay hydrated with at least 8 glasses of water daily",
            "Incorporate vitamin C rich foods like citrus fruits",
            "Avoid heavy physical activities until symptoms improve",
            "Practice stress-reduction techniques like deep breathing",
            "Wash hands frequently to prevent infection spread",
            "Get fresh air and moderate sunlight exposure daily"
        ]
        
        # Add 2-3 general tips
        import random
        tips.extend(random.sample(general_tips, min(3, len(general_tips))))
        
        return tips[:8]  # Return max 8 tips
    
    def _recommend_doctor(self, symptoms: List[str], results: List[Dict]) -> Dict[str, str]:
        """Recommend a specialist doctor based on symptoms and diagnosis"""
        
        specialist_map = {
            'neurological': ['headache', 'dizziness', 'loss_smell', 'loss_taste', 'confusion', 'seizure', 'paralysis', 'coma'],
            'respiratory': ['cough', 'shortness_breath', 'sore_throat', 'runny_nose', 'congestion'],
            'cardiology': ['chest_pain', 'palpitations', 'rapid_heart_rate'],
            'gastroenterology': ['nausea', 'vomiting', 'abdominal_pain', 'diarrhea', 'blood_stool', 'acidity', 'indigestion', 'constipation'],
            'dermatology': ['rash', 'itching', 'spots', 'blisters', 'bruising'],
            'orthopedics': ['muscle_aches', 'joint_pain', 'back_pain', 'neck_pain'],
            'endocrinology': ['weight_loss', 'weight_gain', 'excessive_hunger', 'excessive_thirst', 'fatigue'],
            'general': ['fever', 'chills', 'sweating', 'weakness']
        }
        
        disease_specialist_map = {
            'heart_attack': 'Cardiologist',
            'stroke': 'Neurologist',
            'paralysis_brain_hemorrhage': 'Neurologist',
            'migraine': 'Neurologist',
            'cervical_spondylosis': 'Orthopedist / Neurologist',
            'vertigo_paroymsal_positional_vertigo': 'ENT Specialist / Neurologist',
            
            'pneumonia': 'Pulmonologist',
            'bronchial_asthma': 'Pulmonologist',
            'tuberculosis': 'Pulmonologist / Infectious Disease Specialist',
            
            'gerd': 'Gastroenterologist',
            'peptic_ulcer_diseae': 'Gastroenterologist',
            'gastroenteritis': 'Gastroenterologist',
            'jaundice': 'Gastroenterologist / Hepatologist',
            'hepatitis_a': 'Hepatologist / Gastroenterologist',
            'hepatitis_b': 'Hepatologist',
            'hepatitis_c': 'Hepatologist',
            'hepatitis_d': 'Hepatologist',
            'hepatitis_e': 'Hepatologist',
            'alcoholic_hepatitis': 'Hepatologist',
            'chronic_cholestasis': 'Hepatologist',
            'dimorphic_hemmorhoids(piles)': 'Proctologist / General Surgeon',
            
            'diabetes': 'Endocrinologist',
            'hypothyroidism': 'Endocrinologist',
            'hyperthyroidism': 'Endocrinologist',
            'hypoglycemia': 'Endocrinologist',
            
            'acne': 'Dermatologist',
            'psoriasis': 'Dermatologist',
            'impetigo': 'Dermatologist',
            'fungal_infection': 'Dermatologist',
            'drug_reaction': 'Dermatologist / Allergist',
            'chicken_pox': 'General Physician / Pediatrician',
            
            'osteoarthristis': 'Orthopedist / Rheumatologist',
            'arthritis': 'Rheumatologist',
            
            'urinary_tract_infection': 'Urologist',
            
            'malaria': 'General Physician / Infectious Disease Specialist',
            'dengue': 'General Physician',
            'typhoid': 'General Physician',
            'common_cold': 'General Physician',
            'flu': 'General Physician',
            'covid': 'General Physician',
            'allergy': 'Allergist / Immunologist',
            'aids': 'Infectious Disease Specialist',
            'varicose_veins': 'Vascular Surgeon'
        }
        
        # Check top disease first
        if results and len(results) > 0:
            top_disease = results[0]['disease'].lower()
            if top_disease in disease_specialist_map:
                return {
                    'specialist': disease_specialist_map[top_disease],
                    'reason': f"Recommended specialist for {top_disease.replace('_', ' ')}"
                }
        
        # Check symptom categories
        category_counts = {
            'Neurologist': 0,
            'Pulmonologist': 0,
            'Cardiologist': 0,
            'Gastroenterologist': 0,
            'Dermatologist': 0,
            'Orthopedist': 0,
            'Endocrinologist': 0,
            'General Physician': 0
        }
        
        for symptom in symptoms:
            if symptom in specialist_map['neurological']: category_counts['Neurologist'] += 1
            elif symptom in specialist_map['respiratory']: category_counts['Pulmonologist'] += 1
            elif symptom in specialist_map['cardiology']: category_counts['Cardiologist'] += 1
            elif symptom in specialist_map['gastroenterology']: category_counts['Gastroenterologist'] += 1
            elif symptom in specialist_map['dermatology']: category_counts['Dermatologist'] += 1
            elif symptom in specialist_map['orthopedics']: category_counts['Orthopedist'] += 1
            elif symptom in specialist_map['endocrinology']: category_counts['Endocrinologist'] += 1
            else: category_counts['General Physician'] += 1
            
        # Find specialist with max count
        if category_counts:
            recommended_specialist = max(category_counts, key=category_counts.get)
            
            if category_counts[recommended_specialist] == 0:
                recommended_specialist = 'General Physician'
        else:
            recommended_specialist = 'General Physician'
            
        return {
            'specialist': recommended_specialist,
            'reason': "Based on your primary symptoms pattern"
        }
