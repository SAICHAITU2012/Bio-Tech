import React, { useState, useEffect } from 'react'
import { Loader2, Database, Brain, AlertCircle, FileText } from 'lucide-react'

const LoadingAnimation = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState([])
  
  const steps = [
    { icon: Brain, text: 'Analyzing your symptoms...', color: 'blue' },
    { icon: Database, text: 'Comparing with medical database...', color: 'purple' },
    { icon: AlertCircle, text: 'Calculating emergency percentage...', color: 'orange' },
    { icon: FileText, text: 'Generating personalized report...', color: 'green' }
  ]
  
  useEffect(() => {
    // Each step stays active for 800ms, then completes
    const timer = setTimeout(() => {
      if (currentStep < steps.length - 1) {
        setCompletedSteps(prev => [...prev, currentStep])
        setCurrentStep(prev => prev + 1)
      } else {
        // Mark final step as complete
        setCompletedSteps(prev => [...prev, currentStep])
      }
    }, 800)
    
    return () => clearTimeout(timer)
  }, [currentStep, steps.length])
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <Loader2 className="w-16 h-16 text-blue-600 animate-spin" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Analysis in Progress</h2>
          <p className="text-gray-600">Please wait while we analyze your symptoms</p>
        </div>
        
        <div className="space-y-4">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = index === currentStep
            const isComplete = completedSteps.includes(index)
            
            // Define colors based on step
            const bgColor = isActive 
              ? (step.color === 'blue' ? 'bg-blue-50' : step.color === 'purple' ? 'bg-purple-50' : step.color === 'orange' ? 'bg-orange-50' : 'bg-green-50')
              : isComplete ? 'bg-green-50' : 'bg-gray-50'
            
            const borderColor = isActive 
              ? (step.color === 'blue' ? 'border-blue-500' : step.color === 'purple' ? 'border-purple-500' : step.color === 'orange' ? 'border-orange-500' : 'border-green-500')
              : isComplete ? 'border-green-500' : 'border-gray-200'
            
            const textColor = isActive 
              ? (step.color === 'blue' ? 'text-blue-900' : step.color === 'purple' ? 'text-purple-900' : step.color === 'orange' ? 'text-orange-900' : 'text-green-900')
              : isComplete ? 'text-green-900' : 'text-gray-500'
            
            const iconColor = isActive 
              ? (step.color === 'blue' ? 'text-blue-600' : step.color === 'purple' ? 'text-purple-600' : step.color === 'orange' ? 'text-orange-600' : 'text-green-600')
              : isComplete ? 'text-green-600' : 'text-gray-400'
            
            return (
              <div 
                key={index}
                className={`flex items-center p-3 rounded-lg transition-all duration-500 transform border-2 ${bgColor} ${borderColor} ${
                  isActive ? 'scale-105 shadow-lg' : ''
                } ${
                  isComplete ? 'scale-100' : ''
                } ${
                  !isActive && !isComplete ? 'opacity-50' : 'opacity-100'
                }`}
              >
                <div className={`flex-shrink-0 mr-3 ${
                  isActive ? 'animate-pulse' : ''
                }`}>
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                <span className={`text-sm font-medium ${textColor}`}>
                  {step.text}
                </span>
                {isComplete && (
                  <svg className="w-5 h-5 text-green-600 ml-auto animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            )
          })}
        </div>
        
        <div className="mt-6">
          <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
            <div 
              className="h-2.5 rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-blue-500 via-purple-500 to-green-500"
              style={{ width: `${((completedSteps.length + (currentStep >= 0 ? 0.5 : 0)) / steps.length) * 100}%` }}
            />
          </div>
          <p className="text-center text-xs text-gray-500 mt-2">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoadingAnimation
