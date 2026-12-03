import { getDatabase } from '@netlify/database'

const db = getDatabase()

// Map API resources to their table and editable fields (API name -> column name)
const resources = {
  announcements: {
    table: 'announcements',
    fields: { title: 'title', content: 'content', category: 'category', date: 'date', createdBy: 'created_by' },
    editable: ['title', 'content', 'category', 'date']
  },
  events: {
    table: 'events',
    fields: { title: 'title', description: 'description', date: 'date', venue: 'venue', createdBy: 'created_by' },
    editable: ['title', 'description', 'date', 'venue']
  },
  complaints: {
    table: 'complaints',
    fields: { title: 'title', category: 'category', description: 'description', status: 'status', student: 'student' },
    editable: ['title', 'category', 'description', 'status']
  },
  'study-materials': {
    table: 'study_materials',
    fields: { subject: 'subject', title: 'title', notes: 'notes', uploaded: 'uploaded', createdBy: 'created_by' },
    editable: ['title', 'subject', 'notes']
  }
}

const toApi = (resource, row) => {
  const out = { id: Number(row.id) }
  for (const [key, column] of Object.entries(resource.fields)) {
    if (row[column] !== null && row[column] !== undefined) out[key] = row[column]
  }
  return out
}

const today = () => new Date().toISOString().slice(0, 10)

const defaultsFor = (name, body) => {
  switch (name) {
    case 'announcements':
      return { ...body, content: body.content ?? '', date: body.date || today(), createdBy: body.createdBy || 'campus' }
    case 'events':
      return { ...body, description: body.description ?? '', createdBy: body.createdBy || 'campus' }
    case 'complaints':
      return { ...body, description: body.description ?? '', status: 'Pending' }
    case 'study-materials':
      return { ...body, notes: body.notes || '', uploaded: today(), createdBy: body.createdBy || 'campus' }
  }
}

const json = (data, status = 200) => Response.json(data, { status })

export default async (req) => {
  const url = new URL(req.url)
  const parts = url.pathname.replace(/^\/api\/?/, '').split('/').filter(Boolean)
  const [name, id, action] = parts
  const resource = resources[name]
  if (!resource) return json({ message: 'Smart Campus Connect API' }, name ? 404 : 200)

  const { table } = resource
  const client = db.pool

  try {
    if (req.method === 'GET' && !id) {
      const { rows } = await client.query(`SELECT * FROM ${table} ORDER BY id ASC`)
      let items = rows.map((row) => toApi(resource, row))
      const search = url.searchParams.get('search')?.toLowerCase()
      for (const filter of ['category', 'status', 'subject']) {
        const value = url.searchParams.get(filter)
        if (value) items = items.filter((item) => item[filter] === value)
      }
      if (search) {
        items = items.filter((item) =>
          [item.title, item.content, item.description].some((text) => text?.toLowerCase().includes(search))
        )
      }
      return json(items)
    }

    if (req.method === 'POST' && !id) {
      const body = defaultsFor(name, await req.json())
      const keys = Object.keys(resource.fields).filter((key) => body[key] !== undefined)
      if (!body.title) return json({ error: 'Title is required' }, 400)
      const columns = keys.map((key) => resource.fields[key])
      const placeholders = keys.map((_, i) => `$${i + 1}`)
      const { rows } = await client.query(
        `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${placeholders.join(', ')}) RETURNING *`,
        keys.map((key) => body[key])
      )
      return json(toApi(resource, rows[0]), 201)
    }

    if ((req.method === 'PATCH' || req.method === 'PUT') && id) {
      const body = await req.json()
      const allowed = action === 'status' ? ['status'] : resource.editable
      const keys = allowed.filter((key) => resource.fields[key] && body[key] !== undefined)
      if (!/^\d+$/.test(id)) return json({ error: 'Record not found' }, 404)
      let row
      if (keys.length === 0) {
        ;({ rows: [row] } = await client.query(`SELECT * FROM ${table} WHERE id = $1`, [id]))
      } else {
        const sets = keys.map((key, i) => `${resource.fields[key]} = $${i + 1}`)
        ;({ rows: [row] } = await client.query(
          `UPDATE ${table} SET ${sets.join(', ')} WHERE id = $${keys.length + 1} RETURNING *`,
          [...keys.map((key) => body[key]), id]
        ))
      }
      if (!row) return json({ error: 'Record not found' }, 404)
      const record = toApi(resource, row)
      return json(action === 'status' ? { success: true, complaint: record } : record)
    }

    if (req.method === 'DELETE' && id) {
      if (!/^\d+$/.test(id)) return json({ success: true })
      await client.query(`DELETE FROM ${table} WHERE id = $1`, [id])
      return json({ success: true })
    }

    return json({ error: 'Method not allowed' }, 405)
  } catch (error) {
    console.error(error)
    return json({ error: 'Something went wrong' }, 500)
  }
}

export const config = {
  path: ['/api', '/api/*']
}
