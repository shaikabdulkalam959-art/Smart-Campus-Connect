import React from 'react'
import {Link, useNavigate} from 'react-router-dom'
import { useAuth } from './context/AuthContext'

const Sidebar = () => {
  const { user, role, logout } = useAuth()
  const navigate = useNavigate()

  const menuItems = [
    {label: 'Dashboard', path: '/student', icon: 'Dashboard'},
    {label: 'Announcements', path: '/', icon: 'News'},
    {label: 'Study Materials', path: '/study-materials', icon: 'Book'},
    {label: 'Events', path: '/events', icon: 'Calendar'},
    {label: 'Complaints', path: '/complaints', icon: 'AlertCircle'},
    {label: 'AI Assistant', path: '/ai-assistant', icon: 'Bot'},
    {label: 'My Profile', path: '/profile', icon: 'User'},
  ]

  const isCurrentPath = (path: string) => {
    const current = navigate()
    return current === path || (current.startsWith(path) && current !== '/')
  }

  return (
    <aside className="bg-navy-900 min-h-screen max-w-sidebar sidebar-toggle">
      <div className="px-6 py-4 border-b">
        <h2 className="text-xl font-bold text-white">Smart Campus</h2>
      </div>
      <nav className="px-6 py-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const isActive = isCurrentPath(item.path)
            const showItem = role === 'admin' || 
              item.path !== '/admin' && 
              item.path !== '/faculty' ||
              role === 'faculty' && item.path.startsWith('/student')
          
            return (
              <li key={item.label} className={`
                flex items-center px-3 py-2 rounded-md text-white ${isActive ? 'bg-indigo-600' : 'hover:bg-indigo-500/20 transition'}
              `}>
                <span className="w-3 h-3 rounded-full mr-3 bg-indigo-500 opacity-${isActive ? '100' : '50'} />
                <span>{item.label}</span>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="px-6 py-4 border-t text-sm text-white/60">
        <div className="flex items-center space-x-3">
          {user && <span className="font-medium">{user.split('@')[0]}</span>}
          <div className="w-6 h-6 rounded-full bg-indigo-600"></div>
        </div>
        <button
          onClick={logout}
          className="mt-4 w-full py-2 bg-white/10 text-white rounded hover:bg-white/20 transition text-sm"
        >
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar