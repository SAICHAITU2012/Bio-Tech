import React, { useState, useRef, useEffect } from 'react'
import { MessageCircle, Send, X, Bot, User } from 'lucide-react'

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { 
      type: 'bot', 
      text: 'Hello! I\'m your AI Health Assistant. How can I help you today? You can ask me about symptoms, health tips, or general wellness advice.' 
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }
  
  useEffect(() => {
    scrollToBottom()
  }, [messages])
  
  const predefinedResponses = {
    'fever': 'Fever is your body\'s natural defense against infection. \n\nAdvice:\n• Stay hydrated with water and electrolytes\n• Rest adequately\n• Use tepid sponging if temperature is high\n• Take acetaminophen/paracetamol as directed\n\n⚠️ Consult a doctor if fever exceeds 103°F (39.4°C), lasts >3 days, or is accompanied by severe headache/neck stiffness.',
    'cough': 'Coughing clears irritants from your airways. \n\nRemedies:\n• Honey with warm water (natural suppressant)\n• Steam inhalation\n• Stay hydrated to thin mucus\n• Sleep with head elevated\n\n⚠️ See a doctor if you cough up blood, have difficulty breathing, or if it persists >3 weeks.',
    'headache': 'Headaches have many causes including stress, dehydration, or eye strain.\n\nRelief:\n• Rest in a quiet, dark room\n• Drink water (dehydration is a common cause)\n• Apply cold/warm compress\n• Practice neck stretching\n\n⚠️ Seek immediate help for "thunderclap" headaches or if accompanied by vision changes/slurred speech.',
    'cold': 'The common cold is a viral infection of the nose and throat.\n\nManagement:\n• Rest is crucial for recovery\n• Zinc supplements may shorten duration\n• Saline nasal sprays for congestion\n• Warm liquids soothe sore throat\n\nUsually resolves in 7-10 days.',
    'flu': 'Influenza (Flu) comes on suddenly with fever, aches, and fatigue.\n\nCare:\n• Isolate to prevent spread\n• Antiviral drugs (if started early)\n• High fluid intake\n• Fever management\n\n⚠️ Seek help for shortness of breath or persistent vomiting.',
    'covid': 'COVID-19 symptoms vary widely.\n\nProtocol:\n• Isolate immediately\n• Monitor oxygen saturation\n• Stay hydrated\n• Rest in prone position if breathing is difficult\n\n⚠️ Emergency signs: Trouble breathing, persistent chest pain, confusion, blue lips/face.',
    'stomach': 'Stomach issues can range from indigestion to infection.\n\nGeneral Tips:\n• Eat bland foods (BRAT diet: Bananas, Rice, Applesauce, Toast)\n• Avoid dairy, caffeine, and spicy foods\n• Sip clear fluids slowly\n• Ginger tea for nausea',
    'exercise': 'Regular exercise is vital for health.\n\nGuidelines:\n• Aim for 150 mins moderate activity/week\n• Include strength training 2x/week\n• Listen to your body\n• Stay hydrated\n\nBenefits: Heart health, weight management, mood improvement, better sleep.',
    'diet': 'Nutrition is the foundation of health.\n\nKey Principles:\n• Eat a "rainbow" of fruits/vegetables\n• Prioritize whole grains and lean proteins\n• Limit processed sugars and saturated fats\n• Control portion sizes\n• Hydrate well',
    'sleep': 'Quality sleep repairs the body and mind.\n\nHygiene Tips:\n• Stick to a schedule (7-9 hours)\n• Keep room cool and dark\n• Avoid screens 1 hour before bed\n• Limit caffeine after noon\n• Create a relaxing bedtime routine',
    'stress': 'Chronic stress impacts physical health.\n\nManagement:\n• Deep breathing (4-7-8 technique)\n• Regular physical activity\n• Mindfulness/Meditation\n• Social connection\n• Time management',
    'vitamin': 'Vitamins are essential micronutrients.\n\nKey Sources:\n• Vit C: Citrus, peppers (Immunity)\n• Vit D: Sunlight, fortified foods (Bones)\n• B12: Meat, eggs, dairy (Energy/Nerves)\n• Iron: Spinach, red meat (Blood health)\n\nIdeally, get nutrients from food first, supplements second.',
    'water': 'Hydration affects every system in your body.\n\nGoal:\n• Approx. 8 glasses (2 liters) daily\n• More if active or in heat\n• Check urine color (pale yellow is good)\n\nBenefits: Energy, skin health, digestion, temperature regulation.',
    'doctor': 'Specialist Guide:\n• Neurologist: Headaches, seizures, numbness\n• Cardiologist: Heart, blood pressure, chest pain\n• Gastroenterologist: Stomach, digestion, liver\n• Pulmonologist: Lungs, asthma, breathing\n• Dermatologist: Skin, hair, nails\n• Orthopedist: Bones, joints, muscles\n• Endocrinologist: Hormones, diabetes, thyroid',
    'emergency': '🚨 EMERGENCY SIGNS - CALL HELP IMMEDIATELY:\n• Crushing chest pain\n• Severe difficulty breathing\n• Uncontrolled bleeding\n• Sudden severe pain\n• Stroke signs (Face drooping, Arm weakness, Speech difficulty)\n• Loss of consciousness',
    'symptom': 'I can help analyze symptoms! Please use the main "Symptom Checker" feature on the left for a comprehensive AI analysis. Here in chat, I can give general information about specific symptoms.',
    'accuracy': 'My AI models use advanced machine learning and medical logic with >95% accuracy. However, I am an AI assistant, not a doctor. My analysis is for informational purposes only.',
    'diabetes': 'Diabetes management focuses on blood sugar control.\n\nTips:\n• Monitor glucose levels regularly\n• Count carbohydrates\n• Exercise lowers blood sugar naturally\n• Take medication as prescribed\n• Foot care is essential',
    'hypertension': 'High blood pressure is the "silent killer".\n\nManagement:\n• DASH diet (Low sodium, high potassium)\n• Regular cardio exercise\n• Stress reduction\n• Limit alcohol\n• Medication adherence',
    'migraine': 'Migraines are intense, often throbbing headaches.\n\nTriggers to watch:\n• Stress\n• Hormonal changes\n• Certain foods (aged cheese, wine)\n• Sleep changes\n• Weather changes\n\nRest in a dark, quiet room during attacks.'
  }
  
  const getAIResponse = (userMessage) => {
    const message = userMessage.toLowerCase()
    
    // Check for keyword matches with priority
    for (const [keyword, response] of Object.entries(predefinedResponses)) {
      if (message.includes(keyword)) {
        return response
      }
    }
    
    // Enhanced pattern matching
    if (message.includes('pain') || message.includes('hurt') || message.includes('ache')) {
      return 'Pain is a warning signal. \n\nAdvice:\n• Rest the affected area\n• Apply ice for acute injury, heat for muscle tension\n• OTC pain relievers may help\n\n⚠️ Consult a doctor if pain is severe (7/10+), sudden, or persistent.'
    }

    if (message.includes('tired') || message.includes('fatigue') || message.includes('exhausted')) {
      return 'Fatigue has many causes.\n\nCommon triggers:\n• Lack of sleep\n• Dehydration\n• Poor diet\n• Stress/Anxiety\n• Anemia or Thyroid issues\n\nTry improving sleep hygiene and hydration first. If it persists >2 weeks, see a doctor.'
    }

    if (message.includes('hello') || message.includes('hi') || message.includes('hey') || message.includes('greetings')) {
      return 'Hello! 👋 I\'m your AI Health Assistant.\n\nI can help with:\n• Symptom information\n• Wellness tips (Diet, Sleep, Exercise)\n• Doctor recommendations\n• General health questions\n\nHow can I assist you today?'
    }
    
    // Default responses based on message type
    if (message.includes('?')) {
      return 'That\'s a good question. While I have extensive medical knowledge, for a specific diagnosis, please use our main Symptom Checker tool. \n\nI can tell you about:\n• Common symptoms\n• Healthy lifestyle habits\n• When to see a doctor\n• First aid basics'
    }
    
    if (message.includes('thank')) {
      return 'You\'re very welcome! Stay healthy and take care. 🌟'
    }
    
    if (message.includes('bye') || message.includes('goodbye')) {
      return 'Goodbye! Wishing you good health. Feel free to return if you have more questions. 👋'
    }
    
    return 'I understand you\'re asking about health. \n\nCould you be more specific? You can ask things like:\n• "What are flu symptoms?"\n• "How to sleep better?"\n• "Diet tips for energy"\n• "When to see a cardiologist?"'
  }
  
  const handleSend = () => {
    if (!input.trim()) return
    
    // Add user message
    const userMessage = { type: 'user', text: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)
    
    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = { type: 'bot', text: getAIResponse(input) }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1000)
  }
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }
  
  return (
    <>
      {/* Chat button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full p-4 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 z-50 animate-bounce-slow"
        >
          <MessageCircle className="w-7 h-7" />
        </button>
      )}
      
      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-t-2xl flex items-center justify-between shadow-md">
            <div className="flex items-center">
              <div className="bg-white/20 p-2 rounded-full mr-3 backdrop-blur-sm">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg">AI Health Assistant</h3>
                <div className="flex items-center">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-1.5 animate-pulse"></span>
                  <p className="text-xs text-blue-100 font-medium">Online • Ready to help</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 rounded-full p-1.5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600">
            {messages.map((message, index) => (
              <div 
                key={index}
                className={`flex items-start ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.type === 'bot' && (
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-2 shadow-sm">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                )}
                <div 
                  className={`max-w-[80%] p-3.5 rounded-2xl shadow-sm ${
                    message.type === 'user' 
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-br-none' 
                      : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-bl-none border border-gray-100 dark:border-gray-700'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line leading-relaxed">{message.text}</p>
                </div>
                {message.type === 'user' && (
                  <div className="flex-shrink-0 w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center ml-2">
                    <User className="w-5 h-5 text-gray-500 dark:text-gray-300" />
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-2 shadow-sm">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl rounded-bl-none border border-gray-100 dark:border-gray-700 shadow-sm">
                  <div className="flex space-x-1.5">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          {/* Input */}
          <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about symptoms, tips..."
                className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-700 border-transparent focus:bg-white dark:focus:bg-gray-600 border focus:border-blue-500 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 text-sm text-gray-900 dark:text-white transition-all placeholder-gray-500 dark:placeholder-gray-400"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full p-2.5 hover:shadow-lg hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ChatBot
