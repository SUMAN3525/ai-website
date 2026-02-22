import { getRiskLevel } from '../utils/helpers'

export default function ConfidenceCard({ label, confidence, isReal = false }) {
  const { level, color } = getRiskLevel(confidence)

  return (
    <div className="glass-bright rounded-lg p-6 border border-cyan-500/20">
      <h3 className="text-lg font-semibold mb-4 text-gray-300">{label}</h3>
      
      <div className="mb-4">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-gray-400">Confidence</span>
          <span className={`text-sm font-bold ${isReal ? 'text-green-500' : 'text-red-500'}`}>
            {confidence.toFixed(2)}%
          </span>
        </div>
        <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              isReal 
                ? 'bg-gradient-to-r from-green-500 to-lime-500' 
                : 'bg-gradient-to-r from-red-500 to-pink-500'
            }`}
            style={{ width: `${Math.min(confidence, 100)}%` }}
          />
        </div>
      </div>

      <div className={`text-center py-3 rounded-lg bg-${isReal ? 'green' : 'red'}-500/10 border border-${isReal ? 'green' : 'red'}-500/30`}>
        <p className={isReal ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>
          {isReal ? '✓ LIKELY REAL' : '✗ LIKELY FAKE'}
        </p>
        <p className={`text-sm mt-1 ${color}`}>Risk: {level}</p>
      </div>
    </div>
  )
}
