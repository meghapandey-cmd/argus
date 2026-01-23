import React, { useState } from 'react'

const mockBundles = [
  { id: 'BUN-001', name: 'Q4 2023 Audit Package', timestamp: '2024-01-15 14:30', generatedBy: 'Admin User', generatedFor: 'External Auditor', period: '2023-10-01 to 2023-12-31', institution: 'Bank A', regulations: 'GDPR, PCI-DSS', executions: 45, obligations: 128, size: '2.3 MB', hash: 'a3f2e8c1...' },
  { id: 'BUN-002', name: 'Annual Compliance Report 2023', timestamp: '2024-01-10 09:15', generatedBy: 'Admin User', generatedFor: 'Board of Directors', period: '2023-01-01 to 2023-12-31', institution: 'Bank B', regulations: 'GDPR', executions: 52, obligations: 89, size: '1.8 MB', hash: 'b5d4e9f2...' },
]

export default function AuditExportTab() {
  const [view, setView] = useState('create') // 'create' or 'library'
  const [bundleName, setBundleName] = useState('')
  const [institution, setInstitution] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [selectedRegs, setSelectedRegs] = useState([])
  const [exportFormat, setExportFormat] = useState('pdf')
  const [generatedFor, setGeneratedFor] = useState('Internal')
  const [notes, setNotes] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [showProgress, setShowProgress] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showSummary, setShowSummary] = useState(false)

  const handleGenerateBundle = () => {
    setShowProgress(true)
    let current = 0
    const interval = setInterval(() => {
      current += Math.random() * 20
      if (current >= 100) {
        clearInterval(interval)
        setProgress(100)
        setTimeout(() => {
          setShowProgress(false)
          setShowSummary(true)
        }, 500)
      } else {
        setProgress(Math.min(current, 99))
      }
    }, 300)
  }

  const filteredBundles = mockBundles.filter(b =>
    b.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (view === 'create') {
    return (
      <div className="space-y-6">
        {/* Create New Bundle Form */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-5">
          <h2 className="text-xl font-bold text-title-text">Create New Bundle</h2>

          <div>
            <label className="block text-sm font-semibold text-title-text mb-2">Bundle Name</label>
            <input
              type="text"
              value={bundleName}
              onChange={(e) => setBundleName(e.target.value)}
              placeholder="e.g., Q1 2024 Compliance Audit"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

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

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Date Range From</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Date Range To</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-title-text mb-3">Regulations to Include</label>
            <div className="space-y-2">
              {['GDPR', 'PCI-DSS', 'HIPAA', 'SOC2'].map(reg => (
                <label key={reg} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedRegs.includes(reg)}
                    onChange={(e) => setSelectedRegs(e.target.checked ? [...selectedRegs, reg] : selectedRegs.filter(r => r !== reg))}
                    className="w-4 h-4 rounded accent-primary"
                  />
                  <span className="text-content-text">{reg}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-title-text mb-3">Include in Bundle</label>
            <div className="space-y-2">
              {['Execution Summary', 'Control Results', 'Exceptions', 'Audit Trail', 'Statistics', 'Traceability'].map(item => (
                <label key={item} className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-primary" />
                  <span className="text-content-text">{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-title-text mb-3">Export Format</label>
            <div className="space-y-2">
              {['PDF', 'Excel', 'ZIP Archive'].map(format => (
                <label key={format} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="format"
                    value={format.toLowerCase().replace(' ', '_')}
                    checked={exportFormat === format.toLowerCase().replace(' ', '_')}
                    onChange={(e) => setExportFormat(e.target.value)}
                    className="w-4 h-4 accent-primary"
                  />
                  <span className="text-content-text">{format}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-title-text mb-2">Generated For</label>
            <select
              value={generatedFor}
              onChange={(e) => setGeneratedFor(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option>Internal Use</option>
              <option>External Auditor</option>
              <option>Regulatory Submission</option>
              <option>Board of Directors</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-title-text mb-2">Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any notes or special instructions..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none h-20"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 p-4 bg-light-grey rounded-lg">
            <div>
              <div className="text-sm text-grey mb-1">Estimated Size</div>
              <div className="font-semibold text-title-text">~3.5 MB</div>
            </div>
            <div>
              <div className="text-sm text-grey mb-1">Est. Generation Time</div>
              <div className="font-semibold text-title-text">~2-3 minutes</div>
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button className="px-6 py-2 text-content-text border border-gray-300 rounded-lg hover:bg-light-grey transition-colors font-medium">
              Cancel
            </button>
            <button
              onClick={handleGenerateBundle}
              className="px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium"
            >
              ⚙ Generate Bundle
            </button>
          </div>
        </div>

        {/* Generation Progress Modal */}
        {showProgress && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-6 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-title-text mb-2">Bundle Generation</h3>
                <div className="text-sm text-grey">Q1 2024 Compliance Audit</div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-title-text">Progress</span>
                  <span className="text-sm font-semibold text-primary">{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-light-grey rounded-full h-3">
                  <div
                    className="bg-primary h-3 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-success">✓</span>
                  <span className="text-content-text">Collecting execution data...</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className={progress >= 33 ? 'text-success' : 'text-grey'}>✓</span>
                  <span className={progress >= 33 ? 'text-content-text' : 'text-grey'}>Processing control results...</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className={progress >= 66 ? 'text-success' : 'text-grey'}>✓</span>
                  <span className={progress >= 66 ? 'text-content-text' : 'text-grey'}>Generating report...</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className={progress >= 95 ? 'text-success' : 'text-grey'}>✓</span>
                  <span className={progress >= 95 ? 'text-content-text' : 'text-grey'}>Finalizing bundle...</span>
                </div>
              </div>

              <button
                disabled={progress < 100}
                className="w-full px-4 py-2 text-content-text border border-gray-300 rounded-lg hover:bg-light-grey disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {progress === 100 ? 'Close' : 'Generating...'}
              </button>
            </div>
          </div>
        )}

        {/* Bundle Summary Modal */}
        {showSummary && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-title-text">Bundle Summary</h3>
                <button onClick={() => setShowSummary(false)} className="text-2xl text-grey hover:text-title-text">✕</button>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-light-grey rounded-lg">
                  <div className="text-sm text-grey mb-1">Bundle Name</div>
                  <div className="font-semibold text-title-text">{bundleName}</div>
                </div>

                <button className="w-full px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium">
                  ⬇ Download Full Bundle
                </button>

                <div className="border-t border-gray-200 pt-4">
                  <div className="text-sm font-semibold text-title-text mb-3">Bundle Contents</div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between p-2 bg-light-grey rounded">
                      <span className="text-content-text">Executive Summary</span>
                      <span className="text-grey">~250 KB</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-light-grey rounded">
                      <span className="text-content-text">Control Results & Evidence</span>
                      <span className="text-grey">~1.8 MB</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-light-grey rounded">
                      <span className="text-content-text">Exception & Remediation Log</span>
                      <span className="text-grey">~400 KB</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-light-grey rounded">
                      <span className="text-content-text">Audit Trail</span>
                      <span className="text-grey">~1.2 MB</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  // Bundle Library View
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-title-text">Bundle Library</h2>
        <button
          onClick={() => setView('create')}
          className="px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors"
        >
          + Create New Bundle
        </button>
      </div>

      {/* Library Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <input
              type="text"
              placeholder="Search bundles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <select className="px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option>All Institutions</option>
            <option>Bank A</option>
            <option>Bank B</option>
          </select>
          <input
            type="date"
            className="px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {/* Bundles Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-light-grey border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Bundle Name</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Generated</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">By / For</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Period</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Regulations</th>
              <th className="px-4 py-3 text-center font-semibold text-title-text">Items</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Size / Hash</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredBundles.map(bundle => (
              <tr key={bundle.id} className="hover:bg-light-grey transition-colors">
                <td className="px-4 py-3 font-semibold text-title-text">{bundle.name}</td>
                <td className="px-4 py-3 text-xs text-grey">{bundle.timestamp}</td>
                <td className="px-4 py-3 text-xs"><div className="text-content-text">{bundle.generatedBy}</div><div className="text-grey">{bundle.generatedFor}</div></td>
                <td className="px-4 py-3 text-xs text-content-text">{bundle.period}</td>
                <td className="px-4 py-3 text-xs text-content-text">{bundle.regulations}</td>
                <td className="px-4 py-3 text-center text-xs"><div className="text-title-text font-semibold">{bundle.executions + bundle.obligations}</div><div className="text-grey">{bundle.executions} / {bundle.obligations}</div></td>
                <td className="px-4 py-3 text-xs"><div className="text-content-text">{bundle.size}</div><div className="text-grey font-mono">{bundle.hash}</div></td>
                <td className="px-4 py-3 text-xs space-x-1">
                  <button className="text-primary hover:text-primary-dark font-medium">Download</button>
                  <button className="text-grey hover:text-title-text font-medium">Summary</button>
                  <button className="text-grey hover:text-title-text font-medium">Verify</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
