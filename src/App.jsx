import React, { useState, useEffect } from 'react'
import { useTaskStore, AITaskManager } from './store/taskStore'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'

export default function App() {
  const [activeTab, setActiveTab] = useState('overview')
  const [aiRunning, setAiRunning] = useState(false)
  const addInsight = useTaskStore(s => s.addInsight)
  
  // Auto-run AI background tasks every 10 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      setAiRunning(true)
      const insights = await AITaskManager.streamInsights()
      insights.forEach(i => addInsight(i))
      setAiRunning(false)
    }, 10000)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-dark-bg text-white">
      <Header aiRunning={aiRunning} />
      <div className="flex h-[calc(100vh-64px)]">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 overflow-auto bg-gradient-to-br from-dark-bg via-dark-bg to-dark-panel">
          <Dashboard activeTab={activeTab} />
        </main>
      </div>
    </div>
  )
}
