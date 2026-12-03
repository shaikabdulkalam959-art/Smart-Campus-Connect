import React from 'react'
import { useAuth } from './context/AuthContext'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const { user, role, logout } = useAuth()

  return (
    <nav className="bg-navy-900 text-white shadow">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-bold">Smart Campus Connect</Link>
          <div className="hidden md:flex items-center space-x-4">
            {user && (
              <span className="font-medium">{user.split('@')[0]}</span>
            )}
            <button
              onClick={logout}
              className="px-4 py-2 hover:bg-white/10 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar