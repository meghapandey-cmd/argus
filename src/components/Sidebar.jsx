import React from 'react'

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
  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-6 overflow-auto">
      <div className="mb-8 pb-6 border-b border-gray-200">
        <h2 className="text-sm font-bold text-title-text uppercase tracking-widest">Compliance Management</h2>
      </div>
      
      <nav className="space-y-2">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeTab === item.id
                ? `${item.bgColor} ${item.textColor} font-semibold border-2 ${item.borderColor}`
                : 'text-grey hover:text-title-text hover:bg-light-grey border-2 border-transparent'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="text-xs text-grey mb-3 font-bold uppercase tracking-wider">AI Assistant</div>
        <div className="px-4 py-4 rounded-lg bg-gradient-to-br from-primary/10 to-blue-50 border-2 border-primary/30 cursor-pointer hover:border-primary/60 transition-all">
          <div className="text-sm font-semibold text-primary mb-2">🤖 AI-Powered Analysis</div>
          <div className="text-xs text-grey leading-relaxed">Get intelligent compliance insights and automated recommendations</div>
        </div>
      </div>
    </aside>
  )
}
