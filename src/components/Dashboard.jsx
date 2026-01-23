import React, { useState, useEffect } from 'react'
import { useTaskStore, AITaskManager } from '../store/taskStore'
import OverviewTab from './tabs/OverviewTab'
import AlertsTab from './tabs/AlertsTab'
import AnalyticsTab from './tabs/AnalyticsTab'
import AssetsTab from './tabs/AssetsTab'
import SecurityTab from './tabs/SecurityTab'
import SettingsTab from './tabs/SettingsTab'

const tabs = {
  overview: OverviewTab,
  alerts: AlertsTab,
  analytics: AnalyticsTab,
  assets: AssetsTab,
  security: SecurityTab,
  settings: SettingsTab,
}

export default function Dashboard({ activeTab }) {
  const Component = tabs[activeTab] || OverviewTab
  const [taskData, setTaskData] = useState(null)
  
  useEffect(() => {
    // Trigger AI task based on active tab
    if (activeTab === 'alerts') {
      AITaskManager.processTask('anomaly_detection', { metric: 'CPU Usage' }).then(r => setTaskData(r))
    }
  }, [activeTab])
  
  return (
    <div className="p-8">
      <Component taskData={taskData} />
    </div>
  )
}
