import React, { useState } from 'react'
import { Stethoscope, Loader2, User, Calendar } from 'lucide-react'
import LoadingAnimation from './LoadingAnimation'

const SymptomChecker = ({ setResults, setLoading, loading }) => {
  const [selectedSymptoms, setSelectedSymptoms] = useState({})
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  
  const symptomCategories = {
    'General': ['fever', 'fatigue', 'chills', 'sweating'],
    'Respiratory': ['cough', 'sore_throat', 'runny_nose', 'shortness_breath'],
    'Digestive': ['nausea', 'vomiting', 'abdominal_pain', 'diarrhea'],
    'Neurological': ['headache', 'dizziness', 'loss_smell', 'loss_taste'],
    'Muscular': ['muscle_aches', 'chest_pain'],
    'Other': ['rash', 'red_eyes']
  }

  const symptomDisplayNames = {
    'fever': 'Fever', 'cough': 'Cough', 'headache': 'Headache',
    'sore_throat': 'Sore Throat', 'runny_nose': 'Runny Nose',
    'nausea': 'Nausea', 'vomiting': 'Vomiting', 'dizziness': 'Dizziness',
    'fatigue': 'Fatigue', 'chest_pain': 'Chest Pain',
    'abdominal_pain': 'Abdominal Pain', 'shortness_breath': 'Shortness of Breath',
    'muscle_aches': 'Muscle Aches', 'chills': 'Chills', 'sweating': 'Sweating',
    'rash': 'Rash', 'diarrhea': 'Diarrhea', 'loss_smell': 'Loss of Smell',
    'loss_taste': 'Loss of Taste', 'red_eyes': 'Red Eyes'
  }

  const symptomEmojis = {
    'fever': '🌡️', 'cough': '😷', 'headache': '🤕',
    'sore_throat': '🗣️', 'runny_nose': '🤧',
    'nausea': '🤢', 'vomiting': '🤮', 'dizziness': '😵',
    'fatigue': '😴', 'chest_pain': '💔',
    'abdominal_pain': '🤰', 'shortness_breath': '😮‍💨',
    'muscle_aches': '💪', 'chills': '🥶', 'sweating': '💦',
    'rash': '🔴', 'diarrhea': '🚽', 'loss_smell': '👃',
    'loss_taste': '👅', 'red_eyes': '👁️'
  }

  const handleSymptomToggle = (symptom) => {
    setSelectedSymptoms(prev => ({
      ...prev,
      [symptom]: !prev[symptom]
    }))
  }

  const handleDiagnosis = async () => {
    const symptoms = Object.keys(selectedSymptoms).filter(key => selectedSymptoms[key])
    
    if (symptoms.length === 0) {
      alert('Please select at least one symptom')
      return
    }

    setLoading(true)
    
    try {
      const response = await fetch('http://127.0.0.1:8002/api/diagnose', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          symptoms,
          age: age ? parseInt(age) : null,
          gender: gender || null
        }),
      })
      
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }
      
      const results = await response.json()
      
      // Keep loading animation visible for 3.5 seconds total to show all steps
      setTimeout(() => {
        setResults(results)
        setLoading(false)
      }, 3500)
      
    } catch (error) {
      console.error('Diagnosis error:', error)
      alert('Error getting diagnosis. Please try again.')
      setLoading(false)
    }
  }

  return (
    <>
      {loading && <LoadingAnimation />}
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full shadow-2xl animate-pulse">
              <Stethoscope className="w-16 h-16 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent mb-4">
            AI-Powered Health Symptoms Checker
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">✨ Get intelligent, personalized health insights using advanced AI technology ✨</p>
        </div>

        <div className="bg-blue-100 dark:bg-gray-900/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-8 border-4 border-purple-300 dark:border-purple-500 dark:shadow-[0_0_20px_rgba(168,85,247,0.6)] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(168,85,247,0.3)] hover:scale-[1.01]">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent mb-6 flex items-center">
            <User className="w-6 h-6 mr-2 text-purple-600 dark:text-purple-400" />
            Personal Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Age (Optional)
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter your age"
                min="1"
                max="120"
                className="w-full px-4 py-3 border-2 border-purple-200 dark:border-purple-500 rounded-xl focus:border-purple-500 dark:focus:border-purple-400 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 focus:outline-none transition bg-white dark:bg-gray-800 dark:text-white placeholder-gray-400 hover:border-purple-400"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <User className="w-4 h-4 inline mr-1" />
                Gender (Optional)
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-4 py-3 border-2 border-purple-200 dark:border-purple-500 rounded-xl focus:border-purple-500 dark:focus:border-purple-400 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-900 focus:outline-none transition appearance-none bg-white dark:bg-gray-800 dark:text-white hover:border-purple-400"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-blue-100 dark:bg-gray-900/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-8 border-4 border-blue-300 dark:border-cyan-400 dark:shadow-[0_0_20px_rgba(34,211,238,0.6)] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(59,130,246,0.3)] hover:scale-[1.01]">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent mb-6 flex items-center">
            <Stethoscope className="w-6 h-6 mr-2 text-blue-600 dark:text-blue-400" />
            Select Your Symptoms
          </h2>
        
          {Object.entries(symptomCategories).map(([category, symptoms]) => (
            <div key={category} className="mb-8">
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center">
                <span className="text-2xl mr-2">
                  {category === 'General' && '🌟'}
                  {category === 'Respiratory' && '🫁'}
                  {category === 'Digestive' && '🍽️'}
                  {category === 'Neurological' && '🧠'}
                  {category === 'Muscular' && '💪'}
                  {category === 'Other' && '✨'}
                </span>
                {category}
              </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {symptoms.map(symptom => (
                <button
                  key={symptom}
                  onClick={() => handleSymptomToggle(symptom)}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                    selectedSymptoms[symptom]
                      ? 'border-blue-500 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-700 dark:text-blue-200 shadow-lg dark:shadow-[0_0_10px_rgba(59,130,246,0.5)]'
                      : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:border-blue-300 dark:hover:border-cyan-400 hover:shadow-md hover:bg-blue-50'
                  }`}
                >
                  <div className="text-3xl mb-2">{symptomEmojis[symptom]}</div>
                  <div className="text-sm font-semibold">{symptomDisplayNames[symptom]}</div>
                </button>
              ))}
            </div>
          </div>
        ))}

          <div className="mt-6 p-6 bg-blue-100 dark:bg-gray-900 rounded-2xl border-4 border-purple-300 dark:border-pink-500 dark:shadow-[0_0_20px_rgba(236,72,153,0.4)] hover:shadow-lg transition-shadow">
            <h4 className="font-bold text-gray-800 dark:text-white mb-3 flex items-center">
              <span className="text-xl mr-2">📋</span>
              Selected Symptoms:
            </h4>
            <div className="flex flex-wrap gap-2">
              {Object.keys(selectedSymptoms).filter(key => selectedSymptoms[key]).map(symptom => (
                <span key={symptom} className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm font-semibold shadow-md flex items-center">
                  <span className="mr-2">{symptomEmojis[symptom]}</span>
                  {symptomDisplayNames[symptom]}
                </span>
              ))}
              {Object.keys(selectedSymptoms).filter(key => selectedSymptoms[key]).length === 0 && (
                <span className="text-gray-500 dark:text-gray-400 italic">No symptoms selected yet</span>
              )}
            </div>
          </div>        
          
          <div className="mt-8 text-center">
            <button
              onClick={handleDiagnosis}
              disabled={loading || Object.keys(selectedSymptoms).filter(key => selectedSymptoms[key]).length === 0}
              className="px-10 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl font-bold text-xl hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105 animate-pulse disabled:animate-none"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <Loader2 className="w-6 h-6 animate-spin mr-3" />
                  Analyzing Symptoms...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <Stethoscope className="w-6 h-6 mr-3" />
                  Get AI Diagnosis ✨
                </div>
              )}
            </button>
          </div>
      </div>
    </div>
    </>
  )
}

export default SymptomChecker
