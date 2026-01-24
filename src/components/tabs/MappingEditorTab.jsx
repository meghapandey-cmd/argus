import React, { useState } from 'react'
import { StepProgress } from '../ProgressBar'

const mockMappings = [
  { id: 'MAP-001', obligationId: 'OBL-001', statement: 'Maintain detailed records of all data processing activities', pattern: 'Threshold Check', dataSource: 'ProcessingLog', frequency: 'Daily', priority: 'High', lastExecuted: '2024-01-20 09:30', status: 'Success' },
  { id: 'MAP-002', obligationId: 'OBL-002', statement: 'Implement appropriate technical measures for security', pattern: 'Formula Check', dataSource: 'SecurityMetrics', frequency: 'Weekly', priority: 'Critical', lastExecuted: '2024-01-19 14:00', status: 'Success' },
  { id: 'MAP-003', obligationId: 'OBL-003', statement: 'Conduct Data Impact Assessment', pattern: 'Timeliness Check', dataSource: 'PIADatabase', frequency: 'Monthly', priority: 'High', lastExecuted: '2024-01-15 08:15', status: 'Failed' },
  { id: 'MAP-004', obligationId: 'OBL-004', statement: 'Document all security incidents within 24 hours', pattern: 'Timeliness Check', dataSource: 'IncidentLog', frequency: 'Daily', priority: 'Critical', lastExecuted: '2024-01-20 11:45', status: 'Success' },
  { id: 'MAP-005', obligationId: 'OBL-005', statement: 'Verify encryption on all data at rest', pattern: 'Formula Check', dataSource: 'EncryptionAudit', frequency: 'Weekly', priority: 'High', lastExecuted: '2024-01-18 06:00', status: 'Success' },
]

const ControlPatterns = [
  { id: 'threshold', name: 'Threshold Check', desc: 'Monitor metrics against defined thresholds' },
  { id: 'formula', name: 'Formula Check', desc: 'Validate data using complex formulas' },
  { id: 'timeliness', name: 'Timeliness Check', desc: 'Check compliance with time-based requirements' },
]

const getStatusBadge = (status) => {
  if (status === 'Success') return { bg: 'bg-green-100', text: 'text-green-700', label: '✓ Success' }
  if (status === 'Failed') return { bg: 'bg-red-100', text: 'text-red-700', label: '✗ Failed' }
  return { bg: 'bg-grey', text: 'text-white', label: status }
}

const StepIndicator = ({ currentStep }) => {
  const steps = [
    { num: 1, label: 'Pattern Recognition', desc: 'AI recommends control pattern' },
    { num: 2, label: 'Data Connection', desc: 'Select data source' },
    { num: 3, label: 'Validation', desc: 'Set parameters and test' },
    { num: 4, label: 'Summary', desc: 'Review and activate' },
  ]

  const stepInfo = [
    { label: 'Pattern' },
    { label: 'Connection' },
    { label: 'Validation' },
    { label: 'Summary' },
  ]

  return (
    <div className="space-y-4">
      {/* Visual step progress with enhanced styling */}
      <StepProgress
        currentStep={currentStep}
        totalSteps={4}
        steps={stepInfo}
        showStepLabels={true}
        showPercentage={false}
        variant="primary"
      />

      {/* Detailed step information */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {steps.map((step, idx) => (
          <div
            key={step.num}
            className={`p-3 rounded-lg border transition-all ${
              currentStep > step.num
                ? 'bg-green-50 border-green-300'
                : currentStep === step.num
                ? 'bg-blue-50 border-blue-300 shadow-md'
                : 'bg-gray-50 border-gray-300'
            }`}
          >
            <p className="text-xs font-bold text-title-text mb-1">
              {currentStep > step.num ? '✓' : '●'} {step.label}
            </p>
            <p className="text-xs text-grey leading-snug">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function MappingEditorTab() {
  const [view, setView] = useState('list')
  const [step, setStep] = useState(1)
  const [selectedObligation, setSelectedObligation] = useState('OBL-001: Maintain detailed records of all data processing activities')
  const [wizardData, setWizardData] = useState({
    selectedPattern: '',
    selectedTable: '',
    filterConditions: '',
    metricField: 'severity',
    thresholdValue: '',
    comparisonOperator: 'greater_than',
    executionFrequency: 'Daily',
    executionPriority: 'High',
  })
  const [testValue, setTestValue] = useState('')
  const [testResult, setTestResult] = useState(null)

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
    resetWizard()
  }

  const handleActivate = () => {
    alert('Mapping activated successfully!')
    setView('list')
    setStep(1)
    resetWizard()
  }

  const resetWizard = () => {
    setWizardData({
      selectedPattern: '',
      selectedTable: '',
      filterConditions: '',
      metricField: 'severity',
      thresholdValue: '',
      comparisonOperator: 'greater_than',
      executionFrequency: 'Daily',
      executionPriority: 'High',
    })
    setTestValue('')
    setTestResult(null)
  }

  const handleRunTest = () => {
    if (testValue && wizardData.thresholdValue) {
      const passed = testValue > wizardData.thresholdValue
      setTestResult({ passed, value: testValue, threshold: wizardData.thresholdValue })
    }
  }

  if (view === 'wizard') {
    return (
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-title-text mb-2">AI-Guided Control Mapping</h1>
          <p className="text-content-text">Map obligations to data sources with AI-recommended control patterns</p>
        </div>

        {/* Step Indicator */}
        <StepIndicator currentStep={step} />

        {/* Step 1: Select Control Pattern */}
        {step === 1 && (
          <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-title-text mb-2">Step 1: Select Control Pattern</h2>
              <p className="text-content-text text-sm mb-6">Choose how you want to validate this obligation</p>
              
              {/* Obligation Being Mapped */}
              <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-grey mb-1">Obligation being mapped:</p>
                <p className="text-sm font-semibold text-title-text">{selectedObligation}</p>
              </div>

              {/* Control Pattern Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ControlPatterns.map(pattern => (
                  <button
                    key={pattern.id}
                    onClick={() => handlePatternSelect(pattern.id)}
                    className={`p-6 rounded-lg border-2 transition-all text-left ${
                      wizardData.selectedPattern === pattern.id
                        ? 'border-primary bg-blue-50 shadow-md'
                        : 'border-gray-200 bg-white hover:border-primary/50 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center" style={{
                        borderColor: wizardData.selectedPattern === pattern.id ? '#2563eb' : '#d1d5db'
                      }}>
                        {wizardData.selectedPattern === pattern.id && (
                          <div className="w-3 h-3 bg-primary rounded-full" />
                        )}
                      </div>
                    </div>
                    <div className="font-bold text-title-text text-base mb-2">{pattern.name}</div>
                    <div className="text-sm text-grey leading-relaxed">{pattern.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Configure Data Source */}
        {step === 2 && (
          <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-title-text mb-2">Step 2: Configure Data Source</h2>
              <p className="text-content-text text-sm mb-6">Connect to your data source</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-3">Select Table *</label>
              <select
                value={wizardData.selectedTable}
                onChange={(e) => setWizardData({ ...wizardData, selectedTable: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">-- Select a table --</option>
                <option value="ProcessingLog">ProcessingLog</option>
                <option value="SecurityMetrics">SecurityMetrics</option>
                <option value="PIADatabase">PIADatabase</option>
                <option value="IncidentLog">IncidentLog</option>
                <option value="EncryptionAudit">EncryptionAudit</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-3">Table Schema Preview</label>
              <div className="p-4 bg-light-grey rounded-lg border border-gray-300 text-sm text-content-text font-mono leading-relaxed">
                <div className="text-grey text-xs mb-2">Columns available in selected table:</div>
                <div className="text-primary">id, timestamp, event_type, entity_id, status, severity, details, created_date</div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-title-text mb-3">Filter Conditions (Optional)</label>
              <input
                type="text"
                placeholder="e.g., status='active' AND severity > 5"
                value={wizardData.filterConditions}
                onChange={(e) => setWizardData({ ...wizardData, filterConditions: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
        )}

        {/* Step 3: Set Parameters */}
        {step === 3 && (
          <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-title-text mb-2">Step 3: Set Parameters</h2>
              <p className="text-content-text text-sm mb-6">Configure validation parameters for {wizardData.selectedPattern}</p>
            </div>

            {/* Threshold Check Parameters */}
            {wizardData.selectedPattern === 'threshold' && (
              <>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-title-text mb-3">Metric Field *</label>
                    <select
                      value={wizardData.metricField}
                      onChange={(e) => setWizardData({ ...wizardData, metricField: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="severity">Severity</option>
                      <option value="response_time">Response Time</option>
                      <option value="success_rate">Success Rate</option>
                      <option value="uptime">Uptime</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-title-text mb-3">Threshold Value *</label>
                    <input
                      type="number"
                      value={wizardData.thresholdValue}
                      onChange={(e) => setWizardData({ ...wizardData, thresholdValue: e.target.value })}
                      placeholder="e.g., 75"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-content-text placeholder-grey focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-title-text mb-3">Comparison Operator *</label>
                  <div className="space-y-2">
                    {[
                      { value: 'greater_than', label: 'Greater than (>)' },
                      { value: 'less_than', label: 'Less than (<)' },
                      { value: 'equal', label: 'Equal (=)' },
                      { value: 'not_equal', label: 'Not equal (≠)' },
                    ].map(op => (
                      <label key={op.value} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-light-grey rounded transition-colors">
                        <input
                          type="radio"
                          name="operator"
                          value={op.value}
                          checked={wizardData.comparisonOperator === op.value}
                          onChange={(e) => setWizardData({ ...wizardData, comparisonOperator: e.target.value })}
                          className="w-4 h-4 accent-primary"
                        />
                        <span className="text-sm text-content-text font-medium">{op.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Test Parameters */}
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="font-bold text-title-text mb-4 flex items-center gap-2">
                    <span>🧪</span>
                    Test Parameters (Optional)
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-title-text mb-2">Test Value</label>
                        <input
                          type="number"
                          placeholder="Enter a test value"
                          value={testValue}
                          onChange={(e) => setTestValue(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-title-text mb-2">Expected Result</label>
                        <div className={`p-2.5 rounded-lg text-sm text-center font-semibold ${
                          testResult ? (testResult.passed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700') : 'bg-light-grey text-grey'
                        }`}>
                          {testResult ? (testResult.passed ? '✓ PASS' : '✗ FAIL') : 'Run test to see result'}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleRunTest}
                      disabled={!testValue || !wizardData.thresholdValue}
                      className="w-full px-4 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      ▶ Run Test
                    </button>

                    {testResult && (
                      <div className={`p-4 rounded-lg border ${testResult.passed ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                        <p className="text-sm text-content-text">
                          Test value <strong>{testResult.value}</strong> is {testResult.passed ? '' : 'NOT '}
                          {wizardData.comparisonOperator === 'greater_than' ? 'greater than' :
                           wizardData.comparisonOperator === 'less_than' ? 'less than' :
                           wizardData.comparisonOperator === 'equal' ? 'equal to' : 'not equal to'} threshold <strong>{testResult.threshold}</strong>
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* Generic Parameters for other patterns */}
            {wizardData.selectedPattern && wizardData.selectedPattern !== 'threshold' && (
              <div className="p-4 bg-light-grey rounded-lg border border-gray-300 text-sm text-content-text">
                Parameters for {ControlPatterns.find(p => p.id === wizardData.selectedPattern)?.name} will be configured in this step.
              </div>
            )}
          </div>
        )}

        {/* Step 4: Validate & Activate */}
        {step === 4 && (
          <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-title-text mb-2">Step 4: Review & Activate</h2>
              <p className="text-content-text text-sm mb-6">Verify your mapping configuration before activation</p>
            </div>

            {/* Mapping Summary */}
            <div>
              <h3 className="text-sm font-bold text-title-text mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs">✓</span>
                Mapping Summary
              </h3>
              <div className="grid grid-cols-2 gap-4 p-4 bg-light-grey rounded-lg border border-gray-300 space-y-3">
                <div>
                  <div className="text-xs text-grey mb-1">Control Pattern:</div>
                  <div className="text-sm font-semibold text-title-text">{ControlPatterns.find(p => p.id === wizardData.selectedPattern)?.name || 'Not selected'}</div>
                </div>
                <div>
                  <div className="text-xs text-grey mb-1">Data Source:</div>
                  <div className="text-sm font-semibold text-title-text">{wizardData.selectedTable || 'Not selected'}</div>
                </div>
                <div>
                  <div className="text-xs text-grey mb-1">Threshold:</div>
                  <div className="text-sm font-semibold text-title-text">{wizardData.thresholdValue || '-'}</div>
                </div>
                <div>
                  <div className="text-xs text-grey mb-1">Operator:</div>
                  <div className="text-sm font-semibold text-title-text">
                    {wizardData.comparisonOperator === 'greater_than' ? '>' :
                     wizardData.comparisonOperator === 'less_than' ? '<' :
                     wizardData.comparisonOperator === 'equal' ? '=' : '≠'}
                  </div>
                </div>
              </div>
            </div>

            {/* Validation Results */}
            <div>
              <h3 className="text-sm font-bold text-title-text mb-3">Validation Results</h3>
              <div className="space-y-2">
                {[
                  { check: 'Pattern selection', pass: wizardData.selectedPattern !== '' },
                  { check: 'Data source configured', pass: wizardData.selectedTable !== '' },
                  { check: 'Parameters validated', pass: wizardData.thresholdValue !== '' },
                  { check: 'Test execution passed', pass: testResult?.passed || testResult === null },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-light-grey rounded-lg">
                    <span className={`text-lg font-bold ${item.pass ? 'text-green-600' : 'text-yellow-600'}`}>
                      {item.pass ? '✓' : '⚠'}
                    </span>
                    <span className="text-sm text-content-text">{item.check}</span>
                  </div>
                ))}
              </div>

              {/* Validation Success Alert */}
              {wizardData.selectedPattern && wizardData.selectedTable && wizardData.thresholdValue && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-700 font-medium">✓ All validation checks passed. This mapping is ready to activate.</p>
                </div>
              )}
            </div>

            {/* Execution Settings */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm font-bold text-title-text mb-4">Execution Settings</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-title-text mb-3">Execution Frequency</label>
                  <select
                    value={wizardData.executionFrequency}
                    onChange={(e) => setWizardData({ ...wizardData, executionFrequency: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
                    <option>Hourly</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-title-text mb-3">Execution Priority</label>
                  <select
                    value={wizardData.executionPriority}
                    onChange={(e) => setWizardData({ ...wizardData, executionPriority: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Wizard Navigation */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-center justify-between">
          {step === 1 ? (
            <button
              onClick={() => { setView('table'); setStep(1); resetWizard(); }}
              className="px-6 py-2.5 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors font-medium"
            >
              ✕ Cancel
            </button>
          ) : (
            <button
              onClick={handlePrevStep}
              disabled={step === 1}
              className="px-6 py-2.5 text-content-text border border-gray-300 rounded-lg hover:bg-light-grey disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              ← Previous
            </button>
          )}

          <div className="flex gap-3">
            <button
              onClick={handleSaveDraft}
              className="px-6 py-2.5 text-primary border border-primary rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Save Draft
            </button>
            
            {step < 4 ? (
              <button
                onClick={handleNextStep}
                disabled={
                  (step === 1 && !wizardData.selectedPattern) ||
                  (step === 2 && !wizardData.selectedTable) ||
                  (step === 3 && !wizardData.thresholdValue)
                }
                className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={handleActivate}
                disabled={!wizardData.selectedPattern || !wizardData.selectedTable || !wizardData.thresholdValue}
                className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                ✓ Activate Mapping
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
      {/* View Selection & Controls */}
      <div className="flex items-center justify-end">
        <button
          onClick={() => { setView('wizard'); setStep(1); resetWizard(); }}
          className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors"
        >
          + Create Mapping
        </button>
      </div>

      {/* Mappings Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-light-grey border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left font-semibold text-title-text">Status</th>
              <th className="px-6 py-4 text-left font-semibold text-title-text">Obligation</th>
              <th className="px-6 py-4 text-left font-semibold text-title-text">Control Pattern</th>
              <th className="px-6 py-4 text-left font-semibold text-title-text">Data Source</th>
              <th className="px-6 py-4 text-left font-semibold text-title-text">Frequency</th>
              <th className="px-6 py-4 text-left font-semibold text-title-text">Priority</th>
              <th className="px-6 py-4 text-left font-semibold text-title-text">Last Executed</th>
              <th className="px-6 py-4 text-left font-semibold text-title-text">Status</th>
              <th className="px-6 py-4 text-left font-semibold text-title-text">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {mockMappings.map(map => {
              const statusBadge = getStatusBadge(map.status)
              return (
                <tr key={map.id} className="hover:bg-light-grey transition-colors">
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                      ✓ Active
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-mono text-primary text-xs font-semibold">{map.obligationId}</div>
                    <div className="text-xs text-grey max-w-xs truncate mt-0.5">{map.statement}</div>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-title-text">{map.pattern}</td>
                  <td className="px-6 py-4 text-xs text-content-text">{map.dataSource}</td>
                  <td className="px-6 py-4 text-xs text-content-text font-medium">{map.frequency}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-semibold ${
                      map.priority === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {map.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-grey">{map.lastExecuted}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-semibold ${statusBadge.bg} ${statusBadge.text}`}>
                      {statusBadge.label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs space-x-2">
                    <button className="text-primary hover:text-primary-dark font-medium transition-colors">Edit</button>
                    <button className="text-grey hover:text-title-text font-medium transition-colors">History</button>
                    <button className="text-error hover:text-red-700 font-medium transition-colors">Deactivate</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
