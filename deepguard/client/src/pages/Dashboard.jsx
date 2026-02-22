import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { detectionAPI } from '../utils/api'
import { formatDate } from '../utils/helpers'

export default function Dashboard() {
  const [detections, setDetections] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, real, fake

  useEffect(() => {
    const fetchDetections = async () => {
      try {
        const response = await detectionAPI.getUserDetections()
        setDetections(response.data)
      } catch (err) {
        console.error('Failed to fetch detections')
      } finally {
        setLoading(false)
      }
    }

    fetchDetections()
  }, [])

  const filteredDetections = detections.filter(d => {
    if (filter === 'real') return d.result.verdict === 'REAL'
    if (filter === 'fake') return d.result.verdict === 'FAKE'
    return true
  })

  const stats = {
    total: detections.length,
    real: detections.filter(d => d.result.verdict === 'REAL').length,
    fake: detections.filter(d => d.result.verdict === 'FAKE').length,
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin inline-flex items-center justify-center w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full"></div>
          <p className="text-gray-400 mt-4">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-cyan-400">Your Dashboard</h1>
        <p className="text-gray-400 mb-8">View all your detection history</p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass-bright rounded-lg p-6 border border-cyan-500/20">
            <p className="text-gray-400 text-sm mb-2">Total Analyses</p>
            <p className="text-4xl font-bold text-cyan-400">{stats.total}</p>
          </div>
          <div className="glass-bright rounded-lg p-6 border border-green-500/20">
            <p className="text-gray-400 text-sm mb-2">Real Files</p>
            <p className="text-4xl font-bold text-green-400">{stats.real}</p>
          </div>
          <div className="glass-bright rounded-lg p-6 border border-red-500/20">
            <p className="text-gray-400 text-sm mb-2">Fake Files</p>
            <p className="text-4xl font-bold text-red-400">{stats.fake}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          {['all', 'real', 'fake'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === f 
                  ? 'bg-cyan-500 text-black' 
                  : 'glass-bright border border-cyan-500/20 text-gray-300 hover:border-cyan-500/40'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Detections List */}
        <div className="glass-bright rounded-lg border border-cyan-500/20 overflow-hidden">
          {filteredDetections.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-400 mb-4">No detections yet</p>
              <Link 
                to="/upload"
                className="inline-block px-6 py-2 rounded-lg bg-cyan-500 text-black font-bold hover:bg-cyan-600 transition"
              >
                Upload First File
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-cyan-500/20">
                    <th className="px-6 py-3 text-left text-gray-400 text-sm font-semibold">File</th>
                    <th className="px-6 py-3 text-left text-gray-400 text-sm font-semibold">Type</th>
                    <th className="px-6 py-3 text-left text-gray-400 text-sm font-semibold">Verdict</th>
                    <th className="px-6 py-3 text-left text-gray-400 text-sm font-semibold">Confidence</th>
                    <th className="px-6 py-3 text-left text-gray-400 text-sm font-semibold">Date</th>
                    <th className="px-6 py-3 text-left text-gray-400 text-sm font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDetections.map(detection => (
                    <tr key={detection._id} className="border-b border-cyan-500/10 hover:bg-cyan-500/5 transition">
                      <td className="px-6 py-4 text-gray-300">{detection.fileName}</td>
                      <td className="px-6 py-4 text-gray-400 text-sm">
                        {detection.fileType === 'video' ? '🎬 Video' : '🖼️ Image'}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                          detection.result.verdict === 'REAL' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {detection.result.verdict}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-cyan-400 font-bold">
                        {detection.result.confidence?.toFixed(1) || detection.result.overallConfidence?.toFixed(1)}%
                      </td>
                      <td className="px-6 py-4 text-gray-400 text-sm">{formatDate(detection.createdAt)}</td>
                      <td className="px-6 py-4">
                        <Link 
                          to={`/results/${detection._id}`}
                          className="text-cyan-400 hover:text-cyan-300 font-medium transition"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
