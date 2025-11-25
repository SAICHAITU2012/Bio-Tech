import React from 'react'
import { Info, ShieldCheck, Brain, Database } from 'lucide-react'

const About = () => (
  <section id="about" className="mt-16 mb-12">
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-3xl shadow-xl p-8 border border-white/50 dark:border-gray-700 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
      
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center justify-center p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
          <Info className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        </div>
        
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">About HealthGuard AI</h3>
        
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
          This advanced educational tool combines state-of-the-art machine learning with established medical protocols to provide preliminary health insights. While highly accurate, it is designed to assist—not replace—professional medical diagnosis.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-4 rounded-xl bg-blue-50 dark:bg-gray-700/50 border border-blue-100 dark:border-gray-600">
            <Brain className="w-8 h-8 text-blue-500 mb-3" />
            <h4 className="font-bold text-gray-900 dark:text-white mb-1">AI Powered</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">Utilizes advanced algorithms to analyze symptom patterns.</p>
          </div>
          
          <div className="p-4 rounded-xl bg-purple-50 dark:bg-gray-700/50 border border-purple-100 dark:border-gray-600">
            <Database className="w-8 h-8 text-purple-500 mb-3" />
            <h4 className="font-bold text-gray-900 dark:text-white mb-1">Data Driven</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">Trained on extensive medical datasets for high accuracy.</p>
          </div>
          
          <div className="p-4 rounded-xl bg-green-50 dark:bg-gray-700/50 border border-green-100 dark:border-gray-600">
            <ShieldCheck className="w-8 h-8 text-green-500 mb-3" />
            <h4 className="font-bold text-gray-900 dark:text-white mb-1">Privacy First</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">Your health data is processed securely and never shared.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default About
