import React from 'react'
import {Link} from 'react-router-dom'

const Layout = ({children}: {children: React.ReactNode}) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-navy-900 text-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Smart Campus Connect</h1>
            <div className="hidden md:block">
              <span>Features</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-6">
        <div className="max-w-7xl mx-auto p-6">
          {children}
        </div>
      </main>
    </div>
  )
}

export default Layout 
