import React, { useState, useEffect } from 'react'
import { useAuth } from './context/AuthContext'

const Events = () => {
  const { user, role } = useAuth()
  const [events, setEvents] = useState([])
  const [registrations, setRegistrations] = useState({})

  useEffect(() => {
    const stored = localStorage.getItem('events')
    if (stored) {
      setEvents(JSON.parse(stored))
    }
    const storedReg = localStorage.getItem('eventRegistrations')
    if (storedReg) {
      setRegistrations(JSON.parse(storedReg))
    }
  }, [])

  useEffect(() => {
    if (events.length > 0) {
      localStorage.setItem('events', JSON.stringify(events))
    }
    if (Object.keys(registrations).length > 0) {
      localStorage.setItem('eventRegistrations', JSON.stringify(registrations))
    }
  }, [events, registrations])

  const handleCreate = (e: any) => {
    e.preventDefault()
    const newEvent = {
      id: Date.now(),
      title: e.target.title.value,
      description: e.target.description.value,
      date: e.target.date.value,
      venue: e.target.venue.value,
    }
    setEvents([...events, newEvent])
    e.target.reset()
  }

  const handleRegister = (eventId: number) => {
    const alreadyRegistered = registrations[eventId]
    if (alreadyRegistered) {
      alert('You are already registered for this event!')
      return
    }
    setRegistrations({
      ...registrations,
      [eventId]: true,
    })
    localStorage.setItem('eventRegistrations', JSON.stringify(registrations))
    alert('Successfully registered for the event!')
  }

  const eventRegistrations = Object.keys(registrations).length

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Events</h2>

      {/* Create Event Form (Faculty/Admin) */}
      {role === 'faculty' || role === 'admin' && (
        <div className="mb-6 bg-white p-6 rounded-lg shadow">
          <h3>Create Event</h3>
          <form onSubmit={handleCreate}>
            <div className="mb-3">
              <label>Event Title</label>
              <input type="text" name="title" required className="w-full p-2 border rounded" />
            </div>
            <div className="mb-3">
              <label>Description</label>
              <textarea name="description" required className="w-full p-2 border rounded" rows={3} /></textarea>
            </div>
            <div className="mb-3">
              <label>Date</label>
              <input type="date" name="date" required className="w-full p-2 border rounded" />
            </div>
            <div className="mb-3">
              <label>Venue</label>
              <input type="text" name="venue" required className="w-full p-2 border rounded" />
            </div>
            <button type="submit" className="btn bg-indigo-600 text-white">Create Event</button>
          </form>
        </div>
      )}

      {/* Events List */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3>Upcoming Events {eventRegistrations > 0 && `(${eventRegistrations} registrations)`}</h3>
        {events.length === 0 && <p className="text-gray-500">No events found.</p>}
        <ul className="list-disc pl-5 mt-4">
          {events.map((e: any) => (
            <li key={e.id} className="mb-4">
              <h4 className="font-medium">{e.title}</h4>
              <p className="text-gray-500 text-sm">{e.description}</p>
              <p className="text-sm">
                <span className="font-medium">Date:</span> {e.date}
                <span className="ml-4 font-medium">Venue:</span> {e.venue}
              </p>
              {role === 'faculty' || role === 'admin' && (
                <div className="mt-2 text-xs">
                  <button className="text-blue-600 mr-2">Edit</button>
                  <button className="text-red-600">Delete</button>
                </div>
              )}
              <button
                onClick={() => handleRegister(e.id)}
                className={`btn ${registrations[e.id] ? 'bg-green-500' : 'bg-indigo-600'} text-white px-4 py-2 rounded hover${registrations[e.id] ? ':bg-green-600' : ''} transition`}
              >
                {registrations[e.id] ? 'Registered' : 'Register'}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Events