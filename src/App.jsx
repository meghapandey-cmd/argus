import React, { useState, useEffect } from 'react'
import { useTaskStore, AITaskManager } from './store/taskStore'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import LoginPage from './components/LoginPage'

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('regulations')
  const [aiRunning, setAiRunning] = useState(false)
  const addInsight = useTaskStore(s => s.addInsight)

  // Check for existing session
  useEffect(() => {
    const savedUser = localStorage.getItem('argus_user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
        setIsAuthenticated(true)
      } catch (error) {
        localStorage.removeItem('argus_user')
      }
    }
  }, [])
  
  // Auto-run AI background tasks every 10 seconds
  useEffect(() => {
    if (!isAuthenticated) return

    const interval = setInterval(async () => {
      setAiRunning(true)
      const insights = await AITaskManager.streamInsights()
      insights.forEach(i => addInsight(i))
      setAiRunning(false)
    }, 10000)
    
    return () => clearInterval(interval)
  }, [isAuthenticated])

  const handleLogin = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('argus_user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    setIsAuthenticated(false)
    setActiveTab('obligations')
    localStorage.removeItem('argus_user')
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-light-bg text-content-text">
      <Header aiRunning={aiRunning} user={user} onLogout={handleLogout} />
      <div className="flex h-[calc(100vh-64px)]">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 overflow-auto bg-light-bg">
          <Dashboard activeTab={activeTab} user={user} />
        </main>
      </div>
    </div>
  )
}
