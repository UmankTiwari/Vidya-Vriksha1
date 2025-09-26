import { useState, useEffect } from 'react'

type Language = 'english' | 'hindi'

export function AIVoiceToggle({ className }: { className?: string }) {
  const [language, setLanguage] = useState<Language>('english')
  const [isOnline, setIsOnline] = useState(true)
  const [isSpeaking, setIsSpeaking] = useState(false)

  useEffect(() => {
    // Check online status
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const toggleLanguage = () => {
    setLanguage(language === 'english' ? 'hindi' : 'english')
  }

  const speak = () => {
    if (!isOnline) {
      alert('Offline mode: Using simplified voice explanation')
      return
    }
    
    setIsSpeaking(true)
    
    // In a real app, we would use the Web Speech API or call a backend service
    const utterance = new SpeechSynthesisUtterance(
      language === 'english' 
        ? 'This is an English voice explanation.' 
        : 'यह एक हिंदी आवाज स्पष्टीकरण है।'
    )
    
    utterance.onend = () => setIsSpeaking(false)
    window.speechSynthesis.speak(utterance)
  }

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className="flex items-center">
        <span className="mr-2">Voice:</span>
        <button 
          onClick={toggleLanguage}
          className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
        >
          {language === 'english' ? 'English' : 'हिंदी'}
        </button>
      </div>
      
      <button 
        onClick={speak}
        disabled={isSpeaking}
        className="px-3 py-1 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50"
      >
        {isSpeaking ? 'Speaking...' : 'Explain'}
      </button>
      
      {!isOnline && (
        <span className="text-sm text-yellow-600">Offline Mode</span>
      )}
    </div>
  )
}
