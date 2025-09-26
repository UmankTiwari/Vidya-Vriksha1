import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import { motion } from 'framer-motion'

ChartJS.register(ArcElement, Tooltip, Legend)

export function ConfidenceGauge({ data }: { data: number[] }) {
  const latestScore = data.length > 0 ? data[data.length - 1] : 0
  
  const chartData = {
    labels: ['Confidence', 'Remaining'],
    datasets: [
      {
        data: [latestScore, 100 - latestScore],
        backgroundColor: [
          latestScore > 70 ? '#22c55e' : latestScore > 40 ? '#facc15' : '#ef4444',
          '#f1f5f9',
        ],
        borderWidth: 0,
      },
    ],
  }
  
  const options = {
    cutout: '70%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: false,
      },
    },
  }

  return (
    <div className="relative">
      <Doughnut data={chartData} options={options} />
      
      <motion.div 
        className="absolute inset-0 flex items-center justify-center"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <span className="text-3xl font-bold">{latestScore}</span>
          <span className="block text-sm">Confidence</span>
        </div>
      </motion.div>
      
      {data.length > 0 && (
        <div className="mt-2 text-sm text-center">
          {latestScore > 70 ? 'Great job!' : latestScore > 40 ? 'Keep practicing!' : 'Review the material'}
        </div>
      )}
    </div>
  )
}
