import React, { useState } from 'react'

const navItems = [
  // Compliance Section - Regulations first
  { id: 'regulations', label: 'Regulations', icon: '📋', bgColor: 'bg-indigo-50', textColor: 'text-indigo-600', borderColor: 'border-indigo-600' },
  { id: 'obligations', label: 'Obligation Review', icon: '✅', bgColor: 'bg-cyan-50', textColor: 'text-cyan-600', borderColor: 'border-cyan-600' },
  { id: 'mappings', label: 'Mapping Editor', icon: '🔗', bgColor: 'bg-emerald-50', textColor: 'text-emerald-600', borderColor: 'border-emerald-600' },
  { id: 'executions', label: 'Execution & Job History', icon: '▶️', bgColor: 'bg-rose-50', textColor: 'text-rose-600', borderColor: 'border-rose-600' },
  { id: 'results', label: 'Results & Exceptions', icon: '📊', bgColor: 'bg-amber-50', textColor: 'text-amber-600', borderColor: 'border-amber-600' },
  { id: 'audit', label: 'Audit Export', icon: '📦', bgColor: 'bg-slate-50', textColor: 'text-slate-600', borderColor: 'border-slate-600' },
]

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <aside className={`${isCollapsed ? 'w-20' : 'w-64'} bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r border-slate-700 p-4 overflow-auto transition-all duration-300 ease-in-out flex flex-col shadow-xl`}>
      {/* Header with Collapse Button */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-700">
        {!isCollapsed && (
          <h2 className="text-xs font-black text-slate-100 uppercase tracking-widest">Compliance</h2>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2.5 rounded-lg hover:bg-slate-700/50 border border-slate-700 hover:border-indigo-500/60 transition-all text-slate-400 hover:text-indigo-400 group"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <span className="text-lg transform group-hover:translate-x-0.5 transition-transform">→</span>
          ) : (
            <span className="text-lg transform group-hover:-translate-x-0.5 transition-transform">←</span>
          )}
        </button>
      </div>
      
      {/* Navigation Items */}
      <nav className="space-y-2 flex-1">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-lg transition-all duration-200 group relative overflow-hidden ${
              activeTab === item.id
                ? `${item.bgColor} ${item.textColor} font-bold border-2 ${item.borderColor} shadow-lg`
                : 'text-slate-400 hover:text-slate-200 border-2 border-slate-700 hover:border-slate-600 hover:bg-slate-700/30'
            } ${isCollapsed ? 'justify-center' : ''}`}
            title={isCollapsed ? item.label : ''}
          >
            <span className="w-6 h-6 flex items-center justify-center flex-shrink-0 text-lg group-hover:scale-110 transition-transform">{item.icon}</span>
            {!isCollapsed && <span className="font-semibold flex-shrink-0">{item.label}</span>}
            {activeTab === item.id && <div className="absolute right-0 top-0 w-1 h-full bg-gradient-to-b from-indigo-400 to-blue-400"></div>}
          </button>
        ))}
      </nav>
      
      {/* AI Assistant Section */}
      <div className="mt-auto pt-6 border-t border-slate-700">
        {!isCollapsed && (
          <>
            <div className="text-xs text-slate-500 mb-3 font-bold uppercase tracking-wider">AI Assistant</div>
            <div className="relative group cursor-pointer overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative px-4 py-4 rounded-lg bg-gradient-to-br from-indigo-500/20 to-blue-500/20 border-2 border-indigo-500/40 group-hover:border-indigo-500/80 transition-all">
                <div className="text-sm font-bold text-indigo-300 mb-2">🤖 AI-Powered</div>
                <div className="text-xs text-slate-400 leading-relaxed">Get intelligent compliance insights and automated recommendations</div>
              </div>
            </div>
          </>
        )}
        {isCollapsed && (
          <div className="text-center text-2xl hover:scale-110 transition-transform" title="AI Assistant">
            🤖
          </div>
        )}
      </div>
    </aside>
  )
}
