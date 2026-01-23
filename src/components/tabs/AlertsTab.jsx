import React, { useState, useEffect } from 'react'
import { AITaskManager, useTaskStore } from '../../store/taskStore'

export default function AlertsTab({ taskData }) {
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'critical', title: 'High CPU Usage on Server-A', time: '2 min ago', icon: '🔴', color: 'border-error bg-red-50' },
    { id: 2, type: 'warning', title: 'Unauthorized access attempt blocked', time: '5 min ago', icon: '🟡', color: 'border-warning bg-orange-50' },
    { id: 3, type: 'info', title: 'New deployment completed successfully', time: '15 min ago', icon: '🔵', color: 'border-primary bg-blue-50' },
  ])
  const [processingTask, setProcessingTask] = useState(null)
  const addTask = useTaskStore(s => s.addTask)

  const triggerAIAnalysis = async (alertId) => {
    setProcessingTask(alertId)
    const result = await AITaskManager.processTask('anomaly_detection', { metric: 'CPU Usage' })
    addTask({ title: `AI Analysis: ${result}`, status: 'completed', alertId })
    setProcessingTask(null)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-title-text mb-2">Alerts & Incidents</h1>
        <p className="text-content-text">AI-detected anomalies and security alerts</p>
      </div>

      {taskData && (
        <div className="bg-blue-50 border border-primary/30 rounded-xl p-4">
          <div className="text-primary font-semibold">✅ AI Analysis Result</div>
          <div className="text-sm text-content-text mt-2">{taskData}</div>
        </div>
      )}

      {/* Active Alerts */}
      <div className="space-y-3">
        <h2 className="text-xl font-bold text-title-text">Active Alerts</h2>
        {alerts.map(alert => (
          <div key={alert.id} className={`${alert.color} border rounded-lg p-4 hover:shadow-md transition-all`}>
            <div className="flex items-start justify-between">
              <div className="flex gap-3 flex-1">
                <span className="text-2xl">{alert.icon}</span>
                <div>
                  <div className="font-semibold text-title-text">{alert.title}</div>
                  <div className="text-xs text-content-text mt-1">{alert.time}</div>
                </div>
              </div>
              <button
                onClick={() => triggerAIAnalysis(alert.id)}
                disabled={processingTask === alert.id}
                className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium transition-colors"
              >
                {processingTask === alert.id ? '🔄 Analyzing...' : '📊 Analyze with AI'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Alert Thresholds */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-xl font-bold text-title-text mb-4">⚙️ AI Alert Thresholds</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <span className="text-sm text-title-text">CPU Critical Threshold</span>
            <input type="range" min="0" max="100" defaultValue="80" className="w-32" />
            <span className="text-primary font-semibold">80%</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <span className="text-sm text-title-text">Memory Warning Level</span>
            <input type="range" min="0" max="100" defaultValue="70" className="w-32" />
            <span className="text-warning font-semibold">70%</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-light-grey rounded-lg">
            <span className="text-sm text-title-text">Failed Logins per Minute</span>
            <input type="range" min="0" max="50" defaultValue="10" className="w-32" />
            <span className="text-error font-semibold">10</span>
          </div>
        </div>
      </div>
    </div>
  )
}
