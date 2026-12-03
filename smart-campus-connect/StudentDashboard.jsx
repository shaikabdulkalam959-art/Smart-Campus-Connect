import React from 'react'

const StudentDashboard = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3>Attendance</h3>
          <p className="text-3xl font-bold">85%</p>
          <p className="text-gray-500">of classes attended</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3>Total Courses</h3>
          <p className="text-3xl font-bold">5</p>
          <p className="text-gray-500">this semester</p>
        </div>
      </div>
      <div className="mt-6 bg-white p-6 rounded-lg shadow">
        <h3>Upcoming Events</h3>
        <ul className="list-disc pl-5">
          <li>Exam Week - Dec 15</li>
          <li>Sports Day - Dec 20</li>
        </ul>
      </div>
      <div className="mt-6 bg-white p-6 rounded-lg shadow">
        <h3>Latest Announcements</h3>
        <ul className="list-disc pl-5">
          <li>Final exam schedule posted</li>
          <li>Library hours updated</li>
        </ul>
      </div>
      <div className="mt-6 bg-white p-6 rounded-lg shadow">
        <h3>Recent Activities</h3>
        <ul className="list-disc pl-5">
          <li>Submitted assignment 3</li>
          <li>Attended lecture 4</li>
        </ul>
      </div>
    </div>
  )
}

export default StudentDashboard