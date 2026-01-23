import React from 'react'

export default function AnalyticsTab() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-title-text mb-2">Analytics & Insights</h1>
        <p className="text-content-text">Predictive analytics and trend analysis powered by AI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-bold text-title-text mb-4">📈 CPU Trend (24h)</h2>
          <div className="h-40 bg-light-grey rounded-lg flex items-end gap-1 p-2 mb-4">
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-primary to-primary-light rounded-sm opacity-70 hover:opacity-100 transition-opacity"
                style={{ height: `${Math.sin(i / 5) * 50 + 60}%` }}
              />
            ))}
          </div>
          <div className="text-xs text-content-text">Average: 45% | Peak: 78%</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-bold text-title-text mb-4">🔮 AI Prediction</h2>
          <div className="space-y-3">
            <div className="p-3 bg-light-grey rounded-lg">
              <div className="flex justify-between text-sm mb-1 text-title-text">
                <span>Peak Load Expected</span>
                <span className="text-primary-light font-semibold">Next 2h</span>
              </div>
              <div className="text-xs text-content-text">Confidence: 87%</div>
            </div>
            <div className="p-3 bg-light-grey rounded-lg">
              <div className="flex justify-between text-sm mb-1 text-title-text">
                <span>Capacity Planning</span>
                <span className="text-warning font-semibold">Scale 10%</span>
              </div>
              <div className="text-xs text-content-text">Recommendation to prevent bottleneck</div>
            </div>
            <div className="p-3 bg-light-grey rounded-lg">
              <div className="flex justify-between text-sm mb-1 text-title-text">
                <span>Cost Savings</span>
                <span className="text-success font-semibold">$450/month</span>
              </div>
              <div className="text-xs text-content-text">By optimizing instance types</div>
            </div>
          </div>
        </div>
      </div>

      {/* Response Time Analytics */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-lg font-bold text-title-text mb-4">⏱️ Response Time Distribution</h2>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-2 text-title-text">
              <span>&lt;100ms (Excellent)</span>
              <span className="text-success">68%</span>
            </div>
            <div className="w-full bg-light-grey rounded-full h-3">
              <div className="bg-success h-3 rounded-full" style={{ width: '68%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2 text-title-text">
              <span>100-500ms (Good)</span>
              <span className="text-primary">24%</span>
            </div>
            <div className="w-full bg-light-grey rounded-full h-3">
              <div className="bg-primary h-3 rounded-full" style={{ width: '24%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2 text-title-text">
              <span>&gt;500ms (Slow)</span>
              <span className="text-error">8%</span>
            </div>
            <div className="w-full bg-light-grey rounded-full h-3">
              <div className="bg-error h-3 rounded-full" style={{ width: '8%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
