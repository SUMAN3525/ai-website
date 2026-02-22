import { useState, useEffect } from 'react'
import { useState as reactUseState } from 'react'
import FileUpload from '../components/FileUpload'
import ProgressBar from '../components/ProgressBar'
import { uploadAPI } from '../utils/api'

export default function Upload() {
  const [file, setFile] = useState(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [detectionId, setDetectionId] = useState(null)
  const [error, setError] = useState('')

  const handleFileSelect = async (selectedFile) => {
    setFile(selectedFile)
    setError('')
    setUploadProgress(0)

    try {
      setIsUploading(true)
      const formData = new FormData()
      formData.append('file', selectedFile)

      const isVideo = selectedFile.type.startsWith('video/')
      const response = isVideo 
        ? await uploadAPI.uploadVideo(formData, setUploadProgress)
        : await uploadAPI.uploadImage(formData, setUploadProgress)

      setDetectionId(response.data.detectionId)
      setUploadProgress(100)
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed')
    } finally {
      setIsUploading(false)
    }
  }

  if (detectionId) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass-bright rounded-lg p-8 max-w-md w-full border border-cyan-500/30 text-center">
          <div className="text-5xl mb-4">⏳</div>
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Analyzing...</h2>
          <p className="text-gray-400 mb-6">
            Our AI is analyzing your file. This may take a moment.
          </p>
          <div className="animate-spin inline-flex items-center justify-center w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full"></div>
          <p className="text-sm text-gray-500 mt-6">Detection ID: {detectionId}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-cyan-400">Upload File</h1>
        <p className="text-gray-400 mb-8">Upload an image or video to detect if it's AI-generated</p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-6 text-red-400">
            {error}
          </div>
        )}

        <div className="mb-8">
          <FileUpload 
            onFileSelect={handleFileSelect}
            accept="image/jpeg,image/png,video/mp4,video/quicktime"
            maxSize={500}
          />
        </div>

        {file && (
          <div className="glass-bright rounded-lg p-6 border border-cyan-500/20">
            <h3 className="font-semibold text-gray-300 mb-4">File: {file.name}</h3>
            <ProgressBar progress={uploadProgress} />
            <p className="text-sm text-gray-500 mt-4">
              {isUploading ? 'Uploading...' : 'Upload complete'}
            </p>
          </div>
        )}

        <div className="mt-8 glass-bright rounded-lg p-6 border border-cyan-500/20">
          <h3 className="font-semibold text-cyan-400 mb-4">📋 Guidelines</h3>
          <ul className="text-gray-400 space-y-2 text-sm">
            <li>✓ Supported formats: JPG, PNG, MP4, MOV</li>
            <li>✓ Maximum file size: 500MB</li>
            <li>✓ Analysis takes 30-90 seconds</li>
            <li>✓ Results are stored in your dashboard</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
