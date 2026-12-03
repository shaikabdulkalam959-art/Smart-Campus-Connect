import React, { useState, useEffect } from 'react'
import { useAuth } from './context/AuthContext'

const StudyMaterials = () => {
  const { user, role } = useAuth()
  const [materials, setMaterials] = useState([])
  const [subjects, setSubjects] = useState([])
  const [search, setSearch] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem('studyMaterials')
    if (stored) {
      setMaterials(JSON.parse(stored))
    }
    const storedSubjects = localStorage.getItem('subjects')
    if (storedSubjects) {
      setSubjects(JSON.parse(storedSubjects))
    }
  }, [])

  useEffect(() => {
    if (materials.length > 0) {
      localStorage.setItem('studyMaterials', JSON.stringify(materials))
    }
    if (subjects.length > 0) {
      localStorage.setItem('subjects', JSON.stringify(subjects))
    }
  }, [materials, subjects])

  const handleAdd = (e: any) => {
    e.preventDefault()
    const newMaterial = {
      id: Date.now(),
      subject: e.target.subject.value,
      title: e.target.title.value,
      uploaded: new Date().toLocaleDateString(),
    }
    setMaterials([...materials, newMaterial])
    setSubjects([...new Set([...subjects, newMaterial.subject])])
    e.target.reset()
  }

  const filtered = materials.filter((m: any) => {
    const matchesSubject = !selectedSubject || m.subject === selectedSubject
    const matchesSearch = m.title.toLowerCase().includes(search.toLowerCase())
    return matchesSubject && matchesSearch
  })

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Study Materials</h2>

      {/* Add Material Form (Faculty) */}
      {role === 'faculty' && (
        <div className="mb-6 bg-white p-6 rounded-lg shadow">
          <h3>Add Study Material</h3>
          <form onSubmit={handleAdd}>
            <div className="mb-3">
              <label>Subject</label>
              <select name="subject" required className="w-full p-2 border rounded">
                <option value="">Select subject</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Biology">Biology</option>
                <option value="Computer Science">Computer Science</option>
                <option value="English">English</option>
                <option value="History">History</option>
                <option value="Mathematics">Mathematics</option>
              </select>
            </div>
            <div className="mb-3">
              <label>Material Title</label>
              <input type="text" name="title" required className="w-full p-2 border rounded" />
            </div>
            <button type="submit" className="btn bg-indigo-600 text-white">Add Material</button>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="mb-4">
        <div className="flex gap-4">
          {selectedSubject && (
            <div>
              <label className="mr-2">Subject:</label>
              <span className="text-indigo-600 font-medium">{selectedSubject}</span>
              <button
                onClick={() => setSelectedSubject('')}
                className="ml-2 text-blue-600 underline cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}
          <div>
            <label className="mr-2">Search:</label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search materials..."
              className="p-1 border rounded w-64"
            />
          </div>
        </div>
      </div>

      {/* Materials List */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3>{filtered.length} Materials</h3>
        {filtered.length === 0 && <p className="text-gray-500">No materials found.</p>}
        <ul className="list-disc pl-5 mt-4">
          {filtered.map((m: any) => (
            <li key={m.id} className="mb-3 flex justify-between">
              <div>
                <h4 className="font-medium">{m.title}</h4>
                <p className="text-gray-500 text-sm">{m.subject} • {m.uploaded}</p>
              </div>
              {role === 'faculty' && (
                <button className="text-red-600 text-sm">Remove</button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default StudyMaterials