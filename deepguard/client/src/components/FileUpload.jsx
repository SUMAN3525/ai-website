import { useState } from 'react'

export default function FileUpload({ onFileSelect, accept, maxSize = 100 }) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState('')

  const handleFileChange = (files) => {
    const file = files[0]
    if (!file) return

    setError('')

    if (file.size > maxSize * 1024 * 1024) {
      setError(`File size must be less than ${maxSize}MB`)
      return
    }

    onFileSelect(file)
  }

  const handleDragEnter = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileChange(e.dataTransfer.files)
  }

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`glass-bright rounded-lg border-2 border-dashed p-8 text-center cursor-pointer transition ${
        isDragging 
          ? 'border-cyan-400 bg-cyan-500/10' 
          : 'border-cyan-500/30 hover:border-cyan-500/50'
      }`}
    >
      <input
        type="file"
        id="file-input"
        accept={accept}
        onChange={(e) => handleFileChange(e.target.files)}
        className="hidden"
      />
      <label htmlFor="file-input" className="cursor-pointer">
        <svg className="w-16 h-16 mx-auto mb-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        <p className="text-lg font-semibold text-cyan-400">Drag & drop your file here</p>
        <p className="text-gray-400 mt-2">or click to select</p>
        <p className="text-sm text-gray-500 mt-2">Supported formats: {accept}</p>
      </label>
      {error && <p className="text-red-500 mt-4">{error}</p>}
    </div>
  )
}
