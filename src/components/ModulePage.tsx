import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Player } from '@lottiefiles/react-lottie-player'
import { ConfidenceGauge } from './ConfidenceGauge'
import { AIVoiceToggle } from './AIVoiceToggle'
import moduleData from '../data/module-crop.json'

type AnswerState = 'unanswered' | 'correct' | 'incorrect'

export function ModulePage() {
  const { moduleId } = useParams()
  const [currentStep, setCurrentStep] = useState(0)
  const [userAnswer, setUserAnswer] = useState('')
  const [answerState, setAnswerState] = useState<AnswerState>('unanswered')
  const [hintsUsed, setHintsUsed] = useState(0)
  const [startTime] = useState(Date.now())
  const [confidenceData, setConfidenceData] = useState<number[]>([])

  // In a real app, we would fetch module data based on moduleId
  const module = moduleData

  const checkAnswer = () => {
    const isCorrect = parseInt(userAnswer) === module.correctAnswer
    setAnswerState(isCorrect ? 'correct' : 'incorrect')
    
    if (isCorrect) {
      const timeTaken = (Date.now() - startTime) / 1000 // in seconds
      const hintsPenalty = hintsUsed * 0.1
      const confidenceScore = Math.max(0, 100 - (timeTaken * 2) - (hintsPenalty * 20))
      setConfidenceData([...confidenceData, confidenceScore])
    }
  }

  const showHint = () => {
    setHintsUsed(hintsUsed + 1)
    setCurrentStep(Math.min(currentStep + 1, module.steps.length - 1))
  }

  const resetProblem = () => {
    setUserAnswer('')
    setAnswerState('unanswered')
    setHintsUsed(0)
    setCurrentStep(0)
  }

  return (
    <div className="p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="text-2xl font-bold mb-2 text-primary">{module.title}</h1>
        <p className="mb-6">{module.problem}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Problem Steps</h2>
            
            <div className="space-y-3">
              {module.steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: index <= currentStep ? 1 : 0.5, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`p-3 rounded ${index <= currentStep ? 'bg-background' : 'bg-gray-100'}`}
                >
                  <p className="font-medium">{step.instruction}</p>
                  {index <= currentStep && (
                    <p className="text-sm text-gray-600 mt-1">{step.hint}</p>
                  )}
                </motion.div>
              ))}
            </div>
            
            <button 
              onClick={showHint}
              disabled={currentStep >= module.steps.length - 1}
              className="btn-secondary mt-4 disabled:opacity-50"
            >
              Show Hint ({hintsUsed}/{module.steps.length})
            </button>
          </div>
          
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Solution</h2>
            
            <div className="mb-4">
              <label className="block mb-2">Your Answer:</label>
              <input
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="w-full p-2 border rounded"
                disabled={answerState !== 'unanswered'}
              />
            </div>
            
            {answerState !== 'unanswered' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`p-3 rounded mb-4 ${answerState === 'correct' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
              >
                {answerState === 'correct' ? 'Correct! Well done!' : `Incorrect. The correct answer is ${module.correctAnswer}.`}
              </motion.div>
            )}
            
            <div className="flex space-x-3">
              <button 
                onClick={checkAnswer}
                disabled={answerState !== 'unanswered' || !userAnswer}
                className="btn-primary disabled:opacity-50"
              >
                Check Answer
              </button>
              
              {answerState !== 'unanswered' && (
                <button 
                  onClick={resetProblem}
                  className="btn-secondary"
                >
                  Try Again
                </button>
              )}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Water Cycle</h2>
            <Player
              src="https://assets1.lottiefiles.com/packages/lf20_sk5h1kfn.json"
              background="transparent"
              speed={1}
              style={{ height: '200px', width: '100%' }}
              loop
              autoplay
            />
          </div>
          
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Your Confidence</h2>
            <ConfidenceGauge data={confidenceData} />
            <AIVoiceToggle className="mt-4" />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
