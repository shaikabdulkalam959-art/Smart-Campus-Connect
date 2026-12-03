import {BrowserRouter as Router, Route, Routes, Link} from 'react-router-dom'
import {useState} from 'react'
import AuthProvider from './frontend/src/context/AuthContext'
import Layout from './Layout'
import StudentDashboard from './pages/StudentDashboard'
import FacultyDashboard from './pages/FacultyDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Login from './Login'
import Register from './Register'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import Announcements from './Announcements'
import StudyMaterials from './StudyMaterials'
import Events from './Events'
import Complaints from './Complaints'
import AIAssistant from './AIAssistant'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<string | null>(null)

  const login = (role: string) => {
    setIsLoggedIn(true)
    setUserRole(role)
    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('userRole', role)
  }

  const logout = () => {
    setIsLoggedIn(false)
    setUserRole(null)
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userRole')
  }

  // Check stored login state
  const storedRole = localStorage.getItem('userRole')
  const storedLoggedIn = localStorage.getItem('isLoggedIn')
  if (storedLoggedIn === 'true' && storedRole) {
    setIsLoggedIn(true)
    setUserRole(storedRole)
  }

  if (!isLoggedIn) {
    return (
      <Router>
        <div className="min-h-screen bg-gray-100">
          <Navbar onLogin={login} />
          <div className="min-h-screen p-6">
            <Login onLogin={login} />
          </div>
        </div>
      </Router>
    )
  }

  // Role-based routing
  const getDashboard = () => {
    switch (userRole) {
      case 'student':
        return <StudentDashboard />
      case 'faculty':
        return <FacultyDashboard />
      case 'admin':
        return <AdminDashboard />
      default:
        return <StudentDashboard />
    }
  }

  return (
    <Router>
      <AuthProvider>
        <Layout>
          {userRole ? (
            <>
              <Sidebar />
              <main className="flex-grow p-6">
                <Routes>
                  <Route path="/student" element={<StudentDashboard />} />
                  <Route path="/faculty" element={<FacultyDashboard />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/announcements" element={<Announcements />} />
                  <Route path="/study-materials" element={<StudyMaterials />} />
                  <Route path="/events" element={<Events />} />
                  <Route path="/complaints" element={<Complaints />} />
                  <Route path="/ai-assistant" element={<AIAssistant />} />
                  <Route path="/profile" element={<div>Profile</div>} />
                </Routes>
                <main>
              </main>
              <Sidebar />
            </>
          ) : (
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">Welcome to Smart Campus Connect</h2>
              <p className="text-gray-600 mb-6">
                Please select your role to access the platform.
              </p>
              <div className="grid grid-cols-3 gap-4 max-w-md">
                <div>
                  <Link to="/login" className="block py-2 px-4 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition">
                    Student Login
                  </Link>
                </div>
                <div>
                  <Link to="/login" className="block py-2 px-4 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition">
                    Faculty Login
                  </Link>
                </div>
                <div>
                  <Link to="/login" className="block py-2 px-4 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition">
                    Admin Login
                  </Link>
                </div>
              </div>
            </div>
          )}
        </Layout>
      </AuthProvider>
    </Router>
  )
}

export default App