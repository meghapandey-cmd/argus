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
        <h1 className="text-3xl font-bold text-title-text mb-2">Security & Compliance</h1>
        <p className="text-content-text">AI-powered threat detection and vulnerability management</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={runSecurityScan}
          disabled={scanning}
          className="bg-error hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          {scanning ? '🔄' : '🔍'} {scanning ? 'Scanning...' : 'Run Security Scan'}
        </button>
        <button className="bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-all">
          🗝️ Manage Credentials
        </button>
        <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-all">
          📋 Compliance Report
        </button>
      </div>

      {scanResults && (
        <div className="bg-green-50 border border-success/50 rounded-xl p-4">
          <div className="text-success font-semibold">✅ Scan Result</div>
          <div className="text-sm text-content-text mt-2">{scanResults}</div>
        </div>
      )}

      {/* Security Score */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-lg font-bold text-title-text mb-4">🛡️ Overall Security Posture</h2>
        <div className="flex items-end gap-6">
          <div>
            <div className="text-5xl font-bold text-success">87</div>
            <div className="text-sm text-content-text mt-2">Security Score</div>
          </div>
          <div className="flex-1">
            <div className="w-full bg-light-grey rounded-full h-4">
              <div className="bg-gradient-to-r from-success to-primary h-4 rounded-full" style={{ width: '87%' }}></div>
            </div>
            <div className="text-xs text-content-text mt-2">Good security health</div>
          </div>
        </div>
      </div>

      {/* Vulnerabilities */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-lg font-bold text-title-text mb-4">🚨 Known Vulnerabilities</h2>
        <div className="space-y-3">
          {vulnerabilities.map(vuln => (
            <div key={vuln.id} className="p-4 bg-light-grey rounded-lg border-l-4" style={{
              borderLeftColor: vuln.severity === 'high' ? '#f04438' : vuln.severity === 'medium' ? '#f97316' : '#12b76a'
            }}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="font-semibold text-title-text">{vuln.title}</div>
                  <div className="text-xs text-content-text mt-1">Component: {vuln.component}</div>
                </div>
                <div className={`text-sm font-bold ${vuln.severity === 'high' ? 'text-error' : vuln.severity === 'medium' ? 'text-warning' : 'text-success'}`}>
                  CVSS {vuln.score}
                </div>
              </div>
              <button className="text-xs text-primary hover:text-primary-dark font-medium mt-2">View Details →</button>
            </div>
          ))}
        </div>
      </div>

      {/* Access Control */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-lg font-bold text-title-text mb-4">👥 Access Control</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-light-grey rounded-lg text-center">
            <div className="text-2xl font-bold text-primary">12</div>
            <div className="text-xs text-content-text mt-2">Admin Users</div>
          </div>
          <div className="p-4 bg-light-grey rounded-lg text-center">
            <div className="text-2xl font-bold text-primary-light">48</div>
            <div className="text-xs text-content-text mt-2">Dev Users</div>
          </div>
          <div className="p-4 bg-light-grey rounded-lg text-center">
            <div className="text-2xl font-bold text-warning">156</div>
            <div className="text-xs text-content-text mt-2">Total Users</div>
          </div>
        </div>
      </div>
    </div>
  )
}
