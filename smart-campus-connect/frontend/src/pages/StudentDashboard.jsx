const StudentDashboard = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold mb-4">Student Dashboard</h2>
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-white p-6 rounded-lg shadow"><h3>Attendance</h3><p className="text-3xl font-bold">85%</p></div>
      <div className="bg-white p-6 rounded-lg shadow"><h3>Total Courses</h3><p className="text-3xl font-bold">5</p></div>
    </div>
  </div>
)
export default StudentDashboard
