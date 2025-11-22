import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import PharmacyLoginForm from './Components/login'
import AdminDashboardLayout from './Components/dashboard/main'
function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <PharmacyLoginForm />
    },
    {
      path: '/dashboard',
      element: <AdminDashboardLayout />
    }
  ])

  return (
  <RouterProvider router={router} />
  )
}

export default App
