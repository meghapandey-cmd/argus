import React, { useState } from 'react'
import ProgressBar, { MultiStatProgress } from '../ProgressBar'

const mockBundles = [
  { id: 'BUN-001', name: 'Q4 2023 Audit Package', timestamp: '2024-01-15 14:30', generatedBy: 'Admin User', generatedFor: 'External Auditor', period: '2023-10-01 to 2023-12-31', institution: 'Bank A', regulations: 'GDPR, PCI-DSS', executions: 45, obligations: 128, size: '2.3 MB', hash: 'a3f2e8c1...', files: [{ name: 'Execution Summary', count: 45, size: '250 KB' }, { name: 'Control Results', count: 128, size: '1.8 MB' }, { name: 'Exceptions', count: 12, size: '400 KB' }, { name: 'Audit Trail', count: 324, size: '650 KB' }] },
  { id: 'BUN-002', name: 'Annual Compliance Report 2023', timestamp: '2024-01-10 09:15', generatedBy: 'Admin User', generatedFor: 'Board of Directors', period: '2023-01-01 to 2023-12-31', institution: 'Bank B', regulations: 'GDPR', executions: 52, obligations: 89, size: '1.8 MB', hash: 'b5d4e9f2...', files: [{ name: 'Execution Summary', count: 52, size: '280 KB' }, { name: 'Control Results', count: 89, size: '1.2 MB' }, { name: 'Exceptions', count: 8, size: '320 KB' }] },
]

export default function AuditExportTab() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [bundleName, setBundleName] = useState('')
  const [institution, setInstitution] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [selectedRegs, setSelectedRegs] = useState([])
  const [includeComponents, setIncludeComponents] = useState({
    executionSummary: true,
    controlResults: true,
    exceptions: true,
    auditTrail: true,
    statistics: true,
    traceability: true,
  })
  const [exportFormat, setExportFormat] = useState('pdf')
  const [generatedFor, setGeneratedFor] = useState('Internal Use')
  const [notes, setNotes] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [institutionFilter, setInstitutionFilter] = useState('')
  const [showProgress, setShowProgress] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState('Initializing bundle generation...')
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [elapsedTime, setElapsedTime] = useState('0s')
  const [showSummary, setShowSummary] = useState(false)
  const [selectedBundle, setSelectedBundle] = useState(null)
  const [expandedBundle, setExpandedBundle] = useState(null)

  const bundleSteps = [
    { label: 'Initializing', desc: 'Preparing bundle generation...' },
    { label: 'Collecting Data', desc: 'Gathering execution data...' },
    { label: 'Processing Results', desc: 'Processing control results...' },
    { label: 'Compiling Records', desc: 'Compiling exception records...' },
    { label: 'Audit Trail', desc: 'Generating audit trail...' },
    { label: 'Report', desc: 'Creating summary report...' },
    { label: 'Verification', desc: 'Verifying bundle integrity...' },
    { label: 'Finalizing', desc: 'Finalizing bundle...' },
  ]

  const handleGenerateBundle = () => {
    setShowProgress(true)
    setShowCreateModal(false)
    setProgress(0)
    setCurrentStepIndex(0)
    setElapsedTime('0s')
    let current = 0
    let seconds = 0

    const timerInterval = setInterval(() => {
      seconds += 1
      const mins = Math.floor(seconds / 60)
      const secs = seconds % 60
      setElapsedTime(`${mins}m ${secs}s`)
    }, 1000)

    const interval = setInterval(() => {
      current += Math.random() * 12
      const stepIndex = Math.floor((current / 100) * bundleSteps.length)
      if (stepIndex < bundleSteps.length) {
        setCurrentStepIndex(stepIndex)
        setCurrentStep(bundleSteps[stepIndex].label)
      }
      if (current >= 100) {
        clearInterval(interval)
        clearInterval(timerInterval)
        setProgress(100)
        setCurrentStepIndex(bundleSteps.length - 1)
        setCurrentStep('Complete!')
        setTimeout(() => {
          setShowProgress(false)
          setShowSummary(true)
        }, 800)
      } else {
        setProgress(Math.min(current, 99))
      }
    }, 300)
  }

  const filteredBundles = mockBundles.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesInstitution = !institutionFilter || b.institution === institutionFilter
    return matchesSearch && matchesInstitution
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-title-text mb-2">Audit Export</h1>
          <p className="text-content-text">Create and manage compliance audit bundles</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors"
        >
          + Create Bundle
        </button>
      </div>

      {/* Filters Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-title-text mb-4">Bundle Library Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-grey mb-2">Search</label>
            <input
              type="text"
              placeholder="Search bundles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-content-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-grey mb-2">Institution</label>
            <select
              value={institutionFilter}
              onChange={(e) => setInstitutionFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">All Institutions</option>
              <option value="Bank A">Bank A</option>
              <option value="Bank B">Bank B</option>
              <option value="Bank C">Bank C</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-grey mb-2">Date Range From</label>
            <input
              type="date"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-grey mb-2">Date Range To</label>
            <input
              type="date"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Bundles Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-light-grey border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Bundle Name</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Generated</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">By</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">For</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Period</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Institution</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Regulations</th>
              <th className="px-4 py-3 text-center font-semibold text-title-text">Executions</th>
              <th className="px-4 py-3 text-center font-semibold text-title-text">Obligations</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Size</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Hash</th>
              <th className="px-4 py-3 text-left font-semibold text-title-text">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredBundles.map(bundle => (
              <React.Fragment key={bundle.id}>
                <tr className="hover:bg-light-grey transition-colors">
                  <td className="px-4 py-3">
                    <button 
                      onClick={() => setExpandedBundle(expandedBundle === bundle.id ? null : bundle.id)}
                      className="font-semibold text-primary hover:text-primary-dark"
                    >
                      {bundle.name}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-xs text-grey">{bundle.timestamp}</td>
                  <td className="px-4 py-3 text-xs text-content-text">{bundle.generatedBy}</td>
                  <td className="px-4 py-3 text-xs text-content-text">{bundle.generatedFor}</td>
                  <td className="px-4 py-3 text-xs text-content-text">{bundle.period}</td>
                  <td className="px-4 py-3 text-xs text-content-text">{bundle.institution}</td>
                  <td className="px-4 py-3 text-xs text-content-text">{bundle.regulations}</td>
                  <td className="px-4 py-3 text-center text-xs font-semibold text-title-text">{bundle.executions}</td>
                  <td className="px-4 py-3 text-center text-xs font-semibold text-title-text">{bundle.obligations}</td>
                  <td className="px-4 py-3 text-xs font-medium text-content-text">{bundle.size}</td>
                  <td className="px-4 py-3 text-xs text-grey font-mono">{bundle.hash}</td>
                  <td className="px-4 py-3 text-xs space-x-2">
                    <button className="text-primary hover:text-primary-dark font-semibold">⬇ ZIP</button>
                    <button 
                      onClick={() => setSelectedBundle(bundle)}
                      className="text-primary hover:text-primary-dark font-semibold"
                    >
                      Summary
                    </button>
                    <button className="text-grey hover:text-title-text font-semibold">Verify</button>
                  </td>
                </tr>
                {/* Expanded Bundle Contents */}
                {expandedBundle === bundle.id && (
                  <tr className="bg-blue-50 border-t-2 border-blue-200">
                    <td colSpan="12" className="px-4 py-4">
                      <div className="space-y-2">
                        <h4 className="font-bold text-title-text text-sm mb-3">Bundle Contents - {bundle.name}</h4>
                        {bundle.files.map((file, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-white rounded border border-blue-200">
                            <div>
                              <div className="font-medium text-title-text text-sm">{file.name}</div>
                              <div className="text-xs text-grey">{file.count} records</div>
                            </div>
                            <div className="text-sm font-medium text-content-text">{file.size}</div>
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create New Bundle Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full p-8 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <h2 className="text-2xl font-bold text-title-text">Create New Bundle</h2>
              <button onClick={() => setShowCreateModal(false)} className="text-3xl text-grey hover:text-title-text">✕</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Bundle Name */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-title-text mb-2">Bundle Name *</label>
                <input
                  type="text"
                  value={bundleName}
                  onChange={(e) => setBundleName(e.target.value)}
                  placeholder="e.g., Q1 2024 Compliance Audit"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Institution */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Institution *</label>
                <select
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">-- Select Institution --</option>
                  <option value="Bank A">Bank A</option>
                  <option value="Bank B">Bank B</option>
                  <option value="Bank C">Bank C</option>
                </select>
              </div>

              {/* Generated For */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Generated For *</label>
                <select
                  value={generatedFor}
                  onChange={(e) => setGeneratedFor(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option>Internal Use</option>
                  <option>External Auditor</option>
                  <option>Regulatory Submission</option>
                  <option>Board of Directors</option>
                </select>
              </div>

              {/* Date From */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Date Range From *</label>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Date To */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Date Range To *</label>
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            {/* Regulations to Include */}
            <div>
              <label className="block text-sm font-semibold text-title-text mb-3">Regulations to Include *</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 border border-gray-300 rounded-lg bg-light-grey">
                {['GDPR', 'PCI-DSS', 'HIPAA', 'SOC2'].map(reg => (
                  <label key={reg} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedRegs.includes(reg)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedRegs([...selectedRegs, reg])
                        } else {
                          setSelectedRegs(selectedRegs.filter(r => r !== reg))
                        }
                      }}
                      className="w-4 h-4 accent-primary rounded"
                    />
                    <span className="text-sm text-content-text font-medium">{reg}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Include in Bundle */}
            <div>
              <label className="block text-sm font-semibold text-title-text mb-3">Include in Bundle</label>
              <div className="space-y-2">
                {[
                  { key: 'executionSummary', label: 'Execution Summary' },
                  { key: 'controlResults', label: 'Control Results & Evidence' },
                  { key: 'exceptions', label: 'Exceptions & Remediation' },
                  { key: 'auditTrail', label: 'Audit Trail' },
                  { key: 'statistics', label: 'Compliance Statistics' },
                  { key: 'traceability', label: 'Traceability Matrix' },
                ].map(item => (
                  <label key={item.key} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeComponents[item.key]}
                      onChange={(e) => setIncludeComponents({ ...includeComponents, [item.key]: e.target.checked })}
                      className="w-4 h-4 rounded accent-primary"
                    />
                    <span className="text-sm text-content-text">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Export Format */}
            <div>
              <label className="block text-sm font-semibold text-title-text mb-3">Export Format *</label>
              <div className="space-y-2">
                {['pdf', 'xlsx', 'zip'].map(format => (
                  <label key={format} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="exportFormat"
                      value={format}
                      checked={exportFormat === format}
                      onChange={(e) => setExportFormat(e.target.value)}
                      className="w-4 h-4 accent-primary"
                    />
                    <span className="text-sm text-content-text">
                      {format === 'pdf' ? 'PDF Document' : format === 'xlsx' ? 'Excel Spreadsheet' : 'ZIP Archive'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Notes (Optional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any notes or context for this bundle..."
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Estimated Size and Time */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div>
                <div className="text-sm text-grey mb-1">Estimated Size</div>
                <div className="text-lg font-bold text-title-text">~3.5 MB</div>
              </div>
              <div>
                <div className="text-sm text-grey mb-1">Estimated Generation Time</div>
                <div className="text-lg font-bold text-title-text">~2-3 minutes</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-6 py-2.5 text-content-text border border-gray-300 rounded-lg hover:bg-light-grey transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleGenerateBundle}
                disabled={!bundleName || !institution || !dateFrom || !dateTo || selectedRegs.length === 0}
                className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Generate Bundle
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bundle Generation Progress Modal */}
      {showProgress && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-8 space-y-6">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-2xl font-bold text-title-text mb-1">📦 Bundle Generation</h3>
              <p className="text-sm text-grey">{bundleName || 'Your audit bundle'}</p>
            </div>

            {/* Main Progress Bar */}
            <div className="space-y-4 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <ProgressBar
                percentage={Math.round(progress)}
                label="Overall Progress"
                showPercentage={true}
                variant={progress >= 100 ? 'success' : 'primary'}
                size="large"
                showLabel={true}
              />
            </div>

            {/* Step Information */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="text-xs text-grey mb-1">Current Step</div>
                <div className="text-sm font-bold text-title-text">{currentStepIndex + 1} of {bundleSteps.length}</div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                <div className="text-xs text-grey mb-1">Status</div>
                <div className="text-sm font-bold text-title-text">{currentStep}</div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="text-xs text-grey mb-1">Elapsed Time</div>
                <div className="text-sm font-bold text-title-text">⏱ {elapsedTime}</div>
              </div>
              <div className="p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                <div className="text-xs text-grey mb-1">Est. Remaining</div>
                <div className="text-sm font-bold text-title-text">~{Math.max(1, Math.round((100 - progress) / 15))}s</div>
              </div>
            </div>

            {/* Step Progress Visualization */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-title-text">Processing Steps</h4>
              <div className="space-y-2">
                {bundleSteps.map((step, idx) => {
                  const isCompleted = idx < currentStepIndex
                  const isCurrent = idx === currentStepIndex
                  const isPending = idx > currentStepIndex

                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                        isCompleted
                          ? 'bg-green-50 border-green-200'
                          : isCurrent
                          ? 'bg-blue-100 border-blue-300 shadow-sm'
                          : 'bg-light-grey border-gray-200 opacity-60'
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          isCompleted
                            ? 'bg-green-500 text-white'
                            : isCurrent
                            ? 'bg-blue-500 text-white animate-pulse'
                            : 'bg-grey text-white'
                        }`}
                      >
                        {isCompleted ? '✓' : isCurrent ? '●' : idx + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-title-text">{step.label}</p>
                        <p className="text-xs text-grey">{step.desc}</p>
                      </div>
                      {isCurrent && (
                        <div className="animate-spin">⚙️</div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Message */}
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200 flex items-center gap-3">
              <span className="text-lg">ℹ️</span>
              <p className="text-sm text-yellow-800">
                {progress >= 100
                  ? 'Bundle generation complete! Download will start shortly.'
                  : 'Please do not close this dialog while generation is in progress.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Bundle Summary Modal */}
      {showSummary && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="text-center">
              <div className="text-5xl mb-3">✓</div>
              <h3 className="text-2xl font-bold text-title-text mb-2">Bundle Generated Successfully!</h3>
              <p className="text-content-text">Your audit bundle is ready for download</p>
            </div>

            <div className="grid grid-cols-2 gap-4 p-6 bg-green-50 rounded-lg border border-green-200">
              <div>
                <div className="text-xs text-grey mb-1">Bundle Name</div>
                <div className="text-sm font-bold text-title-text">{bundleName}</div>
              </div>
              <div>
                <div className="text-xs text-grey mb-1">Total Size</div>
                <div className="text-sm font-bold text-title-text">3.2 MB</div>
              </div>
              <div>
                <div className="text-xs text-grey mb-1">Generation Time</div>
                <div className="text-sm font-bold text-title-text">{elapsedTime}</div>
              </div>
              <div>
                <div className="text-xs text-grey mb-1">Files Included</div>
                <div className="text-sm font-bold text-title-text">6 Files</div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-title-text">Bundle Contents:</p>
              <ul className="space-y-1 text-sm text-content-text">
                <li className="flex items-center gap-2">✓ Execution Summary Report</li>
                <li className="flex items-center gap-2">✓ Control Results & Evidence</li>
                <li className="flex items-center gap-2">✓ Exception Records</li>
                <li className="flex items-center gap-2">✓ Audit Trail Log</li>
                <li className="flex items-center gap-2">✓ Compliance Statistics</li>
                <li className="flex items-center gap-2">✓ Traceability Matrix</li>
              </ul>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => setShowSummary(false)}
                className="px-6 py-2 border border-gray-300 text-title-text rounded-lg hover:bg-light-grey transition-colors"
              >
                Close
              </button>
              <button className="flex-1 px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium flex items-center justify-center gap-2">
                ⬇ Download Bundle
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bundle Summary Modal */}
      {showSummary && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <h3 className="text-2xl font-bold text-title-text">Bundle Summary</h3>
              <button onClick={() => setShowSummary(false)} className="text-3xl text-grey hover:text-title-text">✕</button>
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="text-sm text-grey mb-1">Bundle Name</div>
              <div className="text-xl font-bold text-green-700">{bundleName}</div>
            </div>

            <button className="w-full px-4 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors">
              ⬇ Download Full Bundle
            </button>

            <div className="space-y-4">
              <h4 className="font-bold text-title-text">Summary Details</h4>
              
              <div className="bg-light-grey rounded-lg p-4 space-y-3">
                <div>
                  <div className="font-semibold text-title-text text-sm mb-2">Executive Summary</div>
                  <p className="text-sm text-content-text">This compliance audit bundle contains comprehensive execution results, control validation outcomes, and exception management records for the selected date range and regulations.</p>
                </div>

                <div className="border-t border-gray-300 pt-3">
                  <div className="font-semibold text-title-text text-sm mb-2">Regulatory Scope</div>
                  <p className="text-sm text-content-text">Coverage period and regulations included in this bundle for audit and compliance verification.</p>
                </div>

                <div className="border-t border-gray-300 pt-3">
                  <div className="font-semibold text-title-text text-sm mb-2">Execution Summary</div>
                  <p className="text-sm text-content-text">Complete summary of all compliance checks executed, results obtained, and any failures or errors encountered.</p>
                </div>

                <div className="border-t border-gray-300 pt-3">
                  <div className="font-semibold text-title-text text-sm mb-2">Exception Management</div>
                  <p className="text-sm text-content-text">All exceptions found during execution with their current status, remediation plans, and approval workflow.</p>
                </div>

                <div className="border-t border-gray-300 pt-3">
                  <div className="font-semibold text-title-text text-sm mb-2">Bundle Integrity</div>
                  <p className="text-sm text-content-text">Bundle verification hash and signature status to ensure document authenticity and integrity.</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowSummary(false)}
                className="flex-1 px-4 py-2.5 text-content-text border border-gray-300 rounded-lg hover:bg-light-grey transition-colors font-medium"
              >
                Close
              </button>
              <button
                onClick={() => setShowSummary(false)}
                className="flex-1 px-4 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium"
              >
                Back to Library
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bundle Summary Modal (for viewing existing bundles) */}
      {selectedBundle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <h3 className="text-2xl font-bold text-title-text">Bundle Summary</h3>
              <button onClick={() => setSelectedBundle(null)} className="text-3xl text-grey hover:text-title-text">✕</button>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="text-sm text-grey mb-1">Bundle Name</div>
              <div className="text-xl font-bold text-primary">{selectedBundle.name}</div>
            </div>

            <button className="w-full px-4 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors">
              ⬇ Download Full Bundle
            </button>

            <div className="bg-light-grey rounded-lg p-4 space-y-3">
              <div>
                <div className="font-semibold text-title-text text-sm mb-2">Executive Summary</div>
                <p className="text-sm text-content-text">Comprehensive audit bundle containing all execution results, control validations, and exception management records for regulatory compliance reporting.</p>
              </div>

              <div className="border-t border-gray-300 pt-3">
                <div className="font-semibold text-title-text text-sm mb-2">Regulatory Scope</div>
                <p className="text-sm text-content-text">Regulations: {selectedBundle.regulations} | Coverage Period: {selectedBundle.period}</p>
              </div>

              <div className="border-t border-gray-300 pt-3">
                <div className="font-semibold text-title-text text-sm mb-2">Statistics</div>
                <p className="text-sm text-content-text">Executions: {selectedBundle.executions} | Obligations: {selectedBundle.obligations} | Generated: {selectedBundle.timestamp}</p>
              </div>

              <div className="border-t border-gray-300 pt-3">
                <div className="font-semibold text-title-text text-sm mb-2">Bundle Integrity</div>
                <p className="text-sm text-content-text">Hash: {selectedBundle.hash} | Signature: Verified ✓ | Size: {selectedBundle.size}</p>
              </div>
            </div>

            <button
              onClick={() => setSelectedBundle(null)}
              className="w-full px-4 py-2.5 text-content-text border border-gray-300 rounded-lg hover:bg-light-grey transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
