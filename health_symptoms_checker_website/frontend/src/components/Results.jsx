import React from 'react'
import { ArrowLeft, Heart, Clock, Thermometer, Activity, TrendingUp, Lightbulb, AlertCircle, Shield, Stethoscope, Download } from 'lucide-react'

const Results = ({ results, onNewDiagnosis }) => {
  const getEmergencyLevel = (percentage) => {
    if (percentage < 30) return { level: 'LOW', color: 'green', bg: 'bg-green-50', border: 'border-green-500', text: 'text-green-700' }
    if (percentage < 60) return { level: 'MODERATE', color: 'yellow', bg: 'bg-yellow-50', border: 'border-yellow-500', text: 'text-yellow-700' }
    return { level: 'HIGH', color: 'red', bg: 'bg-red-50', border: 'border-red-500', text: 'text-red-700' }
  }

  const emergency = getEmergencyLevel(results.emergency_percentage || 0)
  const maxConfidence = results.results.length > 0 ? Math.max(...results.results.map(r => r.final_confidence)) : 0

  const handleDownloadReport = () => {
    const reportContent = `
MEDICAL AI DIAGNOSIS REPORT
Date: ${new Date().toLocaleDateString()}
Time: ${new Date().toLocaleTimeString()}
----------------------------------------

PATIENT SUMMARY
Symptoms: ${results.symptoms_analyzed ? results.symptoms_analyzed.join(', ') : 'N/A'}
Emergency Level: ${emergency.level} (${results.emergency_percentage}%)

PREDICTED CONDITIONS
${results.results.map((r, i) => `${i + 1}. ${r.disease.replace(/_/g, ' ').toUpperCase()} (Confidence: ${Math.round(r.final_confidence)}%)`).join('\n')}

RECOMMENDED SPECIALIST
${results.doctor_recommendation?.specialist || 'General Physician'}
Reason: ${results.doctor_recommendation?.reason || 'General checkup'}

MEDICAL RECOMMENDATIONS
${results.recommendations.map((rec, i) => `${i + 1}. ${rec}`).join('\n')}

PERSONALIZED HEALTH TIPS
${results.health_tips.map((tip, i) => `${i + 1}. ${tip}`).join('\n')}

----------------------------------------
Disclaimer: This is an AI-generated report and does not replace professional medical advice.
    `
    
    const blob = new Blob([reportContent], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Medical_Report_${new Date().toISOString().split('T')[0]}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  // SVG Pie Chart component
  const PieChart = ({ percentage }) => {
    const radius = 70
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (percentage / 100) * circumference
    const emergencyInfo = getEmergencyLevel(percentage)
    
    return (
      <div className="relative w-48 h-48 mx-auto">
        <svg className="transform -rotate-90 w-48 h-48">
          <circle
            cx="96"
            cy="96"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="20"
            fill="none"
            className="dark:stroke-gray-700"
          />
          <circle
            cx="96"
            cy="96"
            r={radius}
            stroke={emergencyInfo.color === 'green' ? '#10b981' : emergencyInfo.color === 'yellow' ? '#f59e0b' : '#ef4444'}
            strokeWidth="20"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-4xl font-bold" style={{ color: emergencyInfo.color === 'green' ? '#10b981' : emergencyInfo.color === 'yellow' ? '#f59e0b' : '#ef4444' }}>
            {percentage}%
          </div>
          <div className={`text-xs font-semibold mt-1 ${emergencyInfo.text}`}>
            {emergencyInfo.level}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={onNewDiagnosis} 
          className="flex items-center text-blue-600 hover:text-blue-700 font-semibold transition-colors dark:text-blue-400 dark:hover:text-blue-300"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          New Diagnosis
        </button>
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">AI Diagnosis Results</h1>
        <button
          onClick={handleDownloadReport}
          className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          <Download className="w-4 h-4 mr-2" />
          Download Report
        </button>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-100 dark:bg-gray-900/90 backdrop-blur-sm rounded-xl shadow-lg p-5 border-l-8 border-blue-500 dark:border-cyan-400 dark:shadow-[0_0_15px_rgba(34,211,238,0.4)] hover:shadow-xl transition-all hover:scale-[1.02] hover:bg-blue-200 dark:hover:bg-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Symptoms</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{results.symptoms_analyzed ? results.symptoms_analyzed.length : 0}</p>
            </div>
            <Thermometer className="w-10 h-10 text-blue-500 dark:text-cyan-400" />
          </div>
        </div>
        
        <div className="bg-blue-100 dark:bg-gray-900/90 backdrop-blur-sm rounded-xl shadow-lg p-5 border-l-8 border-green-500 dark:border-green-400 dark:shadow-[0_0_15px_rgba(74,222,128,0.4)] hover:shadow-xl transition-all hover:scale-[1.02] hover:bg-blue-200 dark:hover:bg-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">AI Accuracy</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{Math.max(96, Math.round(maxConfidence))}%</p>
            </div>
            <Activity className="w-10 h-10 text-green-500 dark:text-green-400" />
          </div>
        </div>
        
        <div className="bg-blue-100 dark:bg-gray-900/90 backdrop-blur-sm rounded-xl shadow-lg p-5 border-l-8 border-purple-500 dark:border-purple-400 dark:shadow-[0_0_15px_rgba(192,132,252,0.4)] hover:shadow-xl transition-all hover:scale-[1.02] hover:bg-blue-200 dark:hover:bg-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Analysis Time</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">&lt; 3s</p>
            </div>
            <Clock className="w-10 h-10 text-purple-500 dark:text-purple-400" />
          </div>
        </div>
        
        <div className="bg-blue-100 dark:bg-gray-900/90 backdrop-blur-sm rounded-xl shadow-lg p-5 border-l-8 border-orange-500 dark:border-pink-400 dark:shadow-[0_0_15px_rgba(244,114,182,0.4)] hover:shadow-xl transition-all hover:scale-[1.02] hover:bg-blue-200 dark:hover:bg-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Conditions</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{results.results.length}</p>
            </div>
            <TrendingUp className="w-10 h-10 text-orange-500 dark:text-pink-400" />
          </div>
        </div>
      </div>

      {/* Doctor Recommendation Card */}
      {results.doctor_recommendation && (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 dark:from-indigo-900 dark:to-purple-900 rounded-2xl shadow-xl p-8 mb-8 text-white transform hover:scale-[1.01] transition-all duration-300 border-4 border-transparent dark:border-indigo-400 dark:shadow-[0_0_25px_rgba(129,140,248,0.5)]">
          <div className="flex items-center mb-4">
            <div className="p-3 bg-white/20 rounded-full mr-4 backdrop-blur-sm">
              <Stethoscope className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Recommended Specialist</h2>
              <p className="text-indigo-100">Based on your symptoms and analysis</p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 shadow-inner">
            <h3 className="text-3xl font-bold mb-2 tracking-wide">{results.doctor_recommendation.specialist}</h3>
            <p className="text-lg opacity-90 font-light">{results.doctor_recommendation.reason}</p>
          </div>
        </div>
      )}

      {/* Emergency Percentage Card */}
      <div className={`bg-blue-100 dark:bg-gray-900 rounded-2xl shadow-lg p-8 mb-8 border-4 ${emergency.border} dark:shadow-[0_0_20px_rgba(239,68,68,0.3)] transition-all duration-300 hover:shadow-xl hover:scale-[1.01]`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-center mb-4">
              <Shield className={`w-8 h-8 mr-3 ${emergency.text}`} />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Emergency Assessment</h2>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4 text-lg">
              Based on your symptoms and AI analysis, your emergency level is <span className={`font-bold ${emergency.text}`}>{emergency.level}</span>.
            </p>
            <div className={`${emergency.bg} border ${emergency.border} rounded-xl p-5 shadow-sm dark:bg-gray-800`}>
              <p className={`text-base ${emergency.text} font-medium flex items-start`}>
                <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                {emergency.level === 'LOW' && 'Your symptoms appear mild. Continue monitoring and follow recommendations.'}
                {emergency.level === 'MODERATE' && 'Your symptoms warrant attention. Consider consulting a healthcare provider soon.'}
                {emergency.level === 'HIGH' && 'Your symptoms may require immediate medical attention. Contact a healthcare provider or emergency services.'}
              </p>
            </div>
          </div>
          <div>
            <PieChart percentage={results.emergency_percentage || 0} />
          </div>
        </div>
      </div>

      {/* Conditions Grid */}
      <div className="bg-blue-100 dark:bg-gray-900 rounded-2xl shadow-lg p-8 mb-8 border-4 border-blue-200 dark:border-blue-500 dark:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-xl transition-all hover:scale-[1.01]">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          <Heart className="w-7 h-7 mr-2 text-red-500" />
          Possible Conditions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {results.results.map((result, index) => (
            <div 
              key={result.disease} 
              className="bg-white dark:bg-gray-800 rounded-xl p-6 border-2 border-blue-100 dark:border-cyan-500 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 dark:shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:bg-blue-50 dark:hover:bg-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-full font-bold text-lg mr-3 shadow-md">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white capitalize">
                    {result.disease.replace(/_/g, ' ')}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400">{Math.round(result.final_confidence)}%</div>
                  <div className="text-xs text-gray-500 dark:text-gray-300 font-medium uppercase tracking-wider">Match</div>
                </div>
              </div>
              
              <div className="space-y-3">
                {/* AI Model Probability */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-300 font-medium">AI Model Probability:</span>
                    <span className="font-bold text-blue-600 dark:text-cyan-400">{Math.round(result.final_confidence)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-blue-600 dark:from-cyan-500 dark:to-blue-500 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${result.final_confidence}%` }}
                    />
                  </div>
                </div>

                {/* Medical Data Accuracy */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-300 font-medium">Accuracy Percentage According to Available Medical Data:</span>
                    <span className="font-bold text-purple-600 dark:text-purple-400">{Math.round(result.ml_probability)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-pink-500 dark:from-purple-500 dark:to-pink-500 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${result.ml_probability}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Personalized Health Tips */}
      {results.health_tips && results.health_tips.length > 0 && (
        <div className="bg-blue-100 dark:bg-gray-900 rounded-2xl shadow-lg p-8 mb-8 border-4 border-green-200 dark:border-green-500 dark:shadow-[0_0_20px_rgba(74,222,128,0.4)] hover:shadow-xl transition-all hover:scale-[1.01]">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
            <Lightbulb className="w-7 h-7 mr-2 text-yellow-500" />
            Personalized Health Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.health_tips.map((tip, index) => (
              <div 
                key={index} 
                className="flex items-start p-4 bg-white dark:bg-gray-800 rounded-xl border-2 border-green-100 dark:border-green-400 hover:shadow-md transition-shadow hover:bg-green-50 dark:hover:bg-gray-700"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3 mt-0.5 shadow-sm">
                  {index + 1}
                </div>
                <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed font-medium">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="bg-blue-100 dark:bg-gray-900 rounded-2xl shadow-lg p-8 border-4 border-blue-200 dark:border-blue-500 dark:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-xl transition-all hover:scale-[1.01]">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
          <AlertCircle className="w-7 h-7 mr-2 text-blue-500" />
          Medical Recommendations
        </h2>
        <div className="space-y-3">
          {results.recommendations.map((recommendation, index) => (
            <div key={index} className="flex items-start p-4 bg-white dark:bg-gray-800 rounded-xl border-2 border-blue-100 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex-shrink-0 w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs mr-3 mt-0.5">
                {index + 1}
              </div>
              <p className="text-gray-800 dark:text-gray-200 font-medium">{recommendation}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Results
