@echo off
cd "C:\Users\ABDUL KALAM\OneDrive\Desktop\Smart Campus Connect\smart-campus-connect"

mkdir frontend
mkdir frontend\src
mkdir frontend\src\components
mkdir frontend\src\pages
mkdir frontend\src\layouts
mkdir frontend\src\context
mkdir frontend\src\utils
mkdir backend
mkdir backend\routes

echo Creating package.json...
echo {
  "name": "smart-campus-connect",
  "version": "1.0.0",
  "type": "module",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.1"
  },
  "devDependencies": {
    "@types/react": "^18.2.55",
    "@types/react-dom": "^18.2.19",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.33",
    "tailwindcss": "^3.4.1",
    "vite": "^5.1.4"
  }
} > frontend\package.json

echo Creating vite.config.ts...
echo import {defineConfig} from 'vite'
echo import react from '@vitejs/plugin-react'
echo export default defineConfig({
echo   plugins: [react()],
echo   base: './',
echo   build: {
echo     outDir: 'dist',
echo     assetsDir: 'assets',
echo   },
echo }) > frontend\vite.config.ts

echo Creating index.css...
echo @tailwind base;
echo @tailwind components;
echo @tailwind utilities; > frontend\src\index.css

echo Creating main.jsx...
echo import React from 'react'
echo import ReactDOM from 'react-dom/client'
echo import App from './App.jsx'
echo import './index.css'
echo ReactDOM.createRoot(document.getElementById('root')).render(
echo   <React.StrictMode>
echo     <App />
echo   </React.StrictMode>
echo ) > frontend\src\main.jsx

echo Creating App.jsx...
echo import {BrowserRouter as Router, Route, Routes, Link} from 'react-router-dom'
echo import {useState} from 'react'
echo import {Container} from './layouts'
echo import StudentDashboard from './pages/StudentDashboard'
echo import FacultyDashboard from './pages/FacultyDashboard'
echo import AdminDashboard from './pages/AdminDashboard'
echo import Login from './pages/Login'
echo import Register from './pages/Register'
echo
echo function App() {
echo   const [isLoggedIn, setIsLoggedIn] = useState(false)
echo   const [userRole, setUserRole] = useState<string | null>(null)
echo
echo   const login = (email) => {
echo     setIsLoggedIn(true)
echo     setUserRole(email.split('@')[0] === 'admin' ? 'admin' : email.split('@')[0] === 'faculty' ? 'faculty' : 'student')
echo     localStorage.setItem('isLoggedIn', 'true')
echo     localStorage.setItem('userRole', userRole!)
echo   }
echo
echo   const logout = () => {
echo     setIsLoggedIn(false)
echo     setUserRole(null)
echo     localStorage.removeItem('isLoggedIn')
echo     localStorage.removeItem('userRole')
echo   }
echo
echo   const storedRole = localStorage.getItem('userRole')
echo   const storedLoggedIn = localStorage.getItem('isLoggedIn')
echo   if (storedLoggedIn === 'true' && storedRole) {
echo     setIsLoggedIn(true)
echo     setUserRole(storedRole)
echo   }
echo
echo   if (!isLoggedIn) {
echo     return (
echo       <Router>
echo         <div className="min-h-screen bg-gray-100">
echo           <Login onLogin={login} onRegister={() => {}} />
echo         </div>
echo       </Router>
echo     )
echo   }
echo
echo   return (
echo     <Router>
echo       <div className="min-h-screen bg-gray-100">
echo         <nav className="bg-navy-900 text-white shadow">
echo           <div className="max-w-7xl mx-auto px-6 py-4">
echo             <div className="flex items-center justify-between">
echo               <h1 className="text-2xl font-bold">Smart Campus Connect</h1>
echo               <button onClick={logout} className="px-4 py-2 hover:bg-white/10 transition">
echo                 Logout
echo               </button>
echo             </div>
echo           </div>
echo         </nav>
echo
echo         <main className="pt-6">
echo           <div className="max-w-7xl mx-auto p-6">
echo             <Routes>
echo               <Route path="/student" element={<StudentDashboard />} />
echo               <Route path="/faculty" element={<FacultyDashboard />} />
echo               <Route path="/admin" element={<AdminDashboard />} />
echo               <Route path="/login" element={<Login onLogin={login} onRegister={() => {}} />} />
echo               <Route path="/" element={>
echo                 <div className="max-w-7xl mx-auto p-6">
echo                   <h2 className="text-2xl font-bold mb-4">Welcome to Smart Campus Connect</h2>
echo                   <p className="text-gray-600 mb-6">
echo                     Please login using your credentials to access the platform.
echo                   </p>
echo                   <div className="grid grid-cols-2 gap-4 max-w-md">
echo                     <div>
echo                       <Link to="/login" className="block py-2 px-4 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition">
echo                         Student Login
echo                       </Link>
echo                     </div>
echo                     <div>
echo                       <Link to="/login" className="block py-2 px-4 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition">
echo                         Faculty Login
echo                       </Link>
echo                     </div>
echo                     <div>
echo                       <Link to="/login" className="block py-2 px-4 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition">
echo                         Admin Login
echo                       </Link>
echo                     </div>
echo                   </div>
echo                 </div>
echo               }/>}
echo             </Routes>
echo           </div>
echo         </main>
echo       </div>
echo     </Router>
echo   )
echo )
echo } > frontend\src\App.jsx

echo Setup complete!