import React, { useState } from 'react'
import { useTaskStore } from '../store/taskStore'

const AIIcon = ({ animate }) => (
  <svg className={`w-5 h-5 text-primary ${animate ? 'animate-spin' : ''}`} fill="currentColor" viewBox="0 0 20 20">
    <circle cx="10" cy="10" r="8" opacity="0.1"/>
    <path d="M10 2a8 8 0 110 16 8 8 0 010-16z" opacity="0.3"/>
    <circle cx="10" cy="10" r="3" className={animate ? 'opacity-100' : 'opacity-60'}/>
  </svg>
)

export default function Header({ aiRunning, user, onLogout }) {
  const [searchVal, setSearchVal] = useState('')
  const [showProfile, setShowProfile] = useState(false)
  const insights = useTaskStore(s => s.aiInsights)
  
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-full mx-auto px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-bold text-lg">
            A
          </div>
          <div>
            <h1 className="text-2xl font-bold text-title-text">ARGUS</h1>
            <p className="text-xs text-grey">Enterprise Monitoring</p>
          </div>
        </div>
        
        <div className="flex-1 mx-12">
          <div className="relative">
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search metrics, alerts, assets..."
              className="w-full px-4 py-2.5 bg-light-bg border border-gray-300 rounded-lg text-content-text placeholder-grey focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all"
            />
            <span className="absolute right-3 top-3 text-grey text-lg">🔍</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-light-grey hover:bg-gray-300 transition-colors">
              <AIIcon animate={aiRunning} />
              <span className="text-sm font-medium text-title-text">AI Active</span>
            </div>
            {aiRunning && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg p-3 shadow-lg hidden group-hover:block z-50">
                <div className="text-xs text-grey mb-2">🔄 Running background AI analysis...</div>
                <div className="space-y-1">
                  {insights.slice(0, 3).map(i => (
                    <div key={i.id} className="text-xs text-content-text">✓ {i.title}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setShowProfile(!showProfile)}
              className="w-10 h-10 rounded-lg bg-light-grey hover:bg-gray-300 transition-colors flex items-center justify-center text-lg font-semibold text-title-text border border-gray-200 hover:border-gray-400"
            >
              👤
            </button>
            
            {showProfile && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                <div className="p-4 border-b border-gray-200">
                  <div className="text-sm font-semibold text-title-text">{user?.name}</div>
                  <div className="text-xs text-grey">{user?.email}</div>
                  <div className="text-xs text-primary font-medium mt-1">{user?.role}</div>
                </div>
                
                <div className="p-3 space-y-2 border-b border-gray-200">
                  <a href="#" className="block px-3 py-2 text-sm text-content-text hover:bg-light-grey rounded-lg transition-colors">
                    ⚙️ Account Settings
                  </a>
                  <a href="#" className="block px-3 py-2 text-sm text-content-text hover:bg-light-grey rounded-lg transition-colors">
                    📋 Activity Log
                  </a>
                  <a href="#" className="block px-3 py-2 text-sm text-content-text hover:bg-light-grey rounded-lg transition-colors">
                    ❓ Help & Support
                  </a>
                </div>
                
                <button
                  onClick={() => {
                    setShowProfile(false)
                    onLogout()
                  }}
                  className="w-full px-4 py-3 text-sm text-error hover:bg-red-50 font-medium transition-colors flex items-center justify-center gap-2"
                >
                  🚪 Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
