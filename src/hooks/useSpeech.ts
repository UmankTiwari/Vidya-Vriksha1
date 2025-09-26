import { useState, useEffect } from 'react'

type Language = 'english' | 'hindi'

export function useSpeech() {
  const [language, setLanguage] = useState<Language>('english')
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isSupported, setIsSupported] = useState(false)

  useEffect(() => {
    setIsSupported('speechSynthesis' in window)
  }, [])

  const speak = (text: string) => {
    if (!isSupported) return
    
    setIsSpeaking(true)
    
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.onend = () => setIsSpeaking(false)
    
    // Set voice based on language
    const voices = window.speechSynthesis.getVoices()
    const preferredVoice = voices.find(voice => {
      if (language === 'hindi') {
        return voice.lang.includes('hi') || voice.lang.includes('IN')
      }
      return voice.lang.includes('en')
    })
    
    if (preferredVoice) {
      utterance.voice = preferredVoice
    }
    
    window.speechSynthesis.speak(utterance)
  }

  const stop = () => {
    if (!isSupported) return
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }

  return {
    language,
    setLanguage,
    isSpeaking,
    isSupported,
    speak,
    stop,
  }
}
