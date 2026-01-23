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
        <h1 className="text-3xl font-bold text-title-text mb-2">Settings & Configuration</h1>
        <p className="text-content-text">Customize ARGUS dashboard and AI preferences</p>
      </div>

      {/* General Settings */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-lg font-bold text-title-text mb-4">⚙️ General Settings</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <div>
              <div className="font-semibold text-title-text">Dashboard Refresh Interval</div>
              <div className="text-xs text-content-text mt-1">Auto-refresh data frequency</div>
            </div>
            <select className="bg-white border border-gray-200 rounded px-3 py-2 text-sm text-title-text">
              <option>5 seconds</option>
              <option selected>10 seconds</option>
              <option>30 seconds</option>
              <option>1 minute</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <div>
              <div className="font-semibold text-title-text">Default Time Range</div>
              <div className="text-xs text-content-text mt-1">For analytics and historical data</div>
            </div>
            <select className="bg-white border border-gray-200 rounded px-3 py-2 text-sm text-title-text">
              <option>Last Hour</option>
              <option selected>Last 24 Hours</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <div>
              <div className="font-semibold text-title-text">Chart Type</div>
              <div className="text-xs text-content-text mt-1">Default visualization style</div>
            </div>
            <select className="bg-white border border-gray-200 rounded px-3 py-2 text-sm text-title-text">
              <option selected>Line Chart</option>
              <option>Bar Chart</option>
              <option>Area Chart</option>
            </select>
          </div>
        </div>
      </div>

      {/* AI Settings */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-lg font-bold text-title-text mb-4">🤖 AI & Automation</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <div>
              <div className="font-semibold text-title-text">AI Auto-Analysis</div>
              <div className="text-xs text-content-text mt-1">Enable automatic anomaly detection</div>
            </div>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" checked={settings.aiAutoAnalysis} onChange={() => toggleSetting('aiAutoAnalysis')} className="w-5 h-5 accent-primary" />
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <div>
              <div className="font-semibold text-title-text">Predictive Alerts</div>
              <div className="text-xs text-content-text mt-1">ML-based prediction of issues</div>
            </div>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-primary" />
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <div>
              <div className="font-semibold text-title-text">Auto-Remediation</div>
              <div className="text-xs text-content-text mt-1">Allow AI to auto-fix detected issues</div>
            </div>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-5 h-5 accent-primary" />
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <div>
              <div className="font-semibold text-title-text">AI Confidence Threshold</div>
              <div className="text-xs text-content-text mt-1">Minimum confidence for actions</div>
            </div>
            <select className="bg-white border border-gray-200 rounded px-3 py-2 text-sm text-title-text">
              <option>70%</option>
              <option selected>80%</option>
              <option>90%</option>
              <option>95%</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-lg font-bold text-title-text mb-4">🔔 Notifications</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <div>
              <div className="font-semibold text-title-text">Enable Notifications</div>
              <div className="text-xs text-content-text mt-1">Browser and email alerts</div>
            </div>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" checked={settings.notificationsEnabled} onChange={() => toggleSetting('notificationsEnabled')} className="w-5 h-5 accent-primary" />
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <div>
              <div className="font-semibold text-title-text">Email Alerts</div>
              <div className="text-xs text-content-text mt-1">Critical incidents via email</div>
            </div>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" checked={settings.emailAlerts} onChange={() => toggleSetting('emailAlerts')} className="w-5 h-5 accent-primary" />
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <div>
              <div className="font-semibold text-title-text">Alert Severity Level</div>
              <div className="text-xs text-content-text mt-1">Minimum severity to notify</div>
            </div>
            <select className="bg-white border border-gray-200 rounded px-3 py-2 text-sm text-title-text">
              <option>All</option>
              <option>Warning</option>
              <option selected>Critical Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex gap-4">
        <button className="px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition-colors">
          💾 Save Changes
        </button>
        <button className="px-6 py-3 bg-grey hover:bg-dark-10 text-white font-semibold rounded-lg transition-colors">
          ↺ Reset to Defaults
        </button>
      </div>
    </div>
  )
}
