import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/lets-you-in')
  }

  return (
    <nav className="bg-brand text-white px-6 py-3 flex items-center justify-between shadow">
      <Link to="/home" className="text-xl font-bold tracking-wide">Lumino</Link>
      <div className="flex items-center gap-4">
        <Link to="/courses" className="hover:underline">Courses</Link>
        {user ? (
          <>
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            <Link to="/profile" className="hover:underline">{user.full_name}</Link>
            <button
              onClick={handleLogout}
              className="bg-white text-brand px-3 py-1 rounded text-sm font-medium hover:bg-offwhite"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link
              to="/register"
              className="bg-white text-brand px-3 py-1 rounded text-sm font-medium hover:bg-offwhite"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}
