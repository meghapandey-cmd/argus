import React, { useState, useEffect } from 'react'
import { useTaskStore, AITaskManager } from '../store/taskStore'
import RegulationIntegrationTab from './tabs/RegulationIntegrationTab'
import ObligationReviewTab from './tabs/ObligationReviewTab'
import MappingEditorTab from './tabs/MappingEditorTab'
import ExecutionsTab from './tabs/ExecutionsTab'
import ResultsTab from './tabs/ResultsTab'
import AuditExportTab from './tabs/AuditExportTab'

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

export default function Dashboard({ activeTab, user }) {
  const Component = tabs[activeTab] || OverviewTab
  const [taskData, setTaskData] = useState(null)
  
  useEffect(() => {
    // Trigger AI task based on active tab
    if (activeTab === 'alerts') {
      AITaskManager.processTask('anomaly_detection', { metric: 'CPU Usage' }).then(r => setTaskData(r))
    }
  }, [activeTab])
  
  return (
    <div className="p-8 bg-light-bg">
      <Component taskData={taskData} />
    </div>
  )
}
