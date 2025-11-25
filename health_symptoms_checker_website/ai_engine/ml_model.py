"""
Medical ML model training and loader utility.
This script can generate a small synthetic dataset, train a RandomForest,
and save the trained model to `models/medical_model.pkl`.

Usage:
  python ml_model.py  # trains and saves model

The backend will attempt to load `models/medical_model.pkl` automatically.
If the model file is missing the backend falls back to a lightweight heuristic.
"""

import os
import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

BASE_DIR = os.path.dirname(__file__)
MODELS_DIR = os.path.join(BASE_DIR, 'models')
MODEL_PATH = os.path.join(MODELS_DIR, 'medical_model.pkl')

SYMPTOM_COLUMNS = [
    'fever', 'cough', 'headache', 'sore_throat', 'runny_nose',
    'nausea', 'vomiting', 'dizziness', 'fatigue', 'chest_pain',
    'abdominal_pain', 'shortness_breath', 'muscle_aches', 'chills',
    'sweating', 'rash', 'diarrhea', 'loss_smell', 'loss_taste', 'red_eyes'
]

DISEASES = ['common_cold', 'flu', 'covid', 'food_poisoning', 'strep_throat', 'bronchitis', 'migraine', 'allergies']


def generate_synthetic_dataset(n_samples=2000, random_state=42):
    rng = np.random.RandomState(random_state)
    X = rng.binomial(1, 0.1, size=(n_samples, len(SYMPTOM_COLUMNS))).astype(int)
    y = rng.choice(len(DISEASES), size=n_samples)

    # Introduce stronger patterns for some diseases
    for i in range(n_samples):
        # if fever + cough + loss_smell -> more likely covid
        if X[i, SYMPTOM_COLUMNS.index('fever')] and X[i, SYMPTOM_COLUMNS.index('cough')] and X[i, SYMPTOM_COLUMNS.index('loss_smell')]:
            y[i] = DISEASES.index('covid')
        # fever + muscle_aches + chills -> flu
        elif X[i, SYMPTOM_COLUMNS.index('fever')] and X[i, SYMPTOM_COLUMNS.index('muscle_aches')] and X[i, SYMPTOM_COLUMNS.index('chills')]:
            y[i] = DISEASES.index('flu')
        # sore throat + runny_nose -> common_cold
        elif X[i, SYMPTOM_COLUMNS.index('sore_throat')] and X[i, SYMPTOM_COLUMNS.index('runny_nose')]:
            y[i] = DISEASES.index('common_cold')

    df = pd.DataFrame(X, columns=SYMPTOM_COLUMNS)
    df['disease'] = y
    return df


class MedicalMLModel:
    def __init__(self):
        self.model = None

    def train_and_save(self, n_samples=2000):
        os.makedirs(MODELS_DIR, exist_ok=True)
        df = generate_synthetic_dataset(n_samples)
        X = df[SYMPTOM_COLUMNS].values
        y = df['disease'].values

        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

        clf = RandomForestClassifier(n_estimators=100, random_state=42)
        clf.fit(X_train, y_train)

        preds = clf.predict(X_test)
        print(classification_report(y_test, preds, target_names=DISEASES))

        joblib.dump({'model': clf, 'symptoms': SYMPTOM_COLUMNS, 'diseases': DISEASES}, MODEL_PATH)
        print(f"Saved model to {MODEL_PATH}")

    def load(self):
        if not os.path.exists(MODEL_PATH):
            raise FileNotFoundError(MODEL_PATH)
        data = joblib.load(MODEL_PATH)
        self.model = data['model']
        self.symptoms = data['symptoms']
        self.diseases = data['diseases']
        return True

    def predict(self, symptom_dict):
        """Return list of {'disease': name, 'probability': p}% sorted by probability."""
        if self.model is None:
            raise RuntimeError('Model not loaded')
        x = [int(symptom_dict.get(s, 0)) for s in self.symptoms]
        probs = self.model.predict_proba([x])[0]
        results = []
        for idx, p in enumerate(probs):
            results.append({'disease': self.diseases[idx], 'probability': round(float(p*100), 2)})
        results.sort(key=lambda r: r['probability'], reverse=True)
        return results


if __name__ == '__main__':
    m = MedicalMLModel()
    m.train_and_save(2000)
