import React, { useState, useEffect, useRef } from 'react'
import { useTaskStore, AITaskManager } from '../store/taskStore'
import RegulationIntegrationTab from './tabs/RegulationIntegrationTab'
import ObligationReviewTab from './tabs/ObligationReviewTab'
import MappingEditorTab from './tabs/MappingEditorTab'
import ExecutionsTab from './tabs/ExecutionsTab'
import ResultsTab from './tabs/ResultsTab'
import AuditExportTab from './tabs/AuditExportTab'

// Tab titles mapping
const tabTitles = {
  regulations: 'Regulations',
  obligations: 'Obligation Review',
  mappings: 'Mapping Editor',
  executions: 'Execution & Job History',
  results: 'Results & Exceptions',
  audit: 'Audit Export',
}

// Line icon SVGs
const BellIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
)

const SettingsIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const LogoutIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
)

const tabs = {
  regulations: RegulationIntegrationTab,
  obligations: ObligationReviewTab,
  mappings: MappingEditorTab,
  executions: ExecutionsTab,
  results: ResultsTab,
  audit: AuditExportTab,
}

const KeyMetrics = ({ user }) => (
  <div className="mb-8">
    <h2 className="text-xl font-bold text-title-text mb-4">Welcome, {user?.name}! 👋</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { label: 'System Health', value: '98.2%', trend: '+2.1%', icon: '💚', color: 'success' },
        { label: 'Active Alerts', value: '12', trend: '-3', icon: '🚨', color: 'warning' },
        { label: 'Compliance Score', value: '94%', trend: '+1.5%', icon: '✅', color: 'success' },
        { label: 'Infrastructure Assets', value: '247', trend: '+5', icon: '📦', color: 'primary' },
      ].map((metric, i) => (
        <div key={i} className="bg-white rounded-lg p-5 border border-gray-200 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-3xl">{metric.icon}</span>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
              metric.color === 'success' ? 'bg-green-100 text-green-700' :
              metric.color === 'warning' ? 'bg-yellow-100 text-yellow-700' :
              'bg-blue-100 text-blue-700'
            }`}>
              {metric.trend}
            </span>
          </div>
          <div className="text-sm text-grey mb-1">{metric.label}</div>
          <div className="text-3xl font-bold text-title-text">{metric.value}</div>
        </div>
      ))}
    </div>
  </div>
)

export default function Dashboard({ activeTab, user, onLogout }) {
  const [showProfile, setShowProfile] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const insights = useTaskStore(s => s.aiInsights)
  const profileRef = useRef(null)
  const notificationsRef = useRef(null)

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false)
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setShowNotifications(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const Component = tabs[activeTab] || RegulationIntegrationTab
  const [taskData, setTaskData] = useState(null)
  
  useEffect(() => {
    // Trigger AI task based on active tab
    if (activeTab === 'alerts') {
      AITaskManager.processTask('anomaly_detection', { metric: 'CPU Usage' }).then(r => setTaskData(r))
    }
  }, [activeTab])
  
  return (
    <div className="flex flex-col h-full">
      {/* Top Header with Title and Controls */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">{tabTitles[activeTab]}</h1>
          
          <div className="flex items-center gap-2">
            {/* Notifications */}
            <div className="relative" ref={notificationsRef}>
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications)
                  setShowProfile(false)
                }}
                className="relative p-2 hover:bg-slate-100 rounded-lg transition-all duration-200 group"
                title="Notifications"
              >
                <BellIcon className="w-6 h-6 text-slate-700 group-hover:text-slate-900" />
                {insights.length > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg">
                    {insights.length > 9 ? '9+' : insights.length}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-lg shadow-xl z-50">
                  <div className="p-3 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50 rounded-t-lg">
                    <h3 className="text-xs font-bold text-slate-900">Notifications</h3>
                  </div>
                  
                  {insights.length > 0 ? (
                    <div className="max-h-96 overflow-auto">
                      {insights.slice(0, 5).map((insight, i) => (
                        <div key={i} className="px-4 py-2 border-b border-slate-100 hover:bg-slate-50 transition-colors last:border-b-0">
                          <div className="text-xs font-semibold text-slate-900">{insight.title}</div>
                          <div className="text-xs text-slate-600 mt-1">{insight.message || 'New insight generated'}</div>
                          <div className="text-xs text-blue-600 mt-2 font-medium">Just now</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="px-4 py-4 text-center text-slate-500 text-xs">
                      No new notifications
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="h-6 w-px bg-slate-200"></div>

            {/* Profile */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => {
                  setShowProfile(!showProfile)
                  setShowNotifications(false)
                }}
                className="flex items-center gap-2 px-2 py-2 hover:bg-slate-100 rounded-lg transition-all duration-200 group"
                title="Profile"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:shadow-lg transition-shadow">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="hidden sm:block text-right">
                  <div className="text-xs font-bold text-slate-900">{user?.name || 'User'}</div>
                  <div className="text-xs text-slate-500">{user?.role || 'Admin'}</div>
                </div>
              </button>

              {showProfile && (
                <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-lg shadow-xl z-50 overflow-hidden">
                  {/* User Info Header */}
                  <div className="p-4 bg-gradient-to-r from-blue-500 to-blue-600">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center text-blue-600 font-bold text-lg shadow-md">
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">{user?.name || 'User'}</div>
                        <div className="text-xs text-blue-100">{user?.email || 'user@example.com'}</div>
                        {user?.role && <div className="text-xs text-blue-200 font-semibold mt-0.5">{user?.role}</div>}
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="p-2 space-y-0.5 border-b border-slate-200">
                    <button className="w-full px-3 py-2 text-xs text-slate-700 hover:bg-slate-100 rounded transition-colors text-left font-medium flex items-center gap-2">
                      <SettingsIcon className="w-4 h-4 text-slate-500" />
                      Account Settings
                    </button>
                    <button className="w-full px-3 py-2 text-xs text-slate-700 hover:bg-slate-100 rounded transition-colors text-left font-medium flex items-center gap-2">
                      <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Activity Log
                    </button>
                    <button className="w-full px-3 py-2 text-xs text-slate-700 hover:bg-slate-100 rounded transition-colors text-left font-medium flex items-center gap-2">
                      <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Help & Support
                    </button>
                  </div>

                  {/* Logout */}
                  <button
                    onClick={() => {
                      setShowProfile(false)
                      onLogout()
                    }}
                    className="w-full px-3 py-2 text-xs text-red-600 hover:bg-red-50 font-bold transition-colors flex items-center justify-center gap-2"
                  >
                    <LogoutIcon className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-8 bg-light-bg">
        <Component taskData={taskData} />
      </div>
    </div>
  )
}
