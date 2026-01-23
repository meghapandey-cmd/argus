import React, { useEffect, useState } from 'react'
import { useTaskStore, AITaskManager } from '../../store/taskStore'

export default function OverviewTab() {
  const insights = useTaskStore(s => s.aiInsights)
  const [metrics, setMetrics] = useState([
    { label: 'CPU Usage', value: '42%', trend: '+5%', icon: '📊', color: 'text-primary' },
    { label: 'Memory', value: '68%', trend: '-2%', icon: '🧠', color: 'text-primary-light' },
    { label: 'Network I/O', value: '234 Mbps', trend: '+12%', icon: '📡', color: 'text-success' },
    { label: 'Active Users', value: '1,247', trend: '+18%', icon: '👥', color: 'text-warning' },
  ])

  useEffect(() => {
    // Simulate real-time metric updates
    const interval = setInterval(() => {
      setMetrics(m => m.map(metric => ({
        ...metric,
        value: metric.label === 'CPU Usage' ? `${Math.floor(Math.random() * 80 + 20)}%` : metric.value,
        trend: Math.random() > 0.5 ? `+${Math.floor(Math.random() * 20)}%` : `-${Math.floor(Math.random() * 15)}%`
      })))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-title-text mb-2">Dashboard Overview</h1>
        <p className="text-content-text">Real-time system monitoring powered by AI</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-6 hover:border-primary/50 hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-content-text text-sm mb-1">{m.label}</div>
                <div className={`text-3xl font-bold ${m.color}`}>{m.value}</div>
              </div>
              <span className="text-2xl">{m.icon}</span>
            </div>
            <div className="text-xs text-grey">
              <span className={m.trend.includes('+') ? 'text-success' : 'text-error'}>{m.trend}</span>
              <span className="ml-2">vs last hour</span>
            </div>
          </div>
        ))}
      </div>

      {/* AI Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-title-text mb-4 flex items-center gap-2">
              <span>🤖</span> AI-Powered Insights
            </h2>
            <div className="space-y-3">
              {insights.length > 0 ? (
                insights.map(insight => (
                  <div key={insight.id} className="p-3 rounded-lg bg-light-grey border border-gray-200 hover:border-primary/30 transition-all cursor-pointer">
                    <div className="font-semibold text-sm text-title-text">{insight.title}</div>
                    <div className="text-xs text-content-text mt-1">{insight.desc}</div>
                  </div>
                ))
              ) : (
                <div className="text-content-text text-sm">Loading AI insights...</div>
              )}
            </div>
          </div>
        </div>

        {/* System Health */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-bold text-title-text mb-4">System Health</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2 text-title-text">
                <span>Services Online</span>
                <span className="text-success font-semibold">12/12</span>
              </div>
              <div className="w-full bg-light-grey rounded-full h-2">
                <div className="bg-success h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2 text-title-text">
                <span>Alerts Active</span>
                <span className="text-error font-semibold">2</span>
              </div>
              <div className="w-full bg-light-grey rounded-full h-2">
                <div className="bg-error h-2 rounded-full" style={{ width: '20%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2 text-title-text">
                <span>Uptime</span>
                <span className="text-primary font-semibold">99.98%</span>
              </div>
              <div className="w-full bg-light-grey rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '99.98%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
