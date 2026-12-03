import React from 'react'

const FacultyDashboard = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Faculty Dashboard</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3>Students</h3>
          <p className="text-3xl font-bold">120</p>
          <p className="text-gray-500">active this term</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3>Courses</h3>
          <p className="text-3xl font-bold">4</p>
          <p className="text-gray-500">assigned</p>
        </div>
      </div>
      <div className="mt-6 bg-white p-6 rounded-lg shadow">
        <h3>Announcements Created</h3>
        <p className="text-3xl font-bold">3</p>
        <p className="text-gray-500">this month</p>
      </div>
      <div className="mt-6 bg-white p-6 rounded-lg shadow">
        <h3>Study Materials</h3>
        <p className="text-3xl font-bold">12</p>
        <p className="text-gray-500">uploaded</p>
      </div>
      <div className="mt-6 bg-white p-6 rounded-lg shadow">
        <h3>Events Created</h3>
        <p className="text-3xl font-bold">2</p>
        <p className="text-gray-500">this semester</p>
      </div>
    </div>
  )
}

export default FacultyDashboard