import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import SymptomChecker from './components/SymptomChecker'
import Results from './components/Results'
import About from './components/About'
import Footer from './components/Footer'
import ChatBot from './components/ChatBot'
import { Moon, Sun } from 'lucide-react'
import './styles/App.css'

export default function App() {
  const [diagnosisResults, setDiagnosisResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 animate-gradient-shift' 
        : 'bg-gradient-to-br from-sky-200 via-purple-200 to-emerald-200 animate-gradient-shift'
    }`}>
      <style>{`
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          25% { background-position: 50% 50%; }
          50% { background-position: 100% 50%; }
          75% { background-position: 50% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-shift {
          background-size: 300% 300%;
          animation: gradient-shift 15s ease infinite;
        }
      `}</style>
      
      {/* Dark Mode Toggle */}
      <button 
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 z-50 p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg hover:scale-110 transition-transform"
      >
        {darkMode ? <Sun className="w-6 h-6 text-yellow-300" /> : <Moon className="w-6 h-6 text-indigo-600" />}
      </button>

      {/* Background Animation for Light Mode */}
      {!darkMode && (
        <ul className="circles">
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
        </ul>
      )}

      {/* Background Animation for Dark Mode: stars + meteors */}
      {darkMode && (
        <div className="space-bg" aria-hidden>
          <ul className="stars" />
          <div className="meteors">
            <div className="meteor" />
            <div className="meteor meteor-2" />
            <div className="meteor meteor-3" />
          </div>
        </div>
      )}
      <Header />
      <main className="container mx-auto px-4 py-8 relative z-10">
        {!diagnosisResults ? (
          <SymptomChecker
            setResults={setDiagnosisResults}
            setLoading={setLoading}
            loading={loading}
          />
        ) : (
          <Results results={diagnosisResults} onNewDiagnosis={() => setDiagnosisResults(null)} />
        )}

        <About />
      </main>
      <Footer />
      <ChatBot />
    </div>
  )
}
