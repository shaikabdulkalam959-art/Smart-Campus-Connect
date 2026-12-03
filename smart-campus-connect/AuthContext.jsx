import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }: {children: React.ReactNode}) => {
  const [user, setUser] = useState<string | null>(null)
  const [role, setRole] = useState<string | null>(null)

  const login = (email: string) => {
    setUser(email)
    setRole(email.split('@')[0] === 'admin' ? 'admin' : email.split('@')[0] === 'faculty' ? 'faculty' : 'student')
    localStorage.setItem('user', email)
    localStorage.setItem('role', email.split('@')[0])
  }

  const logout = () => {
    setUser(null)
    setRole(null)
    localStorage.removeItem('user')
    localStorage.removeItem('role')
  }

  const checkAuth = () => {
    const storedUser = localStorage.getItem('user')
    const storedRole = localStorage.getItem('role')
    if (storedUser) {
      setUser(storedUser)
      setRole(storedRole)
    }
  }

  useEffect(() => {
    checkAuth()
  }, [])

  return (
    <AuthContext.Provider value={{user, role, login, logout}}>
      {children}
    </AuthContext.Provider>
  )
}