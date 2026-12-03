const express = require('express')
const path = require('path')
const fs = require('fs')
const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Serve static files from frontend
app.use(express.static(path.join(__dirname, '..', 'frontend')))

// Helper functions for LocalStorage persistence
const readData = (file) => {
  const filePath = path.join(__dirname, file)
  return fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf-8')) : []
}

const writeData = (file, data) => {
  const filePath = path.join(__dirname, file)
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
}

const updateRecord = (file, id, updates, fields, res) => {
  const records = readData(file)
  const record = records.find(item => String(item.id) === id)
  if (!record) {
    res.status(404).json({ error: 'Record not found' })
    return
  }
  fields.forEach(field => {
    if (updates[field] !== undefined) record[field] = updates[field]
  })
  writeData(file, records)
  res.json(record)
}

// Routes - Announcements
app.get('/api/announcements', (req, res) => {
  let announcements = readData('announcements.json')
  const category = req.query.category
  const search = req.query.search
  if (category) {
    announcements = announcements.filter(a => a.category === category)
  }
  if (search) {
    announcements = announcements.filter(a =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.content.toLowerCase().includes(search.toLowerCase())
    )
  }
  res.json(announcements)
})

app.post('/api/announcements', (req, res) => {
  const announcements = readData('announcements.json')
  const newAnnouncement = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content,
    category: req.body.category,
    date: req.body.date || new Date().toISOString().slice(0, 10),
    createdBy: req.body.createdBy || 'campus'
  }
  announcements.push(newAnnouncement)
  writeData('announcements.json', announcements)
  res.status(201).json(newAnnouncement)
})

app.patch('/api/announcements/:id', (req, res) => {
  updateRecord('announcements.json', req.params.id, req.body, ['title', 'content', 'category', 'date'], res)
})

app.delete('/api/announcements/:id', (req, res) => {
  let announcements = readData('announcements.json')
  announcements = announcements.filter(a => a.id !== parseInt(req.params.id))
  writeData('announcements.json', announcements)
  res.json({ success: true })
})

// Routes - Events
app.get('/api/events', (req, res) => {
  let events = readData('events.json')
  res.json(events)
})

app.post('/api/events', (req, res) => {
  const events = readData('events.json')
  const newEvent = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description,
    date: req.body.date,
    venue: req.body.venue,
    createdBy: req.body.createdBy || 'campus'
  }
  events.push(newEvent)
  writeData('events.json', events)
  res.status(201).json(newEvent)
})

app.patch('/api/events/:id', (req, res) => {
  updateRecord('events.json', req.params.id, req.body, ['title', 'description', 'date', 'venue'], res)
})

app.delete('/api/events/:id', (req, res) => {
  let events = readData('events.json')
  events = events.filter(e => e.id !== parseInt(req.params.id))
  writeData('events.json', events)
  res.json({ success: true })
})

// Routes - Complaints
app.get('/api/complaints', (req, res) => {
  let complaints = readData('complaints.json')
  const status = req.query.status
  if (status) {
    complaints = complaints.filter(c => c.status === status)
  }
  res.json(complaints)
})

app.post('/api/complaints', (req, res) => {
  const complaints = readData('complaints.json')
  const newComplaint = {
    id: Date.now(),
    title: req.body.title,
    category: req.body.category,
    description: req.body.description,
    status: 'Pending',
    student: req.body.student
  }
  complaints.push(newComplaint)
  writeData('complaints.json', complaints)
  res.status(201).json(newComplaint)
})

app.patch('/api/complaints/:id', (req, res) => {
  updateRecord('complaints.json', req.params.id, req.body, ['title', 'category', 'description', 'status'], res)
})

app.patch('/api/complaints/:id/status', (req, res) => {
  let complaints = readData('complaints.json')
  const complaint = complaints.find(c => c.id === parseInt(req.params.id))
  if (complaint) {
    complaint.status = req.body.status
    writeData('complaints.json', complaints)
    res.json({ success: true, complaint })
  } else {
    res.status(404).json({ error: 'Complaint not found' })
  }
})

// Routes - Study Materials
app.get('/api/study-materials', (req, res) => {
  let materials = readData('study-materials.json')
  const subject = req.query.subject
  const search = req.query.search
  if (subject) {
    materials = materials.filter(m => m.subject === subject)
  }
  if (search) {
    materials = materials.filter(m =>
      m.title.toLowerCase().includes(search.toLowerCase())
    )
  }
  res.json(materials)
})

app.post('/api/study-materials', (req, res) => {
  const materials = readData('study-materials.json')
  const newMaterial = {
    id: Date.now(),
    subject: req.body.subject,
    title: req.body.title,
    notes: req.body.notes || '',
    uploaded: new Date().toISOString().slice(0, 10),
    createdBy: req.body.createdBy || 'campus'
  }
  materials.push(newMaterial)
  writeData('study-materials.json', materials)
  res.status(201).json(newMaterial)
})

app.patch('/api/study-materials/:id', (req, res) => {
  updateRecord('study-materials.json', req.params.id, req.body, ['title', 'subject', 'notes'], res)
})

// Root route
app.get('/', (req, res) => {
  res.send('Smart Campus Connect API')
})

// Start server
app.listen(PORT, () => {
  console.log(`Smart Campus Connect backend running on port ${PORT}`)
})

module.exports = app