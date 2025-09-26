import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

type Subject = {
  id: string
  title: string
  progress: number
  modules: Module[]
}

type Module = {
  id: string
  title: string
  progress: number
  badge?: string
}

export function KnowledgeTree() {
  const [subjects] = useState<Subject[]>([
    {
      id: 'agriculture',
      title: 'Agriculture',
      progress: 75,
      modules: [
        { id: 'crop-yield', title: 'Crop Yield', progress: 100, badge: 'gold' },
        { id: 'soil-ph', title: 'Soil pH', progress: 50, badge: 'silver' },
        { id: 'irrigation', title: 'Irrigation', progress: 25 },
      ],
    },
    {
      id: 'math',
      title: 'Mathematics',
      progress: 40,
      modules: [
        { id: 'percentages', title: 'Percentages', progress: 80 },
        { id: 'geometry', title: 'Geometry', progress: 20 },
      ],
    },
  ])

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-primary">Vidya Vriksha</h1>
      
      <div className="space-y-8">
        {subjects.map((subject) => (
          <motion.div 
            key={subject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="card"
          >
            <h2 className="text-xl font-semibold mb-4">{subject.title}</h2>
            
            <div className="mb-2">
              <div className="flex justify-between mb-1">
                <span className="text-sm">Progress</span>
                <span className="text-sm">{subject.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <motion.div 
                  className="bg-primary h-2.5 rounded-full" 
                  initial={{ width: 0 }}
                  animate={{ width: `${subject.progress}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
            
            <div className="mt-4 space-y-3">
              {subject.modules.map((module) => (
                <motion.div
                  key={module.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="border rounded-lg p-3 flex justify-between items-center"
                >
                  <Link 
                    to={`/module/${module.id}`} 
                    className="flex-1"
                  >
                    {module.title}
                  </Link>
                  
                  <div className="flex items-center space-x-2">
                    {module.badge && (
                      <span className={`inline-block w-4 h-4 rounded-full ${module.badge === 'gold' ? 'bg-yellow-500' : 'bg-gray-400'}`} />
                    )}
                    <span className="text-sm">{module.progress}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
