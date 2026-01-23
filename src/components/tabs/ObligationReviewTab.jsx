import React, { useState } from 'react'

const mockObligations = [
  { id: 'OBL-001', statement: 'Maintain detailed records of all data processing activities', confidence: 95, status: 'pending', version: 'v2.1', article: 'Art. 28' },
  { id: 'OBL-002', statement: 'Implement appropriate technical and organizational measures for security', confidence: 87, status: 'reviewed', version: 'v1.0', article: 'Art. 32' },
  { id: 'OBL-003', statement: 'Conduct Data Impact Assessment before processing', confidence: 92, status: 'pending', version: 'v2.0', article: 'Art. 35' },
  { id: 'OBL-004', statement: 'Notify data subjects of any personal data breach', confidence: 88, status: 'reviewed', version: 'v1.5', article: 'Art. 34' },
  { id: 'OBL-005', statement: 'Appoint Data Protection Officer when required', confidence: 90, status: 'pending', version: 'v1.0', article: 'Art. 37' },
]

const TriggerTypeOptions = ['Scheduled Execution', 'On Demand', 'Threshold Breach', 'Event-Based']

export default function ObligationReviewTab() {
  const [statusFilter, setStatusFilter] = useState('all')
  const [confidenceFilter, setConfidenceFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedObligation, setSelectedObligation] = useState(null)
  const [showReviewModal, setShowReviewModal] = useState(false)

  // Filter logic
  const filtered = mockObligations.filter(o => {
    const matchStatus = statusFilter === 'all' || o.status === statusFilter
    const matchConfidence = confidenceFilter === 'all' || 
      (confidenceFilter === 'high' && o.confidence >= 90) ||
      (confidenceFilter === 'medium' && o.confidence >= 70 && o.confidence < 90) ||
      (confidenceFilter === 'low' && o.confidence < 70)
    const matchSearch = o.statement.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.id.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchStatus && matchConfidence && matchSearch
  })

  const handleReview = (obligation) => {
    setSelectedObligation({ ...obligation })
    setShowReviewModal(true)
  }

  const handleApprove = () => {
    setShowReviewModal(false)
    alert(`Obligation ${selectedObligation.id} approved`)
  }

  const pendingCount = mockObligations.filter(o => o.status === 'pending').length

  return (
    <div className="space-y-6">
      {/* Summary Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          <div>
            <div className="text-sm text-grey mb-1">Regulation</div>
            <div className="font-semibold text-title-text">GDPR</div>
          </div>
          <div>
            <div className="text-sm text-grey mb-1">Article Reference</div>
            <div className="font-semibold text-title-text">Art. 5-39</div>
          </div>
          <div>
            <div className="text-sm text-grey mb-1">Extraction Timestamp</div>
            <div className="font-semibold text-title-text text-sm">2024-01-20 14:32</div>
          </div>
          <div>
            <div className="text-sm text-grey mb-1">Total Obligations</div>
            <div className="font-semibold text-title-text text-lg">{mockObligations.length}</div>
          </div>
          <div>
            <div className="text-sm text-grey mb-1">Pending Review</div>
            <div className="font-semibold text-error text-lg">{pendingCount}</div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold text-title-text mb-2">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending Review</option>
              <option value="reviewed">Reviewed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-title-text mb-2">Confidence Level</label>
            <select
              value={confidenceFilter}
              onChange={(e) => setConfidenceFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="all">All Levels</option>
              <option value="high">High (90%+)</option>
              <option value="medium">Medium (70-90%)</option>
              <option value="low">Low (&lt;70%)</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-title-text mb-2">Search</label>
            <input
              type="text"
              placeholder="Search by ID or statement..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>
      </div>

      {/* Obligations Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-light-grey border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-title-text">Obligation ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-title-text">Statement</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-title-text">Confidence</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-title-text">Status</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-title-text">Version</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-title-text">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filtered.map(obl => (
              <tr key={obl.id} className="hover:bg-light-grey transition-colors">
                <td className="px-6 py-4 text-sm font-mono text-primary">{obl.id}</td>
                <td className="px-6 py-4 text-sm text-content-text max-w-xs truncate">{obl.statement}</td>
                <td className="px-6 py-4 text-center">
                  <span className={`text-sm font-semibold ${
                    obl.confidence >= 90 ? 'text-success' : 
                    obl.confidence >= 70 ? 'text-warning' : 
                    'text-error'
                  }`}>
                    {obl.confidence}%
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    obl.status === 'reviewed' 
                      ? 'bg-green-100 text-success' 
                      : 'bg-yellow-100 text-warning'
                  }`}>
                    {obl.status === 'reviewed' ? '✓ Reviewed' : 'Pending'}
                  </span>
                </td>
                <td className="px-6 py-4 text-center text-sm text-content-text">{obl.version}</td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => handleReview(obl)}
                    className="px-3 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    Review
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filtered.length === 0 && (
          <div className="px-6 py-12 text-center text-grey">
            <div className="text-lg font-semibold mb-2">No obligations found</div>
            <div className="text-sm">Try adjusting your filters or search term</div>
          </div>
        )}
      </div>

      {/* Review Modal */}
      {showReviewModal && selectedObligation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-light-grey border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-xl font-bold text-title-text">Review Obligation</h3>
              <button
                onClick={() => setShowReviewModal(false)}
                className="text-grey hover:text-title-text text-2xl"
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5">
              {/* Original Clause */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Original Clause (Read-only)</label>
                <textarea
                  value={selectedObligation.statement}
                  readOnly
                  className="w-full px-4 py-3 bg-light-grey border border-gray-300 rounded-lg text-content-text resize-none h-20"
                />
              </div>

              {/* Obligation Statement */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Obligation Statement</label>
                <textarea
                  value={selectedObligation.statement}
                  onChange={(e) => setSelectedObligation({ ...selectedObligation, statement: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text focus:ring-2 focus:ring-primary/20 resize-none h-20"
                />
              </div>

              {/* Entity Scope */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Entity Scope</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text focus:ring-2 focus:ring-primary/20 bg-white">
                  <option>Organization-wide</option>
                  <option>Department Level</option>
                  <option>Specific Process</option>
                </select>
              </div>

              {/* Trigger Type */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-3">Trigger Type</label>
                <div className="space-y-2">
                  {TriggerTypeOptions.map(option => (
                    <label key={option} className="flex items-center gap-3 cursor-pointer">
                      <input type="radio" name="trigger" defaultChecked={option === 'Scheduled Execution'} className="w-4 h-4 accent-primary" />
                      <span className="text-content-text">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Trigger Details */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Trigger Details</label>
                <input
                  type="text"
                  placeholder="e.g., Monthly on first Monday"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Parameters */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Parameters (JSON)</label>
                <textarea
                  placeholder='{"threshold": 95, "timeout": 300}'
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text font-mono text-sm placeholder-grey focus:ring-2 focus:ring-primary/20 resize-none h-24"
                />
              </div>

              {/* Data Requirements */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Data Requirements</label>
                <input
                  type="text"
                  placeholder="Specify required data sources and fields"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Suggested Control Pattern */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Suggested Control Pattern</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text focus:ring-2 focus:ring-primary/20 bg-white">
                  <option>Threshold Check</option>
                  <option>Formula Check</option>
                  <option>Timeliness Check</option>
                </select>
              </div>

              {/* Review Notes */}
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Review Notes</label>
                <textarea
                  placeholder="Add any notes or comments about this obligation..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:ring-2 focus:ring-primary/20 resize-none h-24"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-light-grey border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowReviewModal(false)}
                className="px-4 py-2 text-content-text hover:bg-gray-200 rounded-lg transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleApprove}
                className="px-6 py-2 bg-success hover:bg-green-700 text-white rounded-lg transition-colors font-medium"
              >
                ✓ Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
