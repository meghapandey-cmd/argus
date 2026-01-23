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
    <header className="sticky top-0 z-40 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700 shadow-2xl">
      <div className="max-w-full mx-auto px-8 py-3.5 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-4 min-w-fit">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
              A
            </div>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-2xl font-black text-white tracking-tight">ARGUS</h1>
            <p className="text-xs text-slate-400 font-medium">Enterprise Compliance</p>
          </div>
        </div>
        
        {/* Search Section */}
        <div className="flex-1 mx-8">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-blue-500/20 rounded-lg blur opacity-0 group-focus-within:opacity-100 transition duration-300"></div>
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search regulations, assets, alerts..."
              className="relative w-full px-4 py-2.5 pl-10 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all"
            />
            <span className="absolute left-3.5 top-3 text-slate-400 text-lg">🔍</span>
          </div>
        </div>
        
        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* AI Status */}
          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500/20 to-blue-500/20 border border-indigo-500/30 hover:border-indigo-500/60 transition-all group-hover:shadow-lg group-hover:shadow-indigo-500/20">
              <AIIcon animate={aiRunning} />
              <span className="text-sm font-semibold text-indigo-300">
                {aiRunning ? '🟢 Active' : '⚫ Idle'}
              </span>
            </div>
            {aiRunning && (
              <div className="absolute right-0 mt-3 w-72 bg-slate-800 border border-slate-700 rounded-xl p-4 shadow-2xl hidden group-hover:block z-50 backdrop-blur-sm bg-opacity-95">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  <span className="text-xs font-semibold text-slate-300">🔄 Running background AI analysis</span>
                </div>
                <div className="space-y-2">
                  {insights.slice(0, 3).map(i => (
                    <div key={i.id} className="text-xs text-slate-400 flex items-center gap-2 p-2 bg-slate-700/30 rounded-lg">
                      <span className="text-emerald-400">✓</span>
                      <span>{i.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Notifications (Optional - Placeholder) */}
          <button className="relative p-2.5 rounded-lg bg-slate-700/50 hover:bg-slate-700 border border-slate-600 hover:border-slate-500 transition-all text-slate-400 hover:text-slate-300 group">
            <span className="text-lg">🔔</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            <div className="absolute right-0 mt-3 w-64 bg-slate-800 border border-slate-700 rounded-xl p-3 shadow-2xl hidden group-hover:block z-50 text-xs text-slate-400">
              No new notifications
            </div>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-slate-700 to-slate-800 border border-slate-600 hover:border-indigo-500/60 hover:shadow-lg hover:shadow-indigo-500/20 transition-all group"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold shadow-lg">
                {user?.name?.charAt(0) || '👤'}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold text-slate-200">{user?.name || 'User'}</div>
                <div className="text-xs text-slate-500">{user?.role || 'Analyst'}</div>
              </div>
              <span className={`text-xs text-slate-400 transition-transform ${showProfile ? 'rotate-180' : ''}`}>⌄</span>
            </button>
            
            {showProfile && (
              <div className="absolute right-0 mt-3 w-72 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden backdrop-blur-sm bg-opacity-95 animate-in fade-in slide-in-from-top-2 duration-200">
                {/* Profile Header */}
                <div className="bg-gradient-to-r from-indigo-600/20 to-blue-600/20 border-b border-slate-700 p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg">
                      {user?.name?.charAt(0) || '👤'}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-100">{user?.name}</div>
                      <div className="text-xs text-slate-400">{user?.email}</div>
                      <div className="text-xs font-semibold text-indigo-400 mt-1 inline-block px-2 py-0.5 bg-indigo-500/20 rounded">
                        {user?.role}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Menu Items */}
                <div className="p-2 space-y-1 border-b border-slate-700">
                  <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                    <span>⚙️</span>
                    <span>Account Settings</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                    <span>📋</span>
                    <span>Activity Log</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                    <span>❓</span>
                    <span>Help & Support</span>
                  </a>
                </div>
                
                {/* Sign Out */}
                <button
                  onClick={() => {
                    setShowProfile(false)
                    onLogout()
                  }}
                  className="w-full px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 font-semibold transition-all flex items-center justify-center gap-2 border-t border-slate-700"
                >
                  <span>🚪</span>
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
