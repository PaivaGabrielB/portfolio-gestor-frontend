import { createBrowserRouter, Navigate } from 'react-router-dom'
import AppLayout from './components/Layout'
import ProjectsPage from './pages/Projects'
import ProjectDetailPage from './pages/ProjectDetail'
import ProjectFormPage from './pages/ProjectForm'
import DashboardPage from './pages/Dashboard'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/projetos" replace /> },
      { path: 'projetos', element: <ProjectsPage /> },
      { path: 'projetos/novo', element: <ProjectFormPage /> },
      { path: 'projetos/:id', element: <ProjectDetailPage /> },
      { path: 'projetos/:id/editar', element: <ProjectFormPage /> },
      { path: 'dashboard', element: <DashboardPage /> },
    ],
  },
])

export default router
