import React, { useState, useRef } from 'react'
import ProgressBar, { MultiStatProgress } from '../ProgressBar'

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
  const [processingProgress, setProcessingProgress] = useState(0)
  const [processingElapsedTime, setProcessingElapsedTime] = useState('0s')
  const [isUploading, setIsUploading] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [notification, setNotification] = useState(null)
  const [selectedRegulation, setSelectedRegulation] = useState(null)
  const [detailView, setDetailView] = useState(null) // 'document', 'obligations', 'history'
  const fileInputRef = useRef(null)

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

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const files = e.dataTransfer.files
    if (files && files[0]) {
      setFormData(prev => ({ ...prev, file: files[0] }))
    }
  }

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!formData.file || !formData.title || !formData.jurisdiction) {
      alert('Please fill in required fields')
      return
    }

    setIsUploading(true)
    setUploadProgress(0)
    let uploadCurrent = 0

    // Simulate upload progress
    const uploadInterval = setInterval(() => {
      uploadCurrent += Math.random() * 25
      if (uploadCurrent >= 95) {
        uploadCurrent = 95
      }
      setUploadProgress(uploadCurrent)
      
      if (uploadCurrent >= 100) {
        clearInterval(uploadInterval)
      }
    }, 200)

    // After upload completes, start processing
    setTimeout(() => {
      clearInterval(uploadInterval)
      setUploadProgress(100)
      setIsUploading(false)
      
      // Start document processing
      setIsProcessing(true)
      setProcessingProgress(0)
      setProcessingElapsedTime('0s')
      let processingCurrent = 0
      let seconds = 0

      const timerInterval = setInterval(() => {
        seconds += 1
        setProcessingElapsedTime(`${seconds}s`)
      }, 1000)

      const processingInterval = setInterval(() => {
        processingCurrent += Math.random() * 20
        if (processingCurrent >= 100) {
          clearInterval(processingInterval)
          clearInterval(timerInterval)
          setProcessingProgress(100)
          setProcessingElapsedTime(`${seconds}s`)

          // Complete processing
          setTimeout(() => {
            // Randomly decide success or failure (70% success, 30% failure)
            const isSuccess = Math.random() > 0.3
            
            if (isSuccess) {
              // Success
              const newRegulation = {
                id: `REG-${String(regulations.length + 1).padStart(3, '0')}`,
                title: formData.title,
                version: '1.0',
                status: 'draft',
                uploadDate: new Date().toISOString().split('T')[0],
                obligationsCount: Math.floor(Math.random() * 150 + 50),
              }

              setRegulations(prev => [newRegulation, ...prev])
              setNotification({
                type: 'success',
                title: 'Upload Successful',
                message: `"${formData.title}" has been uploaded and analyzed successfully. ${newRegulation.obligationsCount} obligations identified.`,
              })
            } else {
              // Failure
              const errorMessages = [
                'Failed to parse document structure. Please ensure the file is in the correct format.',
                'Network error occurred during processing. Please try again.',
                'Unable to extract obligations. Document may be corrupted.',
                'Processing timeout. Please try uploading a smaller file.',
                'Invalid document format. Only PDF, DOC, and DOCX are supported.',
              ]
              const randomError = errorMessages[Math.floor(Math.random() * errorMessages.length)]
              
              setNotification({
                type: 'error',
                title: 'Upload Failed',
                message: randomError,
              })
            }

            // Reset form and close notification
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
              setProcessingProgress(0)
              setProcessingElapsedTime('0s')
              setIsProcessing(false)
              
              // Auto-dismiss notification after 5 seconds
              setTimeout(() => {
                setNotification(null)
              }, 5000)
            }, 800)
          }, 500)
          return
        }
        setProcessingProgress(Math.min(processingCurrent, 99))
      }, 300)
    }, 1500)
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
    setProcessingProgress(0)
    setProcessingElapsedTime('0s')
    setIsUploading(false)
    setIsProcessing(false)
  }

  return (
    <div className="space-y-6">
      {/* Notification Toast */}
      {notification && (
        <div className={`fixed top-6 right-6 w-full max-w-md rounded-2xl shadow-2xl border overflow-hidden z-50 animate-in fade-in slide-in-from-top-5 duration-300 ${
          notification.type === 'success' 
            ? 'bg-gradient-to-br from-green-500 via-emerald-500 to-teal-600 border-green-300/50' 
            : 'bg-gradient-to-br from-red-500 via-rose-500 to-pink-600 border-red-300/50'
        }`}>
          {/* Animated background blur */}
          <div className={`absolute inset-0 opacity-20 ${
            notification.type === 'success'
              ? 'bg-gradient-to-r from-green-400 to-teal-400'
              : 'bg-gradient-to-r from-red-400 to-pink-400'
          }`} style={{ animation: 'shimmer 3s infinite' }} />
          
          <div className="relative px-6 py-5">
            {/* Header with icon */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                {/* Animated Icon */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-2xl animate-bounce ${
                  notification.type === 'success'
                    ? 'bg-white/20 text-white'
                    : 'bg-white/20 text-white'
                }`}>
                  {notification.type === 'success' ? (
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                </div>
                
                {/* Title */}
                <h3 className="font-bold text-lg text-white">
                  {notification.title}
                </h3>
              </div>
              
              {/* Close Button */}
              <button
                onClick={() => setNotification(null)}
                className="flex-shrink-0 p-1.5 rounded-lg hover:bg-white/20 transition-colors"
              >
                <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            
            {/* Message */}
            <p className="text-white/95 text-sm leading-relaxed pl-15">
              {notification.message}
            </p>
            
            {/* Progress Bar */}
            <div className="mt-4 h-1 bg-white/30 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full animate-shrink origin-left" style={{ animation: 'shrink 5s linear forwards' }} />
            </div>
          </div>
        </div>
      )}

      {/* Add animation keyframes */}
      <style>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
        @keyframes shimmer {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
      `}</style>

      {/* Section A: Upload Form */}
      <div className="bg-white border border-gray-200 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-title-text mb-6">Upload New Regulation</h2>
        
        <form onSubmit={handleUpload} className="space-y-6" id="regulationForm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* File Upload */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-title-text mb-3">Regulation Document *</label>
              
              {!formData.file ? (
                /* Upload Area - Modern Gradient */
                <div 
                  className="relative border-2 border-transparent rounded-2xl p-16 text-center hover:shadow-2xl transition-all cursor-pointer group bg-gradient-to-br from-slate-700 via-slate-800 to-slate-950 shadow-xl overflow-hidden"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                >
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    disabled={isUploading}
                    accept=".pdf,.doc,.docx"
                  />
                  <div className="pointer-events-none relative z-0">
                    {/* Icon Area */}
                    <div className="mx-auto mb-8 relative w-32 h-32 flex items-center justify-center">
                      {/* Document Icon */}
                      <svg className="h-28 w-28 text-blue-300 group-hover:text-blue-200 group-hover:scale-110 transition-all" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm0 2h12v10H4V5zm2 3h8v2H6V8zm0 4h8v2H6v-2z" />
                      </svg>
                      
                      {/* Upload Arrow Badge */}
                      <div className="absolute bottom-0 right-0 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full p-4 group-hover:scale-125 transition-transform shadow-lg border-4 border-slate-800">
                        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                    </div>
                    
                    <p className="text-3xl font-bold text-white mb-3">
                      Drag & Drop
                    </p>
                    <p className="text-slate-200 text-lg mb-2">
                      or <span className="font-semibold text-blue-300 group-hover:text-blue-200">choose a file</span>
                    </p>
                    <p className="text-slate-400 text-sm">Maximum file size 500MB • PDF, DOC, DOCX supported</p>
                  </div>
                </div>
              ) : (
                /* File Uploaded Display - Modern Gradient */
                <div className="rounded-2xl p-6 bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 hover:shadow-2xl transition-all shadow-xl border-2 border-blue-500/30 overflow-hidden relative">
                  {/* Background Gradient Accent */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10" />
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    disabled={isUploading}
                    accept=".pdf,.doc,.docx"
                  />
                  
                  <div className="relative z-10 flex items-center justify-between gap-6">
                    {/* File Info */}
                    <div className="flex items-center gap-5 flex-1">
                      {/* File Icon */}
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg border-2 border-blue-400/50 flex-shrink-0">
                        <div className="text-center">
                          <div className="text-white font-bold text-xs mb-1">PDF</div>
                          <svg className="h-6 w-6 text-white/90 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4z" />
                          </svg>
                        </div>
                      </div>
                      
                      <div className="text-left min-w-0">
                        <p className="text-lg font-bold text-white truncate">{formData.file.name}</p>
                        <p className="text-slate-300 text-sm mt-1">{(formData.file.size / (1024 * 1024)).toFixed(2)} MB</p>
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                      {/* Change File Button */}
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          fileInputRef.current?.click()
                        }}
                        className="px-4 py-2.5 text-blue-300 bg-blue-600/20 hover:bg-blue-600/40 rounded-lg transition-all backdrop-blur-sm border border-blue-500/50 hover:border-blue-400 font-medium whitespace-nowrap"
                        title="Change file"
                      >
                        Change
                      </button>
                      
                      {/* Delete Button */}
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          setFormData(prev => ({ ...prev, file: null }))
                        }}
                        className="p-2.5 text-red-300 bg-red-600/20 hover:bg-red-600/40 rounded-lg transition-all backdrop-blur-sm border border-red-500/50 hover:border-red-400"
                        title="Remove file"
                      >
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              )}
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

          {/* Loading Animation - Shows below form */}
          {(isUploading || isProcessing) && (
            <div className="mt-8 p-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 rounded-2xl border-2 border-blue-500/30 shadow-xl overflow-hidden relative">
              {/* Background accent */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-center gap-12">
                  {/* Animated Spinner */}
                  <div className="flex-shrink-0">
                    <div className="relative w-20 h-20">
                      {/* Outer rotating circle */}
                      <div className="absolute inset-0 border-4 border-transparent border-t-blue-500 border-r-purple-500 rounded-full animate-spin" />
                      {/* Middle rotating circle - opposite direction */}
                      <div className="absolute inset-2 border-4 border-transparent border-b-blue-400 border-l-purple-400 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '2.5s' }} />
                      {/* Inner pulsing circle */}
                      <div className="absolute inset-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full animate-pulse" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {isUploading ? '📤 Uploading Document' : '🤖 Processing Document'}
                    </h3>
                    <p className="text-slate-300 mb-4">
                      {isUploading ? 'Transferring your regulatory document to secure server...' : 'AI analyzing regulatory framework and extracting obligations...'}
                    </p>
                    
                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-200">
                          {isUploading ? 'Upload Progress' : 'Processing Progress'}
                        </span>
                        <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                          {Math.round(isUploading ? uploadProgress : processingProgress)}%
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-700 rounded-full overflow-hidden border border-slate-600">
                        <div
                          className={`h-full ${isUploading ? 'bg-gradient-to-r from-blue-500 to-blue-600' : 'bg-gradient-to-r from-purple-500 via-indigo-500 to-pink-500'} rounded-full transition-all duration-300 shadow-lg`}
                          style={{ width: `${isUploading ? uploadProgress : processingProgress}%` }}
                        />
                      </div>
                    </div>

                    {/* Additional Info */}
                    {isProcessing && (
                      <p className="text-xs text-slate-400 mt-3">
                        ⏱️ Elapsed time: <span className="text-slate-200 font-semibold">{processingElapsedTime}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 justify-end">
        <button
          type="button"
          onClick={handleCancel}
          disabled={isUploading || isProcessing}
          className="px-6 py-2.5 border border-gray-300 text-title-text rounded-lg hover:bg-light-grey transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          form="regulationForm"
          disabled={isUploading || isProcessing || !formData.file}
          className="px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-50"
        >
          {isUploading ? 'Uploading...' : isProcessing ? 'Processing...' : 'Upload Regulation'}
        </button>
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
                        <button 
                          onClick={() => { setSelectedRegulation(reg); setDetailView('document'); }}
                          className="px-3 py-1.5 text-xs font-medium text-primary hover:bg-blue-50 rounded transition-colors"
                        >
                          View Document
                        </button>
                        <button 
                          onClick={() => { setSelectedRegulation(reg); setDetailView('obligations'); }}
                          className="px-3 py-1.5 text-xs font-medium text-primary hover:bg-blue-50 rounded transition-colors"
                        >
                          View Obligations
                        </button>
                        <button 
                          onClick={() => { setSelectedRegulation(reg); setDetailView('history'); }}
                          className="px-3 py-1.5 text-xs font-medium text-grey hover:bg-gray-100 rounded transition-colors"
                        >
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

      {/* Detail View Modal */}
      {selectedRegulation && detailView && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-screen overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-slate-50 to-gray-50 border-b border-gray-200 px-8 py-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-title-text">{selectedRegulation.title}</h2>
                <p className="text-sm text-grey mt-1">Version {selectedRegulation.version} • {selectedRegulation.uploadDate}</p>
              </div>
              <button
                onClick={() => { setSelectedRegulation(null); setDetailView(null); }}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <svg className="h-6 w-6 text-grey" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 px-8 bg-white">
              <button
                onClick={() => setDetailView('document')}
                className={`px-6 py-4 font-medium transition-colors border-b-2 ${
                  detailView === 'document'
                    ? 'text-primary border-primary'
                    : 'text-grey border-transparent hover:text-title-text'
                }`}
              >
                📄 View Document
              </button>
              <button
                onClick={() => setDetailView('obligations')}
                className={`px-6 py-4 font-medium transition-colors border-b-2 ${
                  detailView === 'obligations'
                    ? 'text-primary border-primary'
                    : 'text-grey border-transparent hover:text-title-text'
                }`}
              >
                ✓ View Obligations
              </button>
              <button
                onClick={() => setDetailView('history')}
                className={`px-6 py-4 font-medium transition-colors border-b-2 ${
                  detailView === 'history'
                    ? 'text-primary border-primary'
                    : 'text-grey border-transparent hover:text-title-text'
                }`}
              >
                📋 History
              </button>
            </div>

            {/* Content */}
            <div className="px-8 py-8">
              {detailView === 'document' && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-slate-50 to-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
                    <svg className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-grey font-medium mb-4">Document Preview</p>
                    <p className="text-sm text-grey mb-6">The original PDF document is stored securely on our servers.</p>
                    <button className="px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium">
                      Download Document
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-xs text-grey font-semibold uppercase">File Size</p>
                      <p className="text-lg font-bold text-title-text mt-1">2.4 MB</p>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-xs text-grey font-semibold uppercase">Upload Date</p>
                      <p className="text-lg font-bold text-title-text mt-1">{selectedRegulation.uploadDate}</p>
                    </div>
                  </div>
                </div>
              )}

              {detailView === 'obligations' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <svg className="h-5 w-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zm-11-1a1 1 0 11-2 0 1 1 0 012 0z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm text-blue-700"><strong>{selectedRegulation.obligationsCount}</strong> obligations identified in this regulation</p>
                  </div>
                  <div className="space-y-3">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-title-text">Article {i + 1}: Obligation {i + 1}</h4>
                            <p className="text-sm text-grey mt-1">Description of the regulatory obligation and its requirements...</p>
                          </div>
                          <span className="ml-4 px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">Mapped</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {detailView === 'history' && (
                <div className="space-y-4">
                  <div className="relative">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="flex gap-4 pb-6">
                        {/* Timeline dot */}
                        <div className="flex flex-col items-center">
                          <div className="w-3 h-3 bg-primary rounded-full mt-2" />
                          {i < 3 && <div className="w-0.5 h-12 bg-gray-300 mt-2" />}
                        </div>
                        {/* Content */}
                        <div className="flex-1 pb-4">
                          <h4 className="font-semibold text-title-text">
                            {i === 0 && 'Document Uploaded'}
                            {i === 1 && 'Analysis Completed'}
                            {i === 2 && 'Status Changed'}
                            {i === 3 && 'Document Reviewed'}
                          </h4>
                          <p className="text-sm text-grey mt-1">
                            {i === 0 && 'User uploaded the regulation document'}
                            {i === 1 && 'AI analysis identified all obligations'}
                            {i === 2 && 'Status changed from Draft to Active'}
                            {i === 3 && 'Compliance team reviewed the document'}
                          </p>
                          <p className="text-xs text-grey mt-2">
                            {new Date(Date.now() - i * 86400000).toLocaleDateString()} at {new Date().toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="bg-gray-50 border-t border-gray-200 px-8 py-4 flex justify-end">
              <button
                onClick={() => { setSelectedRegulation(null); setDetailView(null); }}
                className="px-6 py-2.5 text-grey border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors font-medium"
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
