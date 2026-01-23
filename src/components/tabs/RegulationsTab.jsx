import React, { useState } from 'react'

export default function RegulationsTab() {
  const [regulations, setRegulations] = useState([
    { id: 'REG-001', name: 'GDPR 2018', description: 'General Data Protection Regulation', version: '1.0', status: 'active', lastUpdated: '2026-01-10', obligations: 156 },
    { id: 'REG-002', name: 'HIPAA', description: 'Health Insurance Portability and Accountability Act', version: '2.1', status: 'active', lastUpdated: '2025-12-15', obligations: 89 },
    { id: 'REG-003', name: 'PCI-DSS', description: 'Payment Card Industry Data Security Standard', version: '3.5', status: 'active', lastUpdated: '2025-11-20', obligations: 124 },
    { id: 'REG-004', name: 'SOC2', description: 'System and Organization Controls', version: '1.2', status: 'draft', lastUpdated: '2026-01-05', obligations: 45 },
  ])

  const [searchTerm, setSearchTerm] = useState('')

  const filteredRegulations = regulations.filter(reg =>
    reg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reg.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-title-text mb-2">Regulations</h1>
        <p className="text-content-text">Manage regulatory frameworks and their obligations</p>
      </div>

      {/* Search and Actions */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-title-text mb-2">Search Regulations</label>
            <input 
              type="text"
              placeholder="Search by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">
            + Import Regulation
          </button>
        </div>
      </div>

      {/* Regulations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRegulations.map(reg => (
          <div key={reg.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-title-text">{reg.name}</h3>
                <p className="text-sm text-content-text mt-1">{reg.description}</p>
              </div>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                reg.status === 'active' ? 'bg-green-100 text-success' : 'bg-yellow-100 text-warning'
              }`}>
                {reg.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-gray-200 my-4">
              <div>
                <div className="text-xs text-content-text">Version</div>
                <div className="font-semibold text-title-text">{reg.version}</div>
              </div>
              <div>
                <div className="text-xs text-content-text">Last Updated</div>
                <div className="font-semibold text-title-text">{reg.lastUpdated}</div>
              </div>
            </div>

            <div className="mb-4">
              <div className="text-xs text-content-text mb-1">Obligations</div>
              <div className="text-2xl font-bold text-primary">{reg.obligations}</div>
            </div>

            <button className="w-full px-4 py-2 border border-primary text-primary rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium">
              Review Obligations
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
