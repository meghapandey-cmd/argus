import React, { useState } from 'react'
import { AITaskManager, useTaskStore } from '../../store/taskStore'

export default function SecurityTab() {
  const [scanning, setScanning] = useState(false)
  const [scanResults, setScanResults] = useState(null)
  const addInsight = useTaskStore(s => s.addInsight)

  const runSecurityScan = async () => {
    setScanning(true)
    const result = await AITaskManager.processTask('security', { component: 'API Gateway' })
    setScanResults(result)
    addInsight({ type: 'security', title: 'Security Scan Completed', desc: result })
    setScanning(false)
  }

  const vulnerabilities = [
    { id: 1, severity: 'high', title: 'SQL Injection Vulnerability', component: 'User API', score: 8.9 },
    { id: 2, severity: 'medium', title: 'Weak Password Policy', component: 'Auth Service', score: 6.5 },
    { id: 3, severity: 'low', title: 'Outdated Dependencies', component: 'Frontend', score: 4.2 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Security & Compliance</h1>
        <p className="text-gray-400">AI-powered threat detection and vulnerability management</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={runSecurityScan}
          disabled={scanning}
          className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          {scanning ? '🔄' : '🔍'} {scanning ? 'Scanning...' : 'Run Security Scan'}
        </button>
        <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-lg transition-all">
          🗝️ Manage Credentials
        </button>
        <button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-3 rounded-lg transition-all">
          📋 Compliance Report
        </button>
      </div>

      {scanResults && (
        <div className="bg-green-500/10 border border-green-500/50 rounded-xl p-4">
          <div className="text-green-400 font-semibold">✅ Scan Result</div>
          <div className="text-sm text-gray-300 mt-2">{scanResults}</div>
        </div>
      )}

      {/* Security Score */}
      <div className="bg-dark-panel border border-dark-border rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4">🛡️ Overall Security Posture</h2>
        <div className="flex items-end gap-6">
          <div>
            <div className="text-5xl font-bold text-accent-green">87</div>
            <div className="text-sm text-gray-400 mt-2">Security Score</div>
          </div>
          <div className="flex-1">
            <div className="w-full bg-gray-800 rounded-full h-4">
              <div className="bg-gradient-to-r from-accent-green to-accent-blue h-4 rounded-full" style={{ width: '87%' }}></div>
            </div>
            <div className="text-xs text-gray-400 mt-2">Good security health</div>
          </div>
        </div>
      </div>

      {/* Vulnerabilities */}
      <div className="bg-dark-panel border border-dark-border rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4">🚨 Known Vulnerabilities</h2>
        <div className="space-y-3">
          {vulnerabilities.map(vuln => (
            <div key={vuln.id} className="p-4 bg-dark-bg/50 rounded-lg border-l-4" style={{
              borderLeftColor: vuln.severity === 'high' ? '#ef4444' : vuln.severity === 'medium' ? '#f59e0b' : '#10b981'
            }}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="font-semibold">{vuln.title}</div>
                  <div className="text-xs text-gray-400 mt-1">Component: {vuln.component}</div>
                </div>
                <div className={`text-sm font-bold ${vuln.severity === 'high' ? 'text-red-400' : vuln.severity === 'medium' ? 'text-yellow-400' : 'text-green-400'}`}>
                  CVSS {vuln.score}
                </div>
              </div>
              <button className="text-xs text-accent-blue hover:text-blue-300 font-medium mt-2">View Details →</button>
            </div>
          ))}
        </div>
      </div>

      {/* Access Control */}
      <div className="bg-dark-panel border border-dark-border rounded-xl p-6">
        <h2 className="text-lg font-bold mb-4">👥 Access Control</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-dark-bg/50 rounded-lg text-center">
            <div className="text-2xl font-bold text-accent-blue">12</div>
            <div className="text-xs text-gray-400 mt-2">Admin Users</div>
          </div>
          <div className="p-4 bg-dark-bg/50 rounded-lg text-center">
            <div className="text-2xl font-bold text-accent-cyan">48</div>
            <div className="text-xs text-gray-400 mt-2">Dev Users</div>
          </div>
          <div className="p-4 bg-dark-bg/50 rounded-lg text-center">
            <div className="text-2xl font-bold text-yellow-400">156</div>
            <div className="text-xs text-gray-400 mt-2">Total Users</div>
          </div>
        </div>
      </div>
    </div>
  )
}
