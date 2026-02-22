import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4">
      <div className="text-center max-w-3xl animate-fade-in">
        <h1 className="text-6xl font-black mb-6">
          <span className="text-cyan-400">Detect</span> 
          {' '}
          <span className="text-lime-400">AI-Generated</span>
          {' '}
          <span className="text-cyan-400">Content</span>
        </h1>
        
        <p className="text-2xl text-gray-300 mb-8">
          DeepGuard uses advanced AI to detect deepfakes, fake images, and generated videos with high accuracy
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass-bright rounded-lg p-6 border border-cyan-500/30">
            <div className="text-4xl mb-3">🖼️</div>
            <h3 className="text-lg font-bold text-cyan-400 mb-2">Image Detection</h3>
            <p className="text-gray-400">Identify AI-generated and manipulated images</p>
          </div>

          <div className="glass-bright rounded-lg p-6 border border-cyan-500/30">
            <div className="text-4xl mb-3">🎬</div>
            <h3 className="text-lg font-bold text-cyan-400 mb-2">Video Detection</h3>
            <p className="text-gray-400">Analyze video frames for deepfake content</p>
          </div>

          <div className="glass-bright rounded-lg p-6 border border-cyan-500/30">
            <div className="text-4xl mb-3">🔐</div>
            <h3 className="text-lg font-bold text-cyan-400 mb-2">High Accuracy</h3>
            <p className="text-gray-400">99.2% accuracy using state-of-the-art models</p>
          </div>
        </div>

        <div className="flex gap-4 justify-center">
          <Link 
            to="/register"
            className="px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-lime-500 text-black font-bold text-lg hover:shadow-lg hover:shadow-cyan-500/50 transition"
          >
            Get Started Free
          </Link>
          <Link 
            to="/login"
            className="px-8 py-3 rounded-lg border-2 border-cyan-400 text-cyan-400 font-bold text-lg hover:bg-cyan-400/10 transition"
          >
            Sign In
          </Link>
        </div>

        <div className="mt-16 pt-12 border-t border-cyan-500/20">
          <h2 className="text-2xl font-bold mb-8 text-cyan-400">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-500/50 mb-3">
                <span className="font-bold text-cyan-400">1</span>
              </div>
              <p className="text-gray-400">Upload Your File</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-500/50 mb-3">
                <span className="font-bold text-cyan-400">2</span>
              </div>
              <p className="text-gray-400">AI Analysis</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-500/50 mb-3">
                <span className="font-bold text-cyan-400">3</span>
              </div>
              <p className="text-gray-400">Get Results</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-500/50 mb-3">
                <span className="font-bold text-cyan-400">4</span>
              </div>
              <p className="text-gray-400">Download Report</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
