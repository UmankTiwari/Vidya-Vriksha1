import { motion } from 'framer-motion'

type Streak = {
  date: string
  completed: boolean
}

export function ProgressBar() {
  // Generate a 7-day streak
  const streak: Streak[] = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    return {
      date: date.toLocaleDateString('en-US', { weekday: 'short' }),
      completed: i < 4, // Example: last 4 days completed
    }
  })

  return (
    <div className="card p-4">
      <h2 className="text-lg font-semibold mb-3">Daily Streak</h2>
      
      <div className="flex justify-between items-end">
        {streak.map((day, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="flex flex-col items-center"
          >
            <div 
              className={`w-8 h-8 rounded-full flex items-center justify-center ${day.completed ? 'bg-primary text-white' : 'bg-gray-200'}`}
            >
              {day.completed ? '✓' : ''}
            </div>
            <span className="text-xs mt-1">{day.date}</span>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-4">
        <div className="flex justify-between mb-1">
          <span className="text-sm">Overall Progress</span>
          <span className="text-sm">65%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div 
            className="bg-primary h-2 rounded-full" 
            initial={{ width: 0 }}
            animate={{ width: '65%' }}
            transition={{ duration: 1 }}
          />
        </div>
      </div>
    </div>
  )
}
