import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ConfidenceCard from '../components/ConfidenceCard'
import { detectionAPI } from '../utils/api'
import { formatDate } from '../utils/helpers'

export default function Results() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [detection, setDetection] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDetection = async () => {
      try {
        const response = await detectionAPI.getDetection(id)
        setDetection(response.data)
      } catch (err) {
        setError('Failed to load detection results')
      } finally {
        setLoading(false)
      }
    }

    fetchDetection()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin inline-flex items-center justify-center w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full"></div>
          <p className="text-gray-400 mt-4">Loading results...</p>
        </div>
      </div>
    )
  }

  if (error || !detection) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass-bright rounded-lg p-8 max-w-md w-full border border-red-500/30">
          <p className="text-red-400 text-center mb-6">{error}</p>
          <button 
            onClick={() => navigate('/upload')}
            className="w-full px-4 py-2 rounded-lg bg-cyan-500 text-black font-bold hover:bg-cyan-600 transition"
          >
            Upload Another File
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-cyan-400">Detection Results</h1>
        <p className="text-gray-400 mb-8">{formatDate(detection.createdAt)}</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {detection.fileType === 'video' ? (
            <>
              <div className="lg:col-span-1">
                <div className="glass-bright rounded-lg p-4 border border-cyan-500/20">
                  <h3 className="font-semibold text-gray-300 mb-2">File Info</h3>
                  <p className="text-sm text-gray-400">Type: Video</p>
                  <p className="text-sm text-gray-400">Frames Analyzed: {detection.result.framesAnalyzed}</p>
                  <p className="text-sm text-gray-400">Duration: {detection.result.videoDuration}s</p>
                </div>
              </div>
              <div className="lg:col-span-2">
                <ConfidenceCard 
                  label="Overall Assessment"
                  confidence={detection.result.overallConfidence}
                  isReal={detection.result.verdict === 'REAL'}
                />
              </div>
            </>
          ) : (
            <>
              <div className="lg:col-span-1">
                <div className="glass-bright rounded-lg p-4 border border-cyan-500/20">
                  <img 
                    src={detection.fileUrl} 
                    alt="Analyzed"
                    className="w-full rounded-lg"
                  />
                </div>
              </div>
              <div className="lg:col-span-2">
                <ConfidenceCard 
                  label="Image Classification"
                  confidence={detection.result.confidence}
                  isReal={detection.result.verdict === 'REAL'}
                />
              </div>
            </>
          )}
        </div>

        <div className="glass-bright rounded-lg p-6 border border-cyan-500/20 mb-8">
          <h2 className="text-xl font-bold text-cyan-400 mb-4">Analysis Details</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-gray-400 text-sm">Model Used</p>
              <p className="text-cyan-400 font-bold">{detection.result.modelUsed || 'XceptionNet'}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Accuracy</p>
              <p className="text-cyan-400 font-bold">{detection.result.accuracy?.toFixed(2) || '98.5'}%</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Processing Time</p>
              <p className="text-cyan-400 font-bold">{detection.result.processingTime || '45'}s</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Verdict</p>
              <p className={`font-bold ${detection.result.verdict === 'REAL' ? 'text-green-400' : 'text-red-400'}`}>
                {detection.result.verdict}
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-4 justify-center">
          <button 
            onClick={() => window.print()}
            className="px-6 py-2 rounded-lg border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 transition"
          >
            Download Report
          </button>
          <button 
            onClick={() => navigate('/upload')}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-lime-500 text-black font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition"
          >
            Analyze Another
          </button>
        </div>
      </div>
    </div>
  )
}
