import React from 'react'

const navItems = [
  { id: 'overview', label: 'Overview', icon: '📊', color: 'bg-blue-500/20 text-blue-400' },
  { id: 'alerts', label: 'Alerts & Incidents', icon: '🚨', color: 'bg-red-500/20 text-red-400' },
  { id: 'analytics', label: 'Analytics', icon: '📈', color: 'bg-green-500/20 text-green-400' },
  { id: 'assets', label: 'Assets', icon: '🖥️', color: 'bg-purple-500/20 text-purple-400' },
  { id: 'security', label: 'Security', icon: '🔒', color: 'bg-orange-500/20 text-orange-400' },
  { id: 'settings', label: 'Settings', icon: '⚙️', color: 'bg-gray-500/20 text-gray-400' },
]

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 bg-dark-panel border-r border-dark-border p-6 overflow-auto">
      <nav className="space-y-2">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeTab === item.id
                ? `${item.color} font-semibold border border-current`
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="mt-8 pt-6 border-t border-dark-border">
        <div className="text-xs text-gray-500 mb-3 font-semibold">AI FEATURES</div>
        <div className="space-y-2">
          <div className="px-3 py-2 rounded-lg bg-accent-blue/10 border border-accent-blue/30 cursor-pointer hover:border-accent-blue/60 transition-all">
            <div className="text-xs font-semibold text-accent-blue">🤖 Intelligent Alerts</div>
            <div className="text-xs text-gray-400">Anomaly detection</div>
          </div>
          <div className="px-3 py-2 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 cursor-pointer hover:border-accent-cyan/60 transition-all">
            <div className="text-xs font-semibold text-accent-cyan">📡 Predictive Analytics</div>
            <div className="text-xs text-gray-400">Forecast trends</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
