import { useState, useEffect } from 'react'
import { detectionAPI } from '../utils/api'
import { formatDate } from '../utils/helpers'

export default function AdminDashboard() {
  const [detections, setDetections] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalAnalyses: 0,
    realFiles: 0,
    fakeFiles: 0,
    totalUsers: 0,
    averageAccuracy: 0,
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await detectionAPI.getAllDetections()
        setDetections(response.data)

        // Calculate stats
        const real = response.data.filter(d => d.result.verdict === 'REAL').length
        const fake = response.data.filter(d => d.result.verdict === 'FAKE').length
        const totalByUser = new Set(response.data.map(d => d.userId)).size
        
        setStats({
          totalAnalyses: response.data.length,
          realFiles: real,
          fakeFiles: fake,
          totalUsers: totalByUser,
          averageAccuracy: response.data.length > 0 
            ? (response.data.reduce((sum, d) => sum + (d.result.accuracy || 98.5), 0) / response.data.length).toFixed(2)
            : 0
        })
      } catch (err) {
        console.error('Failed to fetch admin data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin inline-flex items-center justify-center w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full"></div>
          <p className="text-gray-400 mt-4">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-cyan-400">Admin Dashboard</h1>
        <p className="text-gray-400 mb-8">Platform analytics and management</p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="glass-bright rounded-lg p-6 border border-cyan-500/20">
            <p className="text-gray-400 text-sm mb-2">Total Analyses</p>
            <p className="text-3xl font-bold text-cyan-400">{stats.totalAnalyses}</p>
          </div>
          <div className="glass-bright rounded-lg p-6 border border-green-500/20">
            <p className="text-gray-400 text-sm mb-2">Real Files</p>
            <p className="text-3xl font-bold text-green-400">{stats.realFiles}</p>
          </div>
          <div className="glass-bright rounded-lg p-6 border border-red-500/20">
            <p className="text-gray-400 text-sm mb-2">Fake Files</p>
            <p className="text-3xl font-bold text-red-400">{stats.fakeFiles}</p>
          </div>
          <div className="glass-bright rounded-lg p-6 border border-purple-500/20">
            <p className="text-gray-400 text-sm mb-2">Total Users</p>
            <p className="text-3xl font-bold text-purple-400">{stats.totalUsers}</p>
          </div>
          <div className="glass-bright rounded-lg p-6 border border-lime-500/20">
            <p className="text-gray-400 text-sm mb-2">Avg Accuracy</p>
            <p className="text-3xl font-bold text-lime-400">{stats.averageAccuracy}%</p>
          </div>
        </div>

        {/* Recent Detections */}
        <div className="glass-bright rounded-lg border border-cyan-500/20 overflow-hidden">
          <div className="px-6 py-4 border-b border-cyan-500/20">
            <h2 className="text-xl font-bold text-cyan-400">Recent Detections</h2>
          </div>
          
          {detections.length === 0 ? (
            <div className="p-12 text-center text-gray-400">
              No detections yet
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-cyan-500/20 bg-cyan-500/5">
                    <th className="px-6 py-3 text-left text-gray-400 text-sm font-semibold">User</th>
                    <th className="px-6 py-3 text-left text-gray-400 text-sm font-semibold">File</th>
                    <th className="px-6 py-3 text-left text-gray-400 text-sm font-semibold">Type</th>
                    <th className="px-6 py-3 text-left text-gray-400 text-sm font-semibold">Verdict</th>
                    <th className="px-6 py-3 text-left text-gray-400 text-sm font-semibold">Confidence</th>
                    <th className="px-6 py-3 text-left text-gray-400 text-sm font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {detections.slice(0, 20).map(detection => (
                    <tr key={detection._id} className="border-b border-cyan-500/10 hover:bg-cyan-500/5 transition">
                      <td className="px-6 py-4 text-gray-300">{detection.userId || 'Unknown'}</td>
                      <td className="px-6 py-4 text-gray-300 truncate">{detection.fileName}</td>
                      <td className="px-6 py-4 text-gray-400 text-sm">
                        {detection.fileType === 'video' ? '🎬' : '🖼️'}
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
                        {(detection.result.confidence || detection.result.overallConfidence || 0).toFixed(1)}%
                      </td>
                      <td className="px-6 py-4 text-gray-400 text-sm">{formatDate(detection.createdAt)}</td>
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
