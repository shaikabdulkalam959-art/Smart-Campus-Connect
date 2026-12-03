import React from 'react'

const AdminDashboard = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3>Total Students</h3>
          <p className="text-3xl font-bold">2,500</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3>Total Faculty</h3>
          <p className="text-3xl font-bold">150</p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3>Total Announcements</h3>
          <p className="text-3xl font-bold">45</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3>Total Events</h3>
          <p className="text-3xl font-bold">25</p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3>Total Complaints</h3>
          <p className="text-3xl font-bold">12</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3>Study Materials</h3>
          <p className="text-3xl font-bold">50</p>
        </div>
      </div>
      <div className="mt-6 bg-white p-6 rounded-lg shadow">
        <h3>Recent Registrations</h3>
        <p className="text-3xl font-bold">150</p>
        <p className="text-gray-500">this week</p>
      </div>
    </div>
  )
}

export default AdminDashboard