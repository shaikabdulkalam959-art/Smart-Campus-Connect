import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleLogin = () => {
    const role = email.split('@')[0]
    if (role === 'student' || role === 'faculty' || role === 'admin') {
      setError(null)
      onLogin(role)
      navigate(`/${role}`)
    } else {
      setError('Invalid email address')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-lg shadow max-w-md w-full">
        <h2 className="text-2xl font-bold mb-6 text-center">Welcome Back</h2>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        <form>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded"
              type="email"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded"
              type="password"
              required
            />
          </div>
          <button
            onClick={handleLogin}
            className="w-full py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition"
          >
            Login
          </button>
        </form>
        <p className="mt-6 text-center text-sm">
          Don't have an account? <span className="text-indigo-600 cursor-pointer" onClick={() => navigate('/register')}>Register</span>
        </p>
      </div>
    </div>
  )
}

export default Login