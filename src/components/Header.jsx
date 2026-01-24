import React, { useState } from 'react'
import { useTaskStore } from '../store/taskStore'

export default function Header({ user, onLogout }) {
  const [showProfile, setShowProfile] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const insights = useTaskStore(s => s.aiInsights)
  
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-full mx-auto px-8 py-4 flex items-center justify-end gap-6">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications)
              setShowProfile(false)
            }}
            className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Notifications"
          >
            <span className="text-2xl">🔔</span>
            {insights.length > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {insights.length > 9 ? '9+' : insights.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-xl z-50">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-sm font-bold text-title-text">Notifications</h3>
              </div>
              
              {insights.length > 0 ? (
                <div className="max-h-96 overflow-auto">
                  {insights.slice(0, 5).map((insight, i) => (
                    <div key={i} className="px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors last:border-b-0">
                      <div className="text-xs font-semibold text-title-text">{insight.title}</div>
                      <div className="text-xs text-grey mt-1">{insight.message || 'New insight generated'}</div>
                      <div className="text-xs text-primary mt-2">Just now</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="px-4 py-6 text-center text-grey text-sm">
                  No new notifications
                </div>
              )}
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfile(!showProfile)
              setShowNotifications(false)
            }}
            className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all flex items-center justify-center text-white font-bold text-lg border border-blue-600 hover:border-blue-700"
            title="Profile"
          >
            {user?.name?.charAt(0).toUpperCase() || '👤'}
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-xl z-50">
              {/* User Info */}
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                    {user?.name?.charAt(0).toUpperCase() || '👤'}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-title-text">{user?.name}</div>
                    <div className="text-xs text-grey">{user?.email}</div>
                    {user?.role && <div className="text-xs text-primary font-medium mt-1">{user?.role}</div>}
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="p-3 space-y-2 border-b border-gray-200">
                <button className="w-full px-3 py-2 text-sm text-content-text hover:bg-light-grey rounded-lg transition-colors text-left">
                  ⚙️ Account Settings
                </button>
                <button className="w-full px-3 py-2 text-sm text-content-text hover:bg-light-grey rounded-lg transition-colors text-left">
                  📋 Activity Log
                </button>
                <button className="w-full px-3 py-2 text-sm text-content-text hover:bg-light-grey rounded-lg transition-colors text-left">
                  ❓ Help & Support
                </button>
              </div>

              {/* Logout */}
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
    </header>
  )
}
