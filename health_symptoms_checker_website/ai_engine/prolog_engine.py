"""
Prolog integration helper.
Attempts to execute SWI-Prolog (`swipl`) with a lightweight query interface.
If SWI-Prolog is not available, falls back to a simple Python rule engine.

The knowledge base file `medical_kb.pl` is expected in the same folder.
"""

import os
import subprocess
import shlex

KB_FILE = os.path.join(os.path.dirname(__file__), 'medical_kb.pl')

class SWIPrologEngine:
    def __init__(self, kb_path=KB_FILE):
        self.kb = kb_path
        self._has_swipl = self._detect_swipl()

    def _detect_swipl(self):
        try:
            subprocess.run(['swipl', '--version'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
            return True
        except Exception:
            return False

    def is_ready(self):
        return self._has_swipl or os.path.exists(self.kb)

    def diagnose(self, features):
        """Return list of dicts: {'disease': name, 'confidence': value}
        If SWI-Prolog present, call it; otherwise run a fallback rule set in Python.
        """
        if self._has_swipl:
            return self._diagnose_with_swipl(features)
        else:
            return self._diagnose_fallback(features)

    def _diagnose_with_swipl(self, features):
        # Build a temporary Prolog goal that asserts symptoms and queries condition/1
        # This is a simple approach: create a query that sets symptom(...) facts then finds conditions.
        symptoms = [name for name, present in features.items() if present]
        prolog_terms = ''.join([f"assert(symptom({s}))." for s in symptoms])
        query = f"consult('{self.kb}'), {prolog_terms} findall(C, condition(C), L), write(L)."
        try:
            p = subprocess.run(['swipl', '-g', query, '-t', 'halt'], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, check=True)
            out = p.stdout.strip()
            # parse output like [covid,flu]
            out = out.replace('[', '').replace(']', '').strip()
            if not out:
                return [{'disease': 'unknown', 'confidence': 20}]
            diseases = [d.strip() for d in out.split(',') if d.strip()]
            results = [{'disease': d, 'confidence': 80} for d in diseases]
            return results
        except Exception:
            return self._diagnose_fallback(features)

    def _diagnose_fallback(self, features):
        results = []
        if features.get('fever') and features.get('sore_throat') and features.get('runny_nose'):
            results.append({'disease': 'common_cold', 'confidence': 70})
        if features.get('fever') and features.get('muscle_aches') and features.get('chills'):
            results.append({'disease': 'flu', 'confidence': 80})
        if features.get('loss_smell') and features.get('loss_taste'):
            results.append({'disease': 'covid', 'confidence': 90})
        if not results:
            results.append({'disease': 'unknown', 'confidence': 20})
        return results
