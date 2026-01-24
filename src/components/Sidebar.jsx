import React, { useState } from 'react'

const navItems = [
  // Compliance Section - Regulations first
  { id: 'regulations', label: 'Regulations', icon: '📋' },
  { id: 'obligations', label: 'Obligation Review', icon: '✅' },
  { id: 'mappings', label: 'Mapping Editor', icon: '🔗' },
  { id: 'executions', label: 'Execution & Job History', icon: '▶️' },
  { id: 'results', label: 'Results & Exceptions', icon: '📊' },
  { id: 'audit', label: 'Audit Export', icon: '📦' },
]

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <aside className={`bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'} border-r border-slate-700 overflow-auto flex flex-col z-50`}>
      {/* Logo Section */}
      <div className={`p-4 flex items-center ${isOpen ? 'justify-between' : 'justify-center'}`}>
        <div className={`flex items-center ${isOpen ? 'gap-3' : ''}`}>
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
            A
          </div>
          {isOpen && (
            <div>
              <h1 className="text-lg font-bold text-white">ARGUS</h1>
              <p className="text-xs text-slate-300 leading-tight">Enterprise Monitoring</p>
            </div>
          )}
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
          title={isOpen ? 'Collapse' : 'Expand'}
        >
          <span className="text-lg text-white">{isOpen ? '◀' : '▶'}</span>
        </button>
      </div>

      {/* Divider */}
      {isOpen && <div className="h-px bg-slate-600/40 mx-4"></div>}
      
      {/* Navigation Items */}
      <nav className={`flex-1 ${isOpen ? 'px-3 py-4 space-y-2' : 'px-2 py-4 space-y-3'}`}>
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 ${
              activeTab === item.id
                ? 'bg-slate-700/60 text-white shadow-lg backdrop-blur-sm'
                : 'text-slate-300 hover:bg-slate-700/40 hover:text-white'
            }`}
            title={!isOpen ? item.label : ''}
          >
            <span className="text-lg flex-shrink-0">{item.icon}</span>
            {isOpen && <span className="font-medium text-sm truncate">{item.label}</span>}
          </button>
        ))}
      </nav>


    </aside>
  )
}
