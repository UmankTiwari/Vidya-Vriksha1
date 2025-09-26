import { createBrowserRouter } from 'react-router-dom'
import { KnowledgeTree } from '../components/KnowledgeTree'
import { ModulePage } from '../components/ModulePage'
import { Leaderboard } from '../components/Leaderboard'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <KnowledgeTree />,
  },
  {
    path: '/module/:moduleId',
    element: <ModulePage />,
  },
  {
    path: '/leaderboard',
    element: <Leaderboard />,
  },
])
