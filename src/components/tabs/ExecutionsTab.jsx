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
            <div className="space-y-2 p-3 border border-gray-300 rounded-lg bg-white">
              {['GDPR', 'PCI-DSS', 'HIPAA', 'SOC2'].map(reg => (
                <label key={reg} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={regulations.includes(reg)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setRegulations([...regulations, reg])
                      } else {
                        setRegulations(regulations.filter(r => r !== reg))
                      }
                    }}
                    className="w-4 h-4 accent-primary rounded"
                  />
                  <span className="text-sm text-content-text">{reg}</span>
                </label>
              ))}
            </div>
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
                  <button className="text-primary hover:text-primary-dark font-medium">View Results</button>
                  <button className="text-primary hover:text-primary-dark font-medium">⬇ Download</button>
                  <button className="text-grey hover:text-title-text font-medium">Audit Trail</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Live Progress Modal */}
      {showLiveProgress && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div>
                <h2 className="text-2xl font-bold text-title-text">Live Execution Progress</h2>
                <p className="text-sm text-grey mt-1">Real-time compliance control execution monitoring</p>
              </div>
              <button onClick={() => setShowLiveProgress(false)} className="text-3xl text-grey hover:text-title-text transition-colors">✕</button>
            </div>

            {/* Run Information */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="text-xs text-grey mb-1">Run ID</div>
                <div className="text-lg font-bold text-primary">RUN-004</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="text-xs text-grey mb-1">Institution</div>
                <div className="text-lg font-bold text-title-text">Bank A</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 col-span-2">
                <div className="text-xs text-grey mb-1">Started Timestamp</div>
                <div className="text-base font-semibold text-title-text">{liveProgress.startTime}</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-title-text">Overall Progress</h3>
                <span className="text-lg font-bold text-primary">{liveProgress.percentage}%</span>
              </div>
              <div className="w-full bg-light-grey rounded-full h-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-primary to-blue-500 h-4 rounded-full transition-all duration-300 flex items-center justify-center"
                  style={{ width: `${liveProgress.percentage}%` }}
                >
                  {liveProgress.percentage > 10 && (
                    <span className="text-xs font-bold text-white">{liveProgress.percentage}%</span>
                  )}
                </div>
              </div>
            </div>

            {/* Controls Count */}
            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-4xl font-bold text-green-600">{liveProgress.completed}</div>
              <div>
                <div className="text-sm text-grey">Controls Completed out of</div>
                <div className="text-2xl font-bold text-title-text">{liveProgress.total} Total</div>
              </div>
            </div>

            {/* Controls List */}
            <div className="space-y-3">
              <h3 className="font-bold text-title-text flex items-center gap-2">
                <span className="text-lg">📋</span>
                Control Execution Status
              </h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {/* Completed Control */}
                <div className="p-4 border border-green-200 bg-green-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-title-text text-sm">Verify encryption at rest</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="inline-flex items-center gap-1 text-xs text-green-700 font-semibold">
                          <span className="text-lg">✓</span>Completed
                        </span>
                        <span className="text-xs text-grey">Completed: 2024-01-20 14:35:22</span>
                        <span className="text-xs text-grey">Duration: 45s</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 p-2 bg-white rounded border border-green-100">
                    <p className="text-xs text-content-text"><strong>Result:</strong> PASS - All data at rest is encrypted with AES-256</p>
                  </div>
                </div>

                {/* Executing Control */}
                <div className="p-4 border border-blue-200 bg-blue-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <p className="font-semibold text-title-text text-sm">Check access control logs</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="inline-flex items-center gap-1 text-xs text-primary font-semibold">
                          <span className="animate-spin">⏳</span>Executing
                        </span>
                        <span className="text-xs text-grey">Started: 2024-01-20 14:36:10</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full transition-all duration-300" style={{ width: '65%' }} />
                    </div>
                    <p className="text-xs text-grey mt-2">Processing: 65% complete</p>
                  </div>
                </div>

                {/* Queued Control 1 */}
                <div className="p-4 border border-gray-200 bg-light-grey rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-title-text text-sm">Validate data retention policy</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="inline-flex items-center gap-1 text-xs text-grey font-semibold">
                          <span className="text-lg">⏱</span>Queued
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Queued Control 2 */}
                <div className="p-4 border border-gray-200 bg-light-grey rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-title-text text-sm">Verify audit logging is enabled</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="inline-flex items-center gap-1 text-xs text-grey font-semibold">
                          <span className="text-lg">⏱</span>Queued
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Queued Control 3 */}
                <div className="p-4 border border-gray-200 bg-light-grey rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-title-text text-sm">Check password policy compliance</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="inline-flex items-center gap-1 text-xs text-grey font-semibold">
                          <span className="text-lg">⏱</span>Queued
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Close Button */}
            <div className="border-t border-gray-200 pt-4">
              <button
                onClick={() => setShowLiveProgress(false)}
                className="w-full px-4 py-3 text-content-text border border-gray-300 rounded-lg hover:bg-light-grey transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
