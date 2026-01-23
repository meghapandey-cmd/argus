import React, { useState } from 'react'

const mockJobHistory = [
  { runId: 'RUN-001', institution: 'Bank A', execDate: '2024-01-20', started: '09:30:00', duration: '2m 45s', status: 'Completed', executed: 45, passed: 42, failed: 3, errors: 0, regulations: 'GDPR, PCI-DSS' },
  { runId: 'RUN-002', institution: 'Bank B', execDate: '2024-01-20', started: '08:15:00', duration: '3m 12s', status: 'Completed', executed: 38, passed: 36, failed: 2, errors: 0, regulations: 'GDPR' },
  { runId: 'RUN-003', institution: 'Bank C', execDate: '2024-01-19', started: '22:00:00', duration: '5m 30s', status: 'Failed', executed: 50, passed: 45, failed: 5, errors: 2, regulations: 'GDPR, HIPAA' },
]

export default function ExecutionsTab() {
  const [institution, setInstitution] = useState('')
  const [execDate, setExecDate] = useState('')
  const [regulations, setRegulations] = useState([])
  const [executionMode, setExecutionMode] = useState('standard')
  const [dateRangeFilter, setDateRangeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showLiveProgress, setShowLiveProgress] = useState(false)
  const [liveProgress, setLiveProgress] = useState({ percentage: 65, completed: 30, total: 45, startTime: '2024-01-20 14:32:00' })

  const handleExecute = () => {
    alert(`Executing compliance check for ${institution}`)
    setShowLiveProgress(true)
    // Simulate progress
    const interval = setInterval(() => {
      setLiveProgress(prev => {
        if (prev.percentage >= 100) {
          clearInterval(interval)
          return prev
        }
        return { ...prev, percentage: prev.percentage + 5, completed: prev.completed + 2 }
      })
    }, 500)
  }

  const filteredJobs = mockJobHistory.filter(job => {
    const matchStatus = statusFilter === 'all' || job.status.toLowerCase() === statusFilter.toLowerCase()
    return matchStatus
  })

  return (
    <div className="space-y-6">
      {/* Execute Compliance Check Form */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-5">
        <h2 className="text-xl font-bold text-title-text">Execute Compliance Check</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-title-text mb-2">Institution</label>
            <select
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="">-- Select Institution --</option>
              <option value="Bank A">Bank A</option>
              <option value="Bank B">Bank B</option>
              <option value="Bank C">Bank C</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-title-text mb-2">Execution Date</label>
            <input
              type="date"
              value={execDate}
              onChange={(e) => setExecDate(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-title-text mb-2">Regulations to Check</label>
            <select
              multiple
              value={regulations}
              onChange={(e) => setRegulations(Array.from(e.target.selectedOptions, opt => opt.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              size="3"
            >
              <option value="GDPR">GDPR</option>
              <option value="PCI-DSS">PCI-DSS</option>
              <option value="HIPAA">HIPAA</option>
              <option value="SOC2">SOC2</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-title-text mb-3">Execution Mode</label>
          <div className="space-y-2">
            {['Standard', 'Quick Scan', 'Deep Audit'].map(mode => (
              <label key={mode} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="mode"
                  value={mode.toLowerCase().replace(' ', '_')}
                  checked={executionMode === mode.toLowerCase().replace(' ', '_')}
                  onChange={(e) => setExecutionMode(e.target.value)}
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-content-text">{mode}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <button className="px-6 py-2 text-content-text border border-gray-300 rounded-lg hover:bg-light-grey transition-colors font-medium">
            Cancel
          </button>
          <button
            onClick={handleExecute}
            className="px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium"
          >
            ▶ Execute
          </button>
        </div>
      </div>

      {/* Job History Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-title-text mb-4">Job History Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold text-title-text mb-2">Date Range</label>
            <select
              value={dateRangeFilter}
              onChange={(e) => setDateRangeFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="all">All Dates</option>
              <option value="today">Today</option>
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-title-text mb-2">Institution</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20">
              <option>All Institutions</option>
              <option>Bank A</option>
              <option>Bank B</option>
              <option>Bank C</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-title-text mb-2">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
              <option value="running">Running</option>
            </select>
          </div>

          <div className="flex items-end gap-2">
            <button className="flex-1 px-3 py-2 bg-primary hover:bg-primary-dark text-white text-sm rounded-lg transition-colors font-medium">
              🔄 Refresh
            </button>
            <button className="flex-1 px-3 py-2 text-primary border border-primary text-sm rounded-lg hover:bg-blue-50 transition-colors font-medium">
              ⬇ Export
            </button>
          </div>
        </div>
      </div>

      {/* Job History Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-light-grey border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Run ID</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Institution</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Exec Date</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Started</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Duration</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Status</th>
              <th className="px-4 py-3 text-center font-semibold text-title-text">Executed</th>
              <th className="px-4 py-3 text-center font-semibold text-title-text">Passed</th>
              <th className="px-4 py-3 text-center font-semibold text-title-text">Failed</th>
              <th className="px-4 py-3 text-center font-semibold text-title-text">Errors</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Regulations</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredJobs.map(job => (
              <tr key={job.runId} className="hover:bg-light-grey transition-colors">
                <td className="px-4 py-3 font-mono text-primary text-xs">{job.runId}</td>
                <td className="px-4 py-3 text-xs">{job.institution}</td>
                <td className="px-4 py-3 text-xs">{job.execDate}</td>
                <td className="px-4 py-3 text-xs">{job.started}</td>
                <td className="px-4 py-3 text-xs">{job.duration}</td>
                <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-xs font-semibold ${job.status === 'Completed' ? 'bg-green-100 text-success' : 'bg-red-100 text-error'}`}>{job.status}</span></td>
                <td className="px-4 py-3 text-center text-xs font-semibold">{job.executed}</td>
                <td className="px-4 py-3 text-center text-xs font-semibold text-success">{job.passed}</td>
                <td className="px-4 py-3 text-center text-xs font-semibold text-error">{job.failed}</td>
                <td className="px-4 py-3 text-center text-xs font-semibold">{job.errors}</td>
                <td className="px-4 py-3 text-xs">{job.regulations}</td>
                <td className="px-4 py-3 text-xs space-x-1">
                  <button className="text-primary hover:text-primary-dark font-medium">Results</button>
                  <button className="text-grey hover:text-title-text font-medium">Report</button>
                  <button className="text-grey hover:text-title-text font-medium">Audit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Live Progress Modal */}
      {showLiveProgress && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-lg w-full p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-title-text">Live Execution Progress</h3>
              <button onClick={() => setShowLiveProgress(false)} className="text-2xl text-grey hover:text-title-text">✕</button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-sm text-grey mb-1">Run ID: RUN-004</div>
                <div className="text-sm text-grey mb-3">Institution: Bank A | Started: {liveProgress.startTime}</div>
                
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-title-text">Progress</span>
                  <span className="text-sm font-semibold text-primary">{liveProgress.percentage}%</span>
                </div>
                <div className="w-full bg-light-grey rounded-full h-3">
                  <div
                    className="bg-primary h-3 rounded-full transition-all duration-300"
                    style={{ width: `${liveProgress.percentage}%` }}
                  />
                </div>
              </div>

              <div className="text-center py-2 bg-light-grey rounded-lg">
                <div className="text-lg font-bold text-title-text">{liveProgress.completed}/{liveProgress.total}</div>
                <div className="text-xs text-grey">Controls Completed / Total</div>
              </div>

              <div className="bg-light-grey rounded-lg p-3 max-h-48 overflow-y-auto space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-content-text">Verify encryption at rest</span>
                  <span className="text-success font-semibold">✓ Completed</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-content-text">Check access control logs</span>
                  <span className="text-primary font-semibold">⏳ Executing</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-content-text">Validate data retention policy</span>
                  <span className="text-grey font-semibold">⏱ Queued</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowLiveProgress(false)}
              className="w-full px-4 py-2 text-content-text border border-gray-300 rounded-lg hover:bg-light-grey transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
