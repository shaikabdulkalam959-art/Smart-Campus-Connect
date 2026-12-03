import { useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import CampusWorkspace from './CampusWorkspace.jsx'
import Login from './pages/Login.jsx'
import './index.css'

function CampusApp() {
  const [userRole, setUserRole] = useState(() => {
    if (localStorage.getItem('isLoggedIn') !== 'true') return null
    const role = localStorage.getItem('userRole')
    return ['student', 'faculty', 'admin'].includes(role) ? role : null
  })

  const login = (role) => {
    setUserRole(role)
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('userRole', role)
  }

  const logout = () => {
    setUserRole(null)
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userRole')
  }

  if (!userRole) return <Login onLogin={login} />

  return (
    <Routes>
      <Route path="/:role/*" element={<CampusWorkspace role={userRole} onLogout={logout} />} />
      <Route path="*" element={<Navigate to={`/${userRole}`} replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CampusApp />
    </BrowserRouter>
  )
}
