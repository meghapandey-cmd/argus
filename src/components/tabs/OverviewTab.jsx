import React, { useEffect, useState } from 'react'
import { useTaskStore, AITaskManager } from '../../store/taskStore'

export default function OverviewTab() {
  const insights = useTaskStore(s => s.aiInsights)
  const [metrics, setMetrics] = useState([
    { label: 'CPU Usage', value: '42%', trend: '+5%', icon: '📊', color: 'text-accent-blue' },
    { label: 'Memory', value: '68%', trend: '-2%', icon: '🧠', color: 'text-accent-cyan' },
    { label: 'Network I/O', value: '234 Mbps', trend: '+12%', icon: '📡', color: 'text-accent-green' },
    { label: 'Active Users', value: '1,247', trend: '+18%', icon: '👥', color: 'text-yellow-400' },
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
        <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
        <p className="text-gray-400">Real-time system monitoring powered by AI</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="bg-dark-panel border border-dark-border rounded-xl p-6 hover:border-accent-blue/50 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-gray-400 text-sm mb-1">{m.label}</div>
                <div className={`text-3xl font-bold ${m.color}`}>{m.value}</div>
              </div>
              <span className="text-2xl">{m.icon}</span>
            </div>
            <div className="text-xs text-gray-500">
              <span className={m.trend.includes('+') ? 'text-green-400' : 'text-red-400'}>{m.trend}</span>
              <span className="ml-2">vs last hour</span>
            </div>
          </div>
        ))}
      </div>

      {/* AI Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-dark-panel border border-dark-border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span>🤖</span> AI-Powered Insights
            </h2>
            <div className="space-y-3">
              {insights.length > 0 ? (
                insights.map(insight => (
                  <div key={insight.id} className="p-3 rounded-lg bg-dark-bg/50 border border-dark-border/50 hover:border-accent-blue/30 transition-all cursor-pointer">
                    <div className="font-semibold text-sm">{insight.title}</div>
                    <div className="text-xs text-gray-400 mt-1">{insight.desc}</div>
                  </div>
                ))
              ) : (
                <div className="text-gray-500 text-sm">Loading AI insights...</div>
              )}
            </div>
          </div>
        </div>

        {/* System Health */}
        <div className="bg-dark-panel border border-dark-border rounded-xl p-6">
          <h3 className="text-lg font-bold mb-4">System Health</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Services Online</span>
                <span className="text-green-400 font-semibold">12/12</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Alerts Active</span>
                <span className="text-red-400 font-semibold">2</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: '20%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Uptime</span>
                <span className="text-blue-400 font-semibold">99.98%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '99.98%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
