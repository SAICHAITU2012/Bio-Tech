import React from 'react'
import { Github, Twitter, Mail, Heart } from 'lucide-react'

const Footer = () => (
  <footer className="mt-auto py-8 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
            © {new Date().getFullYear()} HealthGuard AI. All rights reserved.
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            For educational purposes only. In case of emergency, call your local emergency number.
          </p>
        </div>
        
        <div className="flex items-center space-x-6">
          <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-xs text-gray-400 flex items-center justify-center">
          Made with <Heart className="w-3 h-3 text-red-500 mx-1 fill-current" /> for better health
        </p>
      </div>
    </div>
  </footer>
)

export default Footer
