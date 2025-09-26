import { motion } from 'framer-motion'

type Student = {
  id: string
  name: string
  score: number
  avatar: string
  progress: number
}

export function Leaderboard() {
  const students: Student[] = [
    { id: '1', name: 'Rahul Sharma', score: 950, avatar: '👨‍🎓', progress: 92 },
    { id: '2', name: 'Priya Patel', score: 890, avatar: '👩‍🎓', progress: 88 },
    { id: '3', name: 'Amit Singh', score: 870, avatar: '👨‍💼', progress: 85 },
    { id: '4', name: 'Neha Gupta', score: 820, avatar: '👩‍💼', progress: 80 },
    { id: '5', name: 'Vikram Joshi', score: 790, avatar: '👨‍🔬', progress: 75 },
  ]

  return (
    <div className="p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="text-2xl font-bold mb-6 text-primary">Leaderboard</h1>
        
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Rank</th>
                  <th className="text-left py-3 px-4">Student</th>
                  <th className="text-left py-3 px-4">Score</th>
                  <th className="text-left py-3 px-4">Progress</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <motion.tr 
                    key={student.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="py-3 px-4">
                      <span className={`inline-block w-6 h-6 rounded-full text-center ${index < 3 ? 'bg-primary text-white' : 'bg-gray-200'}`}>
                        {index + 1}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        <span className="text-xl mr-3">{student.avatar}</span>
                        <span>{student.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">{student.score}</td>
                    <td className="py-3 px-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${student.progress}%` }}
                        />
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
