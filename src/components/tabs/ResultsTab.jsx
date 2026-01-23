import React, { useState } from 'react'

const mockControls = [
  { id: 'CTL-001', obligationId: 'OBL-001', statement: 'Maintain detailed records', article: 'Art. 28', timestamp: '2024-01-20 10:30', duration: '2.5s', status: 'passed', pattern: 'Threshold Check', dataSource: 'ProcessingLog', evidence: '{"records_found": 1250, "compliance": 98}' },
  { id: 'CTL-002', obligationId: 'OBL-002', statement: 'Implement security measures', article: 'Art. 32', timestamp: '2024-01-20 10:32', duration: '3.2s', status: 'failed', pattern: 'Formula Check', dataSource: 'SecurityMetrics', evidence: '{"encryption": 89, "required": 95}' },
  { id: 'CTL-003', obligationId: 'OBL-003', statement: 'Conduct Data Impact Assessment', article: 'Art. 35', timestamp: '2024-01-20 10:35', duration: '1.8s', status: 'passed', pattern: 'Timeliness Check', dataSource: 'PIADatabase', evidence: '{"assessments": 45, "ontime": 100}' },
]

export default function ResultsTab() {
  const [expandedControl, setExpandedControl] = useState(null)
  const [showFilter, setShowFilter] = useState('All')
  const [showExceptionModal, setShowExceptionModal] = useState(false)
  const [showTrendModal, setShowTrendModal] = useState(false)
  const [selectedControl, setSelectedControl] = useState(null)
  const [exceptionAction, setExceptionAction] = useState('Request Remediation')
  const [justification, setJustification] = useState('')
  const [remediationDeadline, setRemediationDeadline] = useState('')
  const [responsibleParty, setResponsibleParty] = useState('')
  const [approvalRequired, setApprovalRequired] = useState({
    manager: false,
    cfo: false,
    compliance: false,
  })

  const filtered = mockControls.filter(c => {
    if (showFilter === 'Failed Only') return c.status === 'failed'
    if (showFilter === 'Passed Only') return c.status === 'passed'
    return true
  })

  return (
    <div className="space-y-6">
      {/* Execution Summary */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-title-text mb-4">Execution Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: 'Institution', value: 'Bank A' },
            { label: 'Execution Date', value: '2024-01-20' },
            { label: 'Executed Timestamp', value: '10:30:45' },
            { label: 'Duration', value: '12.4s' },
            { label: 'Overall Status', value: 'Completed' },
          ].map((item, i) => (
            <div key={i}>
              <div className="text-sm text-grey mb-1">{item.label}</div>
              <div className="font-semibold text-title-text">{item.value}</div>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
          {[
            { label: 'Executed', value: '45', color: 'primary' },
            { label: 'Passed', value: '42', color: 'success' },
            { label: 'Failed', value: '3', color: 'error' },
            { label: 'Errors', value: '0', color: 'warning' },
            { label: 'Pass Rate', value: '93.3%', color: 'primary' },
          ].map((item, i) => (
            <div key={i} className={`p-4 rounded-lg bg-light-grey border border-gray-200`}>
              <div className="text-sm text-grey mb-1">{item.label}</div>
              <div className={`text-2xl font-bold text-${item.color}`}>{item.value}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
          <button className="px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm rounded-lg transition-colors font-medium">
            ⬇ Download Full Report
          </button>
          <button className="px-4 py-2 text-primary border border-primary text-sm rounded-lg hover:bg-blue-50 transition-colors font-medium">
            📊 Export to Excel
          </button>
          <button className="px-4 py-2 text-grey border border-gray-300 text-sm rounded-lg hover:bg-light-grey transition-colors font-medium">
            📋 View Audit Trail
          </button>
        </div>
      </div>

      {/* Control Results Filter */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-title-text">Control Results</h2>
          <select
            value={showFilter}
            onChange={(e) => setShowFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option>All</option>
            <option>Failed Only</option>
            <option>Passed Only</option>
          </select>
        </div>
      </div>

      {/* Control Results Cards */}
      <div className="space-y-4">
        {filtered.map(control => (
          <div key={control.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            {/* Card Header */}
            <button
              onClick={() => setExpandedControl(expandedControl === control.id ? null : control.id)}
              className="w-full px-6 py-4 bg-light-grey border-b border-gray-200 flex items-center justify-between hover:bg-gray-300 transition-colors text-left"
            >
              <div className="flex items-center gap-4 flex-1">
                <span className={`text-lg font-bold ${control.status === 'passed' ? 'text-success' : 'text-error'}`}>
                  {control.status === 'passed' ? '✓' : '✕'}
                </span>
                <div>
                  <div className="font-mono text-primary text-sm">{control.obligationId}</div>
                  <div className="text-title-text font-semibold">{control.statement}</div>
                  <div className="text-xs text-grey">{control.article}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-grey">{control.timestamp}</div>
                <div className="text-xs text-grey">{control.duration}</div>
              </div>
            </button>

            {/* Card Body (Expanded) */}
            {expandedControl === control.id && (
              <div className="px-6 py-4 space-y-4 bg-white">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-grey mb-1">Control Pattern</div>
                    <div className="font-semibold text-title-text">{control.pattern}</div>
                  </div>
                  <div>
                    <div className="text-sm text-grey mb-1">Data Source</div>
                    <div className="font-semibold text-title-text">{control.dataSource}</div>
                  </div>
                </div>

                <div>
                  <div className="text-sm text-grey mb-2">Evidence (JSON)</div>
                  <div className="p-3 bg-light-grey rounded font-mono text-xs text-content-text overflow-x-auto">
                    {control.evidence}
                  </div>
                </div>

                {control.status === 'failed' && (
                  <>
                    <div className="p-3 bg-red-50 border border-red-200 rounded">
                      <div className="text-sm font-semibold text-error mb-2">Violation Details</div>
                      <div className="text-sm text-content-text">Encryption level is below threshold (89% actual vs 95% required)</div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => {
                          setSelectedControl(control)
                          setShowExceptionModal(true)
                        }}
                        className="px-4 py-2 bg-error hover:bg-red-700 text-white text-sm rounded-lg transition-colors font-medium"
                      >
                        ⚙ Exception Actions
                      </button>
                      <button
                        onClick={() => {
                          setSelectedControl(control)
                          setShowTrendModal(true)
                        }}
                        className="px-4 py-2 text-primary border border-primary text-sm rounded-lg hover:bg-blue-50 transition-colors font-medium"
                      >
                        📈 Historical Trend
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Exception Management Modal */}
      {showExceptionModal && selectedControl && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-title-text">Exception Management</h3>
              <button onClick={() => setShowExceptionModal(false)} className="text-2xl text-grey hover:text-title-text">✕</button>
            </div>

            <div>
              <div className="text-sm text-grey mb-1">Obligation ID</div>
              <div className="font-semibold text-title-text">{selectedControl.obligationId}</div>
            </div>

            <div>
              <div className="text-sm text-grey mb-1">Detected Timestamp</div>
              <div className="font-semibold text-title-text">{selectedControl.timestamp}</div>
            </div>

            <div>
              <div className="text-sm text-grey mb-2">Violation Summary (Read-only)</div>
              <div className="p-3 bg-light-grey rounded text-sm text-content-text">Encryption level below required threshold</div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Issue Description</label>
              <textarea
                placeholder="Describe the issue in detail..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none h-20"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Gap Analysis</label>
              <textarea
                placeholder="Analyze the gap between actual and required state..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none h-20"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-3">Exception Action *</label>
              <div className="space-y-2">
                {['Accept', 'Request Remediation', 'Escalate'].map(action => (
                  <label key={action} className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="radio" 
                      name="action" 
                      value={action}
                      checked={exceptionAction === action}
                      onChange={(e) => setExceptionAction(e.target.value)}
                      className="w-4 h-4 accent-primary" 
                    />
                    <span className="text-sm text-content-text">{action}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Justification *</label>
              <textarea
                placeholder="Provide justification for the exception action..."
                value={justification}
                onChange={(e) => setJustification(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none h-24"
              />
            </div>

            {(exceptionAction === 'Request Remediation' || exceptionAction === 'Escalate') && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-title-text mb-2">Remediation Deadline</label>
                  <input
                    type="date"
                    value={remediationDeadline}
                    onChange={(e) => setRemediationDeadline(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-title-text mb-2">Responsible Party</label>
                  <select
                    value={responsibleParty}
                    onChange={(e) => setResponsibleParty(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">-- Select responsible party --</option>
                    <option value="IT Manager">IT Manager</option>
                    <option value="Security Lead">Security Lead</option>
                    <option value="Compliance Officer">Compliance Officer</option>
                    <option value="Department Head">Department Head</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-semibold text-title-text mb-3">Approval Required</label>
              <div className="space-y-2">
                {['manager', 'cfo', 'compliance'].map(approval => (
                  <label key={approval} className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={approvalRequired[approval]}
                      onChange={(e) => setApprovalRequired({ ...approvalRequired, [approval]: e.target.checked })}
                      className="w-4 h-4 accent-primary rounded"
                    />
                    <span className="text-sm text-content-text">
                      {approval === 'manager' ? 'Manager Approval' : 
                       approval === 'cfo' ? 'CFO Approval' : 
                       'Compliance Approval'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => setShowExceptionModal(false)}
                className="flex-1 px-4 py-2 text-content-text border border-gray-300 rounded-lg hover:bg-light-grey transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowExceptionModal(false)
                  alert('Exception action submitted')
                }}
                className="flex-1 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium"
              >
                Submit Decision
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Historical Trend Modal */}
      {showTrendModal && selectedControl && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-lg w-full p-6 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-title-text">Historical Trend</h3>
              <button onClick={() => setShowTrendModal(false)} className="text-2xl text-grey hover:text-title-text">✕</button>
            </div>

            <div>
              <div className="text-sm text-grey mb-1">Obligation ID</div>
              <div className="font-semibold text-title-text">{selectedControl.obligationId} - {selectedControl.statement}</div>
            </div>

            <div>
              <div className="text-sm text-grey mb-2">Period Covered</div>
              <div className="text-sm text-content-text">Last 30 days (2024-01-20 - 2023-12-21)</div>
            </div>

            <div className="bg-light-grey rounded-lg p-6 h-48 flex items-center justify-center">
              <div className="text-center text-content-text">
                <div className="text-3xl mb-2">📈</div>
                <div className="text-sm">Chart showing trend over 30 days</div>
                <div className="text-xs text-grey mt-2">Threshold line at 95% | Current: 89%</div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-title-text mb-3">Summary Statistics</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Days Below Threshold', value: '12' },
                  { label: 'Previous Violations', value: '3' },
                  { label: 'Average Value', value: '91.2%' },
                  { label: 'Min/Max Values', value: '78% / 96%' },
                ].map((stat, i) => (
                  <div key={i} className="p-3 bg-light-grey rounded">
                    <div className="text-xs text-grey">{stat.label}</div>
                    <div className="font-semibold text-title-text">{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowTrendModal(false)}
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
