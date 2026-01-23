import React, { useState } from 'react'

export default function SettingsTab() {
  const [settings, setSettings] = useState({
    notificationsEnabled: true,
    emailAlerts: true,
    aiAutoAnalysis: true,
    darkMode: true,
    autoRefresh: true,
  })

  const toggleSetting = (key) => {
    setSettings(s => ({ ...s, [key]: !s[key] }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings & Configuration</h1>
        <p className="text-gray-400">Customize ARGUS dashboard and AI preferences</p>
      </div>

      {/* General Settings */}
      <div className="bg-dark-panel border border-dark-border rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4">⚙️ General Settings</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-lg">
            <div>
              <div className="font-semibold">Dashboard Refresh Interval</div>
              <div className="text-xs text-gray-400 mt-1">Auto-refresh data frequency</div>
            </div>
            <select className="bg-dark-bg border border-dark-border rounded px-3 py-2 text-sm text-white">
              <option>5 seconds</option>
              <option selected>10 seconds</option>
              <option>30 seconds</option>
              <option>1 minute</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-lg">
            <div>
              <div className="font-semibold">Default Time Range</div>
              <div className="text-xs text-gray-400 mt-1">For analytics and historical data</div>
            </div>
            <select className="bg-dark-bg border border-dark-border rounded px-3 py-2 text-sm text-white">
              <option>Last Hour</option>
              <option selected>Last 24 Hours</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-lg">
            <div>
              <div className="font-semibold">Chart Type</div>
              <div className="text-xs text-gray-400 mt-1">Default visualization style</div>
            </div>
            <select className="bg-dark-bg border border-dark-border rounded px-3 py-2 text-sm text-white">
              <option selected>Line Chart</option>
              <option>Bar Chart</option>
              <option>Area Chart</option>
            </select>
          </div>
        </div>
      </div>

      {/* AI Settings */}
      <div className="bg-dark-panel border border-dark-border rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4">🤖 AI & Automation</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-lg">
            <div>
              <div className="font-semibold">AI Auto-Analysis</div>
              <div className="text-xs text-gray-400 mt-1">Enable automatic anomaly detection</div>
            </div>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" checked={settings.aiAutoAnalysis} onChange={() => toggleSetting('aiAutoAnalysis')} className="w-5 h-5" />
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-lg">
            <div>
              <div className="font-semibold">Predictive Alerts</div>
              <div className="text-xs text-gray-400 mt-1">ML-based prediction of issues</div>
            </div>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-lg">
            <div>
              <div className="font-semibold">Auto-Remediation</div>
              <div className="text-xs text-gray-400 mt-1">Allow AI to auto-fix detected issues</div>
            </div>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-5 h-5" />
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-lg">
            <div>
              <div className="font-semibold">AI Confidence Threshold</div>
              <div className="text-xs text-gray-400 mt-1">Minimum confidence for actions</div>
            </div>
            <select className="bg-dark-bg border border-dark-border rounded px-3 py-2 text-sm text-white">
              <option>70%</option>
              <option selected>80%</option>
              <option>90%</option>
              <option>95%</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-dark-panel border border-dark-border rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4">🔔 Notifications</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-lg">
            <div>
              <div className="font-semibold">Enable Notifications</div>
              <div className="text-xs text-gray-400 mt-1">Browser and email alerts</div>
            </div>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" checked={settings.notificationsEnabled} onChange={() => toggleSetting('notificationsEnabled')} className="w-5 h-5" />
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-lg">
            <div>
              <div className="font-semibold">Email Alerts</div>
              <div className="text-xs text-gray-400 mt-1">Critical incidents via email</div>
            </div>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" checked={settings.emailAlerts} onChange={() => toggleSetting('emailAlerts')} className="w-5 h-5" />
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-lg">
            <div>
              <div className="font-semibold">Alert Severity Level</div>
              <div className="text-xs text-gray-400 mt-1">Minimum severity to notify</div>
            </div>
            <select className="bg-dark-bg border border-dark-border rounded px-3 py-2 text-sm text-white">
              <option>All</option>
              <option>Warning</option>
              <option selected>Critical Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex gap-4">
        <button className="px-6 py-3 bg-accent-blue hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors">
          💾 Save Changes
        </button>
        <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition-colors">
          ↺ Reset to Defaults
        </button>
      </div>
    </div>
  )
}
