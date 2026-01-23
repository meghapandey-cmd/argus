import React, { useState } from 'react'

const mockMappings = [
  { id: 'MAP-001', statement: 'Maintain detailed records of all data processing activities', pattern: 'Threshold Check', dataSource: 'ProcessingLog', frequency: 'Daily', priority: 'High', lastExecuted: '2024-01-20 09:30', status: 'Success' },
  { id: 'MAP-002', statement: 'Implement appropriate technical measures for security', pattern: 'Formula Check', dataSource: 'SecurityMetrics', frequency: 'Weekly', priority: 'Critical', lastExecuted: '2024-01-19 14:00', status: 'Success' },
  { id: 'MAP-003', statement: 'Conduct Data Impact Assessment', pattern: 'Timeliness Check', dataSource: 'PIADatabase', frequency: 'Monthly', priority: 'High', lastExecuted: '2024-01-15 08:15', status: 'Failed' },
]

const ControlPatterns = [
  { id: 'threshold', name: 'Threshold Check', desc: 'Monitor metrics against defined thresholds' },
  { id: 'formula', name: 'Formula Check', desc: 'Validate data using complex formulas' },
  { id: 'timeliness', name: 'Timeliness Check', desc: 'Check compliance with time-based requirements' },
]

export default function MappingEditorTab() {
  const [view, setView] = useState('list')
  const [step, setStep] = useState(1)
  const [wizardData, setWizardData] = useState({
    selectedPattern: '',
    selectedTable: '',
    filterConditions: '',
    metricField: '',
    thresholdValue: '',
    comparisonOperator: 'greater_than',
    executionFrequency: 'Daily',
    executionPriority: 'High',
  })
  const [testValue, setTestValue] = useState('')

  const handlePatternSelect = (patternId) => {
    setWizardData({ ...wizardData, selectedPattern: patternId })
  }

  const handleNextStep = () => {
    if (step < 4) setStep(step + 1)
  }

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSaveDraft = () => {
    alert('Mapping saved as draft')
    setView('list')
    setStep(1)
  }

  const handleActivate = () => {
    alert('Mapping activated successfully!')
    setView('list')
    setStep(1)
  }

  const progressPercentage = (step / 4) * 100

  if (view === 'wizard') {
    return (
      <div className="space-y-6">
        {/* Progress Bar */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-title-text">Mapping Wizard</h2>
            <span className="text-sm font-semibold text-primary">Step {step} of 4</span>
          </div>
          <div className="w-full bg-light-grey rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Step 1: Select Control Pattern */}
        {step === 1 && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-title-text mb-2">Step 1: Select Control Pattern</h3>
              <p className="text-sm text-grey mb-6">Choose the control pattern for this mapping</p>
              
              <div className="text-sm font-semibold text-title-text mb-4 p-3 bg-light-grey rounded">
                Obligation: Maintain detailed records of all data processing activities
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ControlPatterns.map(pattern => (
                  <button
                    key={pattern.id}
                    onClick={() => handlePatternSelect(pattern.id)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      wizardData.selectedPattern === pattern.id
                        ? 'border-primary bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-primary/50'
                    }`}
                  >
                    <div className="font-semibold text-title-text">{pattern.name}</div>
                    <div className="text-sm text-grey mt-2">{pattern.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Configure Data Source */}
        {step === 2 && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
            <h3 className="text-lg font-bold text-title-text">Step 2: Configure Data Source</h3>
            
            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Select Table</label>
              <select
                value={wizardData.selectedTable}
                onChange={(e) => setWizardData({ ...wizardData, selectedTable: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">-- Select a table --</option>
                <option value="ProcessingLog">ProcessingLog</option>
                <option value="SecurityMetrics">SecurityMetrics</option>
                <option value="PIADatabase">PIADatabase</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Table Schema Preview (Read-only)</label>
              <div className="p-4 bg-light-grey rounded-lg border border-gray-300 text-sm text-content-text font-mono">
                Columns: id, timestamp, event_type, entity_id, status, severity, details, created_date
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Filter Conditions (Optional)</label>
              <input
                type="text"
                placeholder="e.g., status='active' AND severity > 5"
                value={wizardData.filterConditions}
                onChange={(e) => setWizardData({ ...wizardData, filterConditions: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
        )}

        {/* Step 3: Set Parameters */}
        {step === 3 && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
            <h3 className="text-lg font-bold text-title-text">Step 3: Set Parameters</h3>
            
            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Metric Field</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20">
                <option>severity</option>
                <option>response_time</option>
                <option>success_rate</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Threshold Value</label>
              <input
                type="number"
                value={wizardData.thresholdValue}
                onChange={(e) => setWizardData({ ...wizardData, thresholdValue: e.target.value })}
                placeholder="Enter threshold value"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-3">Comparison Operator</label>
              <div className="space-y-2">
                {[
                  { value: 'greater_than', label: 'Greater than (>)' },
                  { value: 'less_than', label: 'Less than (<)' },
                  { value: 'equal', label: 'Equal (=)' },
                  { value: 'not_equal', label: 'Not equal (≠)' },
                ].map(op => (
                  <label key={op.value} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="operator"
                      value={op.value}
                      checked={wizardData.comparisonOperator === op.value}
                      onChange={(e) => setWizardData({ ...wizardData, comparisonOperator: e.target.value })}
                      className="w-4 h-4 accent-primary"
                    />
                    <span className="text-content-text">{op.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h4 className="font-semibold text-title-text mb-4">Test Parameters (Optional)</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-title-text mb-2">Test Value</label>
                  <input
                    type="number"
                    placeholder="Enter a test value"
                    value={testValue}
                    onChange={(e) => setTestValue(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-title-text mb-2">Expected Result</label>
                  <div className="p-3 bg-light-grey rounded-lg text-sm text-content-text">
                    {testValue && wizardData.thresholdValue ? `Test will ${testValue > wizardData.thresholdValue ? 'PASS' : 'FAIL'}` : 'Enter test value to see expected result'}
                  </div>
                </div>

                <button className="w-full px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors">
                  Run Test
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Validate & Activate */}
        {step === 4 && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
            <h3 className="text-lg font-bold text-title-text">Step 4: Validate & Activate</h3>
            
            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Mapping Summary</label>
              <div className="p-4 bg-light-grey rounded-lg border border-gray-300 text-sm text-content-text space-y-2">
                <div><strong>Pattern:</strong> {wizardData.selectedPattern}</div>
                <div><strong>Data Source:</strong> {wizardData.selectedTable}</div>
                <div><strong>Threshold:</strong> {wizardData.thresholdValue}</div>
                <div><strong>Operator:</strong> {wizardData.comparisonOperator}</div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-3">Validation Results</label>
              <div className="space-y-2">
                {[
                  { check: 'Pattern selection', pass: true },
                  { check: 'Data source configured', pass: true },
                  { check: 'Parameters validated', pass: true },
                  { check: 'Test execution passed', pass: false },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-light-grey rounded">
                    <span className={`text-lg ${item.pass ? 'text-success' : 'text-warning'}`}>
                      {item.pass ? '✓' : '⚠'}
                    </span>
                    <span className="text-sm text-content-text">{item.check}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Execution Frequency</label>
                <select
                  value={wizardData.executionFrequency}
                  onChange={(e) => setWizardData({ ...wizardData, executionFrequency: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option>Daily</option>
                  <option>Weekly</option>
                  <option>Monthly</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-title-text mb-2">Execution Priority</label>
                <select
                  value={wizardData.executionPriority}
                  onChange={(e) => setWizardData({ ...wizardData, executionPriority: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Wizard Navigation */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 flex items-center justify-between">
          <button
            onClick={handlePrevStep}
            disabled={step === 1}
            className="px-6 py-2 text-content-text border border-gray-300 rounded-lg hover:bg-light-grey disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
          >
            ← Back
          </button>

          <div className="flex gap-3">
            <button
              onClick={handleSaveDraft}
              className="px-6 py-2 text-primary border border-primary rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Save Draft
            </button>
            
            {step < 4 ? (
              <button
                onClick={handleNextStep}
                className="px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={handleActivate}
                className="px-6 py-2 bg-success hover:bg-green-700 text-white rounded-lg transition-colors font-medium"
              >
                ✓ Activate
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Mappings List View
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-title-text">Mappings</h2>
        <button
          onClick={() => { setView('wizard'); setStep(1); }}
          className="px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors"
        >
          + Create New Mapping
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-light-grey border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left font-semibold text-title-text">Status</th>
              <th className="px-6 py-3 text-left font-semibold text-title-text">Obligation</th>
              <th className="px-6 py-3 text-left font-semibold text-title-text">Control Pattern</th>
              <th className="px-6 py-3 text-left font-semibold text-title-text">Data Source</th>
              <th className="px-6 py-3 text-left font-semibold text-title-text">Frequency</th>
              <th className="px-6 py-3 text-left font-semibold text-title-text">Priority</th>
              <th className="px-6 py-3 text-left font-semibold text-title-text">Last Executed</th>
              <th className="px-6 py-3 text-left font-semibold text-title-text">Result</th>
              <th className="px-6 py-3 text-left font-semibold text-title-text">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {mockMappings.map(map => (
              <tr key={map.id} className="hover:bg-light-grey transition-colors">
                <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-success text-xs rounded font-semibold">Active</span></td>
                <td className="px-6 py-4"><div className="font-mono text-primary text-xs">{map.id}</div><div className="text-xs text-grey max-w-xs truncate">{map.statement}</div></td>
                <td className="px-6 py-4 text-xs">{map.pattern}</td>
                <td className="px-6 py-4 text-xs">{map.dataSource}</td>
                <td className="px-6 py-4 text-xs">{map.frequency}</td>
                <td className="px-6 py-4"><span className={`text-xs font-semibold px-2 py-1 rounded ${map.priority === 'Critical' ? 'bg-red-100 text-error' : 'bg-yellow-100 text-warning'}`}>{map.priority}</span></td>
                <td className="px-6 py-4 text-xs">{map.lastExecuted}</td>
                <td className="px-6 py-4"><span className={`text-xs font-semibold ${map.status === 'Success' ? 'text-success' : 'text-error'}`}>{map.status}</span></td>
                <td className="px-6 py-4 text-xs space-x-1">
                  <button className="text-primary hover:text-primary-dark font-medium">Edit</button>
                  <button className="text-grey hover:text-title-text font-medium">History</button>
                  <button className="text-error hover:text-red-700 font-medium">Deactivate</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
