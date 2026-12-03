import React, { useState, useEffect } from 'react'
import { useAuth } from './context/AuthContext'

const Complaints = () => {
  const { user, role } = useAuth()
  const [complaints, setComplaints] = useState([])
  const [statusFilter, setStatusFilter] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem('complaints')
    if (stored) {
      setComplaints(JSON.parse(stored))
    }
  }, [])

  useEffect(() => {
    if (complaints.length > 0) {
      localStorage.setItem('complaints', JSON.stringify(complaints))
    }
  }, [complaints])

  const handleSubmit = (e: any) => {
    e.preventDefault()
    const newComplaint = {
      id: Date.now(),
      title: e.target.title.value,
      category: e.target.category.value,
      description: e.target.description.value,
      status: 'Pending',
      student: user,
    }
    setComplaints([...complaints, newComplaint])
    e.target.reset()
  }

  const handleStatusChange = (complaintId: number, newStatus: string) => {
    setComplaints(
      complaints.map((c: any) =>
        c.id === complaintId ? {...c, status: newStatus} : c
      )
    )
  }

  const filtered = complaints.filter((c: any) => {
    const matchesStatus = !statusFilter || c.status === statusFilter
    return matchesStatus
  })

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Complaint Management</h2>

      {/* Student Complaint Submission */}
      {role === 'student' && (
        <div className="mb-6 bg-white p-6 rounded-lg shadow">
          <h3>Submit Complaint</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Complaint Title</label>
              <input type="text" name="title" required className="w-full p-2 border rounded" />
            </div>
            <div className="mb-3">
              <label>Category</label>
              <select name="category" required className="w-full p-2 border rounded">
                <option value="">Select category</option>
                <option value="academic">Academic</option>
                <option value="hostel">Hostel</option>
                <option value="facility">Facility</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="mb-3">
              <label>Description</label>
              <textarea name="description" required className="w-full p-2 border rounded" rows={3} /></textarea>
            </div>
            <button type="submit" className="btn bg-indigo-600 text-white">Submit Complaint</button>
          </form>
        </div>
      )}

      {/* Admin Complaint Status Management */}
      {role === 'admin' && (
        <div className="mb-6 bg-white p-6 rounded-lg shadow">
          <h3>Change Status</h3>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="mb-3 p-2 border rounded"
          >
            <option value="">Show all</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      )}

      {/* Complaints List */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3>{filtered.length} Complaints</h3>
        {filtered.length === 0 && <p className="text-gray-500">No complaints found.</p>}
        <ul className="list-disc pl-5 mt-4">
          {filtered.map:(c: any) => (
            <li key={c.id} className="mb-3">
              <h4 className="font-medium">{c.title}</h4>
              <p className="text-gray-500 text-sm">{c.category}</p>
              <p className="text-sm">{c.description}</p>
              <p className="text-xs font-medium">{c.status} • {c.student}</p>
              {role === 'admin' && (
                <div className="mt-2">
                  <select
                    onChange={(e) => handleStatusChange(c.id, e.target.value)}
                    className="p-1 border rounded ml-2"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Complaints