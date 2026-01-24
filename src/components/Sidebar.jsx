import React, { useState } from 'react'

// Line icon components
const Icons = {
  Regulations: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  Obligations: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Mappings: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Executions: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Results: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  Audit: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m0 0l8 4m-8-4v10l8 4m0-10l8 4m-8-4v10" />
    </svg>
  ),
}

const navItems = [
  { id: 'regulations', label: 'Regulations', icon: Icons.Regulations },
  { id: 'obligations', label: 'Obligation Review', icon: Icons.Obligations },
  { id: 'mappings', label: 'Mapping Editor', icon: Icons.Mappings },
  { id: 'executions', label: 'Execution & Job History', icon: Icons.Executions },
  { id: 'results', label: 'Results & Exceptions', icon: Icons.Results },
  { id: 'audit', label: 'Audit Export', icon: Icons.Audit },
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
              <h1 className="text-xl font-bold text-white">ARGUS</h1>
              <p className="text-xs text-slate-300 leading-tight font-semibold">Enterprise Monitoring</p>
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
            <span className="flex-shrink-0">{item.icon}</span>
            {isOpen && <span className="font-bold text-sm truncate">{item.label}</span>}
          </button>
        ))}
      </nav>


    </aside>
  )
}
