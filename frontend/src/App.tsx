import { useQuery } from '@apollo/client'
import { ME_QUERY } from '@/graphql/auth'
import { AuthPage } from '@/pages/AuthPage'
import { DashboardPage } from '@/pages/DashboardPage'

function App() {
  const { data, loading } = useQuery(ME_QUERY, {
    errorPolicy: 'all',
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
      </div>
    )
  }

  const isAuthenticated = !!data?.me

  return isAuthenticated ? <DashboardPage /> : <AuthPage />
}

export default App
