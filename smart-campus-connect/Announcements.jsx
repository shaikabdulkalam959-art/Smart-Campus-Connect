import React, { useState, useEffect } from 'react'
import { useAuth } from './context/AuthContext'

const Announcements = () => {
  const { user, role, login, logout } = useAuth()
  const [announcements, setAnnouncements] = useState([])
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem('announcements')
    if (stored) {
      setAnnouncements(JSON.parse(stored))
    }
  }, [])

  useEffect(() => {
    if (announcements.length > 0) {
      localStorage.setItem('announcements', JSON.stringify(announcements))
    }
  }, [announcements])

  const filtered = announcements.filter((a: any) => {
    const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.content.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = !category || a.category === category
    return matchesSearch && matchesCategory
  })

  const handleCreate = (e: any) => {
    e.preventDefault()
    const newAnnouncement = {
      id: Date.now(),
      title: e.target.title.value,
      content: e.target.content.value,
      category: e.target.category.value,
      date: new Date().toLocaleDateString(),
    }
    setAnnouncements([...announcements, newAnnouncement])
    e.target.reset()
  }

  const handleDelete = (id: number) => {
    setAnnouncements(announcements.filter((a: any) => a.id !== id))
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Announcements</h2>

      {/* Create Announcement Form (Faculty/Admin) */}
      {role === 'faculty' || role === 'admin' && (
        <div className="mb-6 bg-white p-6 rounded-lg shadow">
          <h3>Create Announcement</h3>
          <form onSubmit={handleCreate}>
            <div className="mb-3">
              <label>Title</label>
              <input type="text" name="title" required className="w-full p-2 border rounded" />
            </div>
            <div className="mb-3">
              <label>Content</label>
              <textarea name="content" required className="w-full p-2 border rounded" rows={3} /></textarea>
            </div>
            <div className="mb-3">
              <label>Category</label>
              <select name="category" required className="w-full p-2 border rounded">
                <option value="">Select category</option>
                <option value="general">General</option>
                <option value="academic">Academic</option>
                <option value="event">Event</option>
                <option value="important">Important</option>
              </select>
            </div>
            <button type="submit" className="btn bg-indigo-600 text-white">Publish</button>
          </form>
        </div>
      )}

      {/* Announcement Filters */}
      <div className="mb-4">
        <div className="flex gap-4">
          <div>
            <label className="mr-2">Filter by category:</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="p-1 border rounded"
            >
              <option value="">All</option>
              <option value="general">General</option>
              <option value="academic">Academic</option>
              <option value="event">Event</option>
              <option value="important">Important</option>
            </select>
          </div>
          <div>
            <label className="mr-2">Search:</label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search announcements..."
              className="p-1 border rounded w-64"
            />
          </div>
        </div>
      </div>

      {/* Announcements List */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3>{filtered.length} Announcements</h3>
        {filtered.length === 0 && <p className="text-gray-500">No announcements found.</p>}
        <ul className="list-disc pl-5 mt-4">
          {filtered.map((a: any) => (
            <li key={a.id} className="mb-3">
              <h4 className="font-medium">{a.title}</h4>
              <p className="text-gray-500 text-sm">{a.date}</p>
              <p className="text-sm">{a.content.substring(0, 100)}...</p>
              {role === 'faculty' || role === 'admin' && (
                <div className="mt-2 text-xs">
                  <button className="text-blue-600 mr-2">Edit</button>
                  <button className="text-red-600">Delete</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Announcements