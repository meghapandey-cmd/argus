import React, { useState } from 'react'
import { useTaskStore } from '../store/taskStore'

const AIIcon = ({ animate }) => (
  <svg className={`w-5 h-5 ${animate ? 'animate-spin' : ''}`} fill="currentColor" viewBox="0 0 20 20">
    <circle cx="10" cy="10" r="8" opacity="0.1"/>
    <path d="M10 2a8 8 0 110 16 8 8 0 010-16z" opacity="0.3"/>
    <circle cx="10" cy="10" r="3" className={animate ? 'opacity-100' : 'opacity-60'}/>
  </svg>
)

export default function Header({ aiRunning }) {
  const [searchVal, setSearchVal] = useState('')
  const insights = useTaskStore(s => s.aiInsights)
  
  return (
    <header className="sticky top-0 z-40 bg-dark-panel border-b border-dark-border backdrop-blur-md bg-opacity-80">
      <div className="max-w-full mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-blue to-accent-cyan flex items-center justify-center">
            <span className="font-bold text-white">⚡</span>
          </div>
          <h1 className="text-2xl font-bold text-white">ARGUS</h1>
          <div className="ml-4 px-3 py-1 rounded-full bg-accent-blue/20 text-accent-blue text-xs font-semibold">
            AI-Powered Dashboard
          </div>
        </div>
        
        <div className="flex-1 mx-8">
          <div className="relative">
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search metrics, alerts, assets..."
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-white placeholder-gray-500 focus:border-accent-blue focus:outline-none transition-colors"
            />
            <span className="absolute right-3 top-2.5 text-gray-400">🔍</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-bg hover:bg-gray-800 transition-colors">
              <AIIcon animate={aiRunning} />
              <span className="text-sm font-medium">AI Active</span>
            </div>
            {/* AI Status Tooltip */}
            {aiRunning && (
              <div className="absolute right-0 mt-2 w-64 bg-dark-panel border border-dark-border rounded-lg p-3 shadow-xl hidden group-hover:block">
                <div className="text-xs text-gray-400 mb-2">🔄 Running background AI analysis...</div>
                <div className="space-y-1">
                  {insights.slice(0, 3).map(i => (
                    <div key={i.id} className="text-xs text-gray-300">✓ {i.title}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <button className="w-10 h-10 rounded-lg bg-dark-bg hover:bg-gray-800 transition-colors flex items-center justify-center text-xl">
            👤
          </button>
        </div>
      </div>
    </header>
  )
}
