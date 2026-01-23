import React, { useState } from 'react'

export default function RegulationIntegrationTab() {
  const [regulations, setRegulations] = useState([
    { id: 'REG-001', title: 'GDPR 2018', version: '1.0', status: 'active', uploadDate: '2026-01-10', obligationsCount: 156 },
    { id: 'REG-002', title: 'HIPAA', version: '2.1', status: 'active', uploadDate: '2025-12-15', obligationsCount: 89 },
    { id: 'REG-003', title: 'PCI-DSS', version: '3.5', status: 'active', uploadDate: '2025-11-20', obligationsCount: 124 },
    { id: 'REG-004', title: 'SOC2 Type II', version: '1.2', status: 'draft', uploadDate: '2026-01-05', obligationsCount: 45 },
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortBy, setSortBy] = useState('uploadDate')
  const [formData, setFormData] = useState({
    file: null,
    title: '',
    jurisdiction: '',
    regulationType: '',
    effectiveDate: '',
    primaryArticles: '',
  })
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)

  // Filter and sort regulations
  let filteredRegulations = regulations.filter(reg => {
    const matchesSearch = reg.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || reg.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // Sort regulations
  if (sortBy === 'title') {
    filteredRegulations.sort((a, b) => a.title.localeCompare(b.title))
  } else if (sortBy === 'uploadDate') {
    filteredRegulations.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
  } else if (sortBy === 'status') {
    filteredRegulations.sort((a, b) => a.status.localeCompare(b.status))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData(prev => ({ ...prev, file }))
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!formData.file || !formData.title || !formData.jurisdiction) {
      alert('Please fill in required fields')
      return
    }

    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 95) {
          clearInterval(interval)
          return prev
        }
        return prev + Math.random() * 30
      })
    }, 300)

    // Simulate upload completion after 2 seconds
    setTimeout(() => {
      clearInterval(interval)
      setUploadProgress(100)
      
      // Add new regulation to list
      const newRegulation = {
        id: `REG-${String(regulations.length + 1).padStart(3, '0')}`,
        title: formData.title,
        version: '1.0',
        status: 'draft',
        uploadDate: new Date().toISOString().split('T')[0],
        obligationsCount: 0,
      }
      
      setRegulations(prev => [newRegulation, ...prev])
      
      // Reset form
      setTimeout(() => {
        setFormData({
          file: null,
          title: '',
          jurisdiction: '',
          regulationType: '',
          effectiveDate: '',
          primaryArticles: '',
        })
        setUploadProgress(0)
        setIsUploading(false)
      }, 500)
    }, 2000)
  }

  const handleCancel = () => {
    setFormData({
      file: null,
      title: '',
      jurisdiction: '',
      regulationType: '',
      effectiveDate: '',
      primaryArticles: '',
    })
    setUploadProgress(0)
    setIsUploading(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-title-text mb-2">Regulation Integration</h1>
        <p className="text-content-text">Upload and manage regulatory frameworks</p>
      </div>

      {/* Section A: Upload Form */}
      <div className="bg-white border border-gray-200 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-title-text mb-6">Upload New Regulation</h2>
        
        <form onSubmit={handleUpload} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* File Upload */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-title-text mb-3">Regulation Document *</label>
              <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer group">
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={isUploading}
                />
                <div className="pointer-events-none">
                  <svg className="mx-auto h-12 w-12 text-grey mb-3" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v28a4 4 0 004 4h24a4 4 0 004-4V20m-8-12v12m0 0l-3-3m3 3l3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <p className="text-sm font-medium text-title-text">
                    {formData.file ? formData.file.name : 'Drop file here or click to select'}
                  </p>
                  <p className="text-xs text-grey mt-1">PDF, DOC, DOCX supported (max 50MB)</p>
                </div>
              </div>
            </div>

            {/* Regulation Title */}
            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Regulation Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., GDPR 2018, HIPAA, PCI-DSS"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                disabled={isUploading}
              />
            </div>

            {/* Jurisdiction */}
            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Jurisdiction *</label>
              <select
                name="jurisdiction"
                value={formData.jurisdiction}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                disabled={isUploading}
              >
                <option value="">Select jurisdiction...</option>
                <option value="EU">European Union</option>
                <option value="US">United States</option>
                <option value="UK">United Kingdom</option>
                <option value="CA">Canada</option>
                <option value="AU">Australia</option>
                <option value="GLOBAL">Global</option>
              </select>
            </div>

            {/* Regulation Type */}
            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Regulation Type *</label>
              <select
                name="regulationType"
                value={formData.regulationType}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                disabled={isUploading}
              >
                <option value="">Select type...</option>
                <option value="data-protection">Data Protection</option>
                <option value="financial">Financial Services</option>
                <option value="healthcare">Healthcare</option>
                <option value="security">Information Security</option>
                <option value="compliance">General Compliance</option>
              </select>
            </div>

            {/* Effective Date */}
            <div>
              <label className="block text-sm font-semibold text-title-text mb-2">Effective Date</label>
              <input
                type="date"
                name="effectiveDate"
                value={formData.effectiveDate}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                disabled={isUploading}
              />
            </div>

            {/* Primary Articles */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-title-text mb-2">Primary Articles (Optional)</label>
              <textarea
                name="primaryArticles"
                value={formData.primaryArticles}
                onChange={handleInputChange}
                placeholder="e.g., Article 32 (Security of Processing), Article 33 (Notification of a Personal Data Breach)"
                rows="3"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                disabled={isUploading}
              />
            </div>
          </div>

          {/* Upload Progress */}
          {isUploading && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-title-text">Uploading and processing document...</span>
                <span className="text-sm text-grey">{Math.round(uploadProgress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={handleCancel}
              disabled={isUploading}
              className="px-6 py-2.5 border border-gray-300 text-title-text rounded-lg hover:bg-light-grey transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUploading || !formData.file}
              className="px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50"
            >
              {isUploading ? 'Uploading...' : 'Upload Regulation'}
            </button>
          </div>
        </form>
      </div>

      {/* Section B: Regulation Library */}
      <div className="bg-white border border-gray-200 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-title-text mb-6">Regulation Library</h2>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Search Box */}
          <div>
            <input
              type="text"
              placeholder="Search regulations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="uploadDate">Sort by Upload Date</option>
              <option value="title">Sort by Title</option>
              <option value="status">Sort by Status</option>
            </select>
          </div>
        </div>

        {/* Regulations Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-light-grey">
                <th className="px-4 py-3 text-left font-semibold text-title-text">Title</th>
                <th className="px-4 py-3 text-left font-semibold text-title-text">Version</th>
                <th className="px-4 py-3 text-left font-semibold text-title-text">Status</th>
                <th className="px-4 py-3 text-left font-semibold text-title-text">Upload Date</th>
                <th className="px-4 py-3 text-center font-semibold text-title-text">Obligations</th>
                <th className="px-4 py-3 text-right font-semibold text-title-text">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredRegulations.length > 0 ? (
                filteredRegulations.map(reg => (
                  <tr key={reg.id} className="hover:bg-light-grey transition-colors">
                    <td className="px-4 py-4 font-medium text-title-text">{reg.title}</td>
                    <td className="px-4 py-4 text-grey">{reg.version}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        reg.status === 'active' ? 'bg-green-100 text-green-700' :
                        reg.status === 'draft' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-grey text-white'
                      }`}>
                        {reg.status.charAt(0).toUpperCase() + reg.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-grey">{reg.uploadDate}</td>
                    <td className="px-4 py-4 text-center font-medium text-title-text">{reg.obligationsCount}</td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="px-3 py-1.5 text-xs font-medium text-primary hover:bg-blue-50 rounded transition-colors">
                          View Document
                        </button>
                        <button className="px-3 py-1.5 text-xs font-medium text-primary hover:bg-blue-50 rounded transition-colors">
                          View Obligations
                        </button>
                        <button className="px-3 py-1.5 text-xs font-medium text-grey hover:bg-gray-100 rounded transition-colors">
                          History
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-4 py-8 text-center text-grey">
                    No regulations found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
