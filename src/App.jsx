import { useState, useEffect } from 'react'
import LoginPage from './pages/LoginPage'
import NexusDashboard from './pages/NexusDashboard'

function App() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('demoUser')
    return stored ? JSON.parse(stored) : null
  })

  // Persist user to localStorage
  const handleLogin = (userObj) => {
    setUser(userObj)
    localStorage.setItem('demoUser', JSON.stringify(userObj))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('demoUser')
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} />
  }

  return (
    <NexusDashboard user={user} onLogout={handleLogout} />
  )
}

export default App