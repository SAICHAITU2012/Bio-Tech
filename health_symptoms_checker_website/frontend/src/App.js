import React, { useState } from 'react';
import Header from './components/Header';
import SymptomChecker from './components/SymptomChecker';
import Results from './components/Results';
import About from './components/About';
import Footer from './components/Footer';
import './styles/App.css';

function App() {
  const [diagnosisResults, setDiagnosisResults] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {!diagnosisResults ? (
          <SymptomChecker 
            setResults={setDiagnosisResults}
            setLoading={setLoading}
            loading={loading}
          />
        ) : (
          <Results 
            results={diagnosisResults}
            onNewDiagnosis={() => setDiagnosisResults(null)}
          />
        )}
        
        <About />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
