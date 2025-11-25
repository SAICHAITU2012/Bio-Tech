import React from 'react'
import { Activity, Heart } from 'lucide-react'

const Header = () => (
  <header className="py-4 sticky top-0 z-40 transition-all duration-300">
    <div className="container mx-auto px-4">
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 dark:border-gray-700 p-4 flex items-center justify-between transition-all duration-300">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl shadow-md">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              HealthGuard AI
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium hidden md:block">Advanced Symptom Analysis</p>
          </div>
        </div>
        
        <nav className="flex items-center space-x-1 md:space-x-2">
          <a href="#" className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
            Home
          </a>
          <a href="#about" className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
            About
          </a>
          <button className="ml-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-md transition-all transform hover:scale-105 hidden md:block">
            Emergency Help
          </button>
        </nav>
      </div>
    </div>
  </header>
)

export default Header
