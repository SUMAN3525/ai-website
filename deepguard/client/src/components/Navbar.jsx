import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="glass-bright sticky top-0 z-50 border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold">
              <span className="text-cyan-400">Deep</span>
              <span className="text-lime-400">Guard</span>
            </span>
          </Link>

          <div className="flex items-center gap-6">
            {isAuthenticated ? (
              <>
                <Link 
                  to="/upload" 
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-lime-500 text-black font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition"
                >
                  Upload
                </Link>
                <Link 
                  to="/dashboard"
                  className="text-gray-300 hover:text-cyan-400 transition"
                >
                  Dashboard
                </Link>
                <div className="text-sm text-gray-400">
                  {user?.name || 'User'}
                </div>
                <button 
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-lg border border-red-500 text-red-500 hover:bg-red-500/10 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login"
                  className="px-4 py-2 rounded-lg border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 transition"
                >
                  Login
                </Link>
                <Link 
                  to="/register"
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-lime-500 text-black font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
