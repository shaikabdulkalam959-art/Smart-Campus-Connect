import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const API_URL = '/api'

const navigation = [
  { id: 'dashboard', label: 'Overview', icon: '⌂' },
  { id: 'announcements', label: 'Announcements', icon: '◉' },
  { id: 'events', label: 'Campus events', icon: '▦' },
  { id: 'study-materials', label: 'Study materials', icon: '▤' },
  { id: 'complaints', label: 'Help & requests', icon: '♡' }
]

const pageLabels = {
  dashboard: 'Campus overview',
  announcements: 'Announcements',
  events: 'Campus events',
  'study-materials': 'Study materials',
  complaints: 'Help & requests'
}

const resourceNames = {
  announcements: 'announcements',
  events: 'events',
  'study-materials': 'study materials',
  complaints: 'requests'
}

const emptyData = { announcements: [], events: [], 'study-materials': [], complaints: [] }

async function request(path, options) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  })
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`)
  }
  return response.json()
}

function dateLabel(value) {
  if (!value) return 'Date to be announced'
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return value
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(parsed)
}

function creatorLabel(item) {
  if (!item.createdBy) return ''
  const creator = item.createdBy === 'admin' ? 'campus admin' : item.createdBy
  return `Shared by ${creator}`
}

function initials(role) {
  return role === 'admin' ? 'AD' : role === 'faculty' ? 'FC' : 'ST'
}

function CampusWorkspace({ role, onLogout }) {
  const location = useLocation()
  const navigate = useNavigate()
  const page = location.pathname.split('/')[2] || 'dashboard'
  const activePage = pageLabels[page] ? page : 'dashboard'
  const [data, setData] = useState(emptyData)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [search, setSearch] = useState('')
  const [formType, setFormType] = useState('')
  const [editingItem, setEditingItem] = useState(null)
  const [toast, setToast] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const refresh = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    const paths = Object.keys(emptyData)
    const results = await Promise.allSettled(paths.map((path) => request(`/${path}`)))
    const next = { ...emptyData }
    const failures = []
    results.forEach((result, index) => {
      if (result.status === 'fulfilled' && Array.isArray(result.value)) {
        next[paths[index]] = [...result.value].sort((a, b) => {
          const dateA = new Date(a.date || a.uploaded || 0).getTime() || 0
          const dateB = new Date(b.date || b.uploaded || 0).getTime() || 0
          if (paths[index] === 'events') {
            const today = new Date().setHours(0, 0, 0, 0)
            const upcomingA = dateA >= today
            const upcomingB = dateB >= today
            if (upcomingA !== upcomingB) return upcomingA ? -1 : 1
            return upcomingA ? dateA - dateB : dateB - dateA
          }
          return dateB - dateA
        })
      } else {
        failures.push(paths[index])
      }
    })
    setData(next)
    setLoadError(failures.length ? `Could not load ${failures.map((item) => resourceNames[item]).join(', ')}. Check that the campus API is running, then retry.` : '')
    setLoading(false)
  }, [])

  useEffect(() => {
    refresh()
    const interval = window.setInterval(refresh, 30000)
    return () => window.clearInterval(interval)
  }, [refresh])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const firstName = role === 'admin' ? 'Admin' : role === 'faculty' ? 'Faculty' : 'Student'
  const allItems = data[activePage] || []
  const filteredItems = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return allItems
    return allItems.filter((item) => Object.values(item).some((value) => String(value ?? '').toLowerCase().includes(term)))
  }, [allItems, search])

  const canShare = role === 'faculty' || role === 'admin'
  const canEdit = role === 'admin'

  const openForm = (type, item = null) => {
    if (item && !canEdit) return
    if (type !== 'complaints' && !canShare) {
      setToast('Faculty and administrators can share campus information.')
      return
    }
    setEditingItem(item)
    setFormType(type)
  }

  const handleCreate = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const values = Object.fromEntries(formData.entries())
    const payload = {
      announcements: { title: values.title, content: values.description, category: values.category, date: values.date || undefined, createdBy: role },
      events: { title: values.title, description: values.description, date: values.date, venue: values.venue, createdBy: role },
      'study-materials': { subject: values.subject, title: values.title, notes: values.notes, createdBy: role },
      complaints: { title: values.title, category: values.category, description: values.description, student: role }
    }[formType]

    try {
      setSubmitting(true)
      const method = editingItem ? 'PATCH' : 'POST'
      const endpoint = editingItem ? `/${formType}/${editingItem.id}` : `/${formType}`
      await request(endpoint, { method, body: JSON.stringify(payload) })
      await refresh()
      setFormType('')
      setEditingItem(null)
      setToast(editingItem ? 'Campus information updated.' : `${formType === 'complaints' ? 'Request' : formType === 'study-materials' ? 'Study material' : formType.slice(0, -1)} shared successfully.`)
    } catch (error) {
      setToast(`Could not save: ${error.message}`)
    } finally {
      setSubmitting(false)
    }
  }

  const navigateTo = (id) => navigate(`/${role}${id === 'dashboard' ? '' : `/${id}`}`)
  const openLabels = {
    dashboard: ['Post announcement', 'Add event', 'Share material', 'Report an issue'],
    announcements: ['Post announcement'],
    events: ['Add event'],
    'study-materials': ['Share material'],
    complaints: ['Report an issue']
  }
  const formTypeByLabel = {
    'Post announcement': 'announcements',
    'Add event': 'events',
    'Share material': 'study-materials',
    'Report an issue': 'complaints'
  }

  return (
    <div className="campus-app">
      <aside className="sidebar">
        <Link className="brand" to={`/${role}`} aria-label="Smart Campus Connect home">
          <span className="brand-mark">sc</span>
          <span><strong>campus</strong><small>SMART CONNECT</small></span>
        </Link>
        <div className="campus-label">YOUR CAMPUS</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.id} to={`/${role}${item.id === 'dashboard' ? '' : `/${item.id}`}`} className={`nav-link ${activePage === item.id ? 'active' : ''}`}>
              <span className="nav-icon">{item.icon}</span><span>{item.label}</span>
              {item.id === 'announcements' && data.announcements.length > 0 && <span className="nav-count">{data.announcements.length}</span>}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><span className="help-spark">✦</span><strong>Need a hand?</strong><p>We’re here to help you find your way around campus.</p><button onClick={() => navigateTo('complaints')}>Get support <span>→</span></button></div>
          <button className="profile-button" onClick={onLogout} title="Sign out">
            <span className="avatar">{initials(role)}</span>
            <span className="profile-copy"><strong>{firstName}</strong><small>{role} account</small></span>
            <span className="logout-icon">↗</span>
          </button>
        </div>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><b>/</b><strong>{pageLabels[activePage]}</strong></div>
          <div className="topbar-actions">
            <label className="search-box"><span>⌕</span><input aria-label="Search campus content" placeholder="Search this page..." value={search} onChange={(event) => setSearch(event.target.value)} /><kbd>⌘ K</kbd></label>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setToast('You’re all caught up!')}><span>♧</span><i /></button>
            <button className="avatar top-avatar" aria-label="Sign out" onClick={onLogout}>{initials(role)}</button>
          </div>
        </header>

        <section className="page-content">
          {loadError && <div className="alert-banner"><span>!</span><p>{loadError}</p><button onClick={refresh}>Try again</button></div>}
          {activePage === 'dashboard' ? (
            <DashboardView data={data} loading={loading} role={role} search={search} canShare={canShare} onAction={(label) => openForm(formTypeByLabel[label])} onNavigate={navigateTo} />
          ) : (
            <CollectionView
              page={activePage}
              items={filteredItems}
              loading={loading}
              onCreate={() => openForm(formTypeByLabel[openLabels[activePage][0]])}
              onEdit={(item) => openForm(activePage, item)}
              search={search}
              role={role}
              canShare={canShare}
              canEdit={canEdit}
            />
          )}
        </section>
      </main>

      {formType && <CreateModal type={formType} item={editingItem} onClose={() => { setFormType(''); setEditingItem(null) }} onSubmit={handleCreate} submitting={submitting} />}
      {toast && <div className="toast" role="status"><span>✓</span>{toast}</div>}
    </div>
  )
}

function DashboardView({ data, loading, role, search, canShare, onAction, onNavigate }) {
  const today = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())
  const searchTerm = search.trim().toLowerCase()
  const visibleAnnouncements = data.announcements.filter((item) => !searchTerm || `${item.title} ${item.content} ${item.category}`.toLowerCase().includes(searchTerm))
  const visibleEvents = data.events.filter((item) => !searchTerm || `${item.title} ${item.description} ${item.venue}`.toLowerCase().includes(searchTerm))
  const nextEvent = visibleEvents[0]
  const pendingRequests = data.complaints.filter((item) => item.status?.toLowerCase() !== 'resolved').length

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div><p className="eyebrow">{today}</p><h1>Good day, {role === 'admin' ? 'Campus admin' : role === 'faculty' ? 'Professor' : 'Student'} <span className="wave">✦</span></h1><p className="subheading">Here’s what’s happening across your campus today.</p></div>
        {canShare && <button className="primary-button" onClick={() => onAction('Post announcement')}><span>＋</span> Create announcement</button>}
      </div>

      <section className="welcome-banner">
        <div className="welcome-copy"><span className="banner-tag">CAMPUS LIFE, CONNECTED</span><h2>Your campus, all in one place.</h2><p>Stay in the loop, find your people, and make today count.</p><button onClick={() => onNavigate('events')}>Explore campus events <span>→</span></button></div>
        <div className="banner-art" aria-hidden="true"><div className="sun-orb" /><div className="art-ring ring-one" /><div className="art-ring ring-two" /><div className="art-book">✧</div><div className="art-star star-one">✦</div><div className="art-star star-two">✦</div></div>
      </section>

      <div className="section-title"><div><h2>Your campus at a glance</h2><p>A little snapshot of what’s going on.</p></div><span className="live-indicator"><i /> LIVE UPDATES</span></div>
      <section className="stats-grid">
        <StatCard icon="◉" tone="violet" label="Announcements" value={loading ? '—' : data.announcements.length} note="Keep up with campus news" />
        <StatCard icon="▦" tone="orange" label="Upcoming events" value={loading ? '—' : data.events.length} note={nextEvent ? `Next: ${nextEvent.title}` : 'Discover something new'} />
        <StatCard icon="▤" tone="blue" label="Study resources" value={loading ? '—' : data['study-materials'].length} note="Ready when you are" />
        <StatCard icon="♡" tone="green" label="Open requests" value={loading ? '—' : pendingRequests} note="We’re on it together" />
      </section>

      <div className="dashboard-columns">
        <section className="content-card announcements-card">
          <div className="card-heading"><div><span className="card-kicker">DON’T MISS A THING</span><h2>Latest announcements</h2></div><button className="text-button" onClick={() => onNavigate('announcements')}>See all <span>→</span></button></div>
          {loading ? <LoadingLine /> : visibleAnnouncements.length ? visibleAnnouncements.slice(0, 3).map((item, index) => <AnnouncementRow key={item.id} item={item} index={index} />) : <EmptyState title={searchTerm ? 'No matching announcements' : 'No announcements yet'} text={searchTerm ? 'Try another search.' : 'New campus updates will show up here.'} />}
        </section>
        <section className="content-card events-card">
          <div className="card-heading"><div><span className="card-kicker">MAKE IT A GOOD ONE</span><h2>Coming up</h2></div><button className="text-button" onClick={() => onNavigate('events')}>Calendar <span>→</span></button></div>
          {loading ? <LoadingLine /> : visibleEvents.length ? visibleEvents.slice(0, 3).map((item) => <EventRow key={item.id} item={item} />) : <EmptyState title={searchTerm ? 'No matching events' : 'Your next adventure awaits'} text={searchTerm ? 'Try another search.' : 'No events listed just yet.'} />}
        </section>
      </div>

      <section className="quick-actions">
        <div><span className="card-kicker">MAKE SOMETHING HAPPEN</span><h2>Quick actions</h2><p>Everything you need, just a click away.</p></div>
        <div className="action-buttons">
          {canShare && <button onClick={() => onAction('Add event')}><span className="action-icon orange">✦</span><span><strong>Host an event</strong><small>Bring people together</small></span><b>→</b></button>}
          {canShare && <button onClick={() => onAction('Share material')}><span className="action-icon blue">▤</span><span><strong>Share a resource</strong><small>Help everyone learn</small></span><b>→</b></button>}
          <button onClick={() => onAction('Report an issue')}><span className="action-icon green">♡</span><span><strong>Ask for help</strong><small>We’re listening</small></span><b>→</b></button>
        </div>
      </section>
      <footer className="page-footer"><span>Made for campus life</span><span>Small moments make a big campus. <b>✦</b></span></footer>
    </div>
  )
}

function StatCard({ icon, tone, label, value, note }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><p>{label}</p><strong>{value}</strong><small>{note}</small></article>
}

function AnnouncementRow({ item, index }) {
  const colors = ['violet', 'orange', 'blue']
  return <article className="announcement-row"><span className={`announcement-dot ${colors[index % colors.length]}`} /><div className="row-copy"><div className="row-title-line"><h3>{item.title}</h3><span className="category-pill">{item.category || 'Campus'}</span></div><p>{item.content}</p><small>{dateLabel(item.date)}{creatorLabel(item) ? ` · ${creatorLabel(item)}` : ''}</small></div><span className="row-arrow">↗</span></article>
}

function EventRow({ item }) {
  const date = item.date ? new Date(item.date) : null
  const validDate = date && !Number.isNaN(date.getTime())
  return <article className="event-row"><div className="event-date"><strong>{validDate ? date.getDate() : '✦'}</strong><small>{validDate ? date.toLocaleDateString('en', { month: 'short' }).toUpperCase() : 'SOON'}</small></div><div className="row-copy"><h3>{item.title}</h3><p>{item.venue || 'Campus'}{item.description ? ` · ${item.description}` : ''}</p>{creatorLabel(item) && <small>{creatorLabel(item)}</small>}</div><span className="row-arrow">↗</span></article>
}

function CollectionView({ page, items, loading, onCreate, onEdit, search, role, canShare, canEdit }) {
  const title = pageLabels[page]
  const description = {
    announcements: 'The latest news, notes, and little things worth knowing.',
    events: 'Find your next campus moment, from study sessions to celebrations.',
    'study-materials': 'Shared notes and resources to make the next chapter easier.',
    complaints: 'Tell us what could be better. Your campus is listening.'
  }[page]

  return (
    <div className="collection-page">
      <div className="page-heading"><div><p className="eyebrow">YOUR CAMPUS, YOUR COMMUNITY</p><h1>{title}</h1><p className="subheading">{description}</p></div>{(canShare || page === 'complaints') && <button className="primary-button" onClick={onCreate}><span>＋</span> {page === 'events' ? 'Add event' : page === 'study-materials' ? 'Share material' : page === 'complaints' ? 'New request' : 'Post announcement'}</button>}</div>
      <div className="collection-toolbar"><span>{loading ? 'Loading your campus...' : `${items.length} ${items.length === 1 ? 'item' : 'items'}`}{search ? ` matching “${search}”` : ''} <small className="access-note">{role === 'student' ? '· Full details are viewable' : role === 'faculty' ? '· You can share campus information' : '· Admin can edit campus information'}</small></span><span className="live-indicator"><i /> CONNECTED</span></div>
      {loading ? <div className="collection-grid"><LoadingLine /><LoadingLine /></div> : items.length ? (
        <div className="collection-grid">{items.map((item) => <CollectionCard key={item.id} page={page} item={item} canEdit={canEdit} onEdit={onEdit} />)}</div>
      ) : <div className="empty-panel"><span className="empty-illustration">✦</span><h2>{search ? 'Nothing found this time' : 'A fresh page, full of possibility.'}</h2><p>{search ? 'Try another search, or clear the search box.' : `There aren’t any ${resourceNames[page]} here yet. Add the first one and get the conversation started.`}</p>{!search && <button className="primary-button" onClick={onCreate}>＋ Add the first one</button>}</div>}
    </div>
  )
}

function CollectionCard({ page, item, canEdit, onEdit }) {
  const editButton = canEdit && <button className="card-edit-button" onClick={() => onEdit(item)}>Edit</button>
  if (page === 'events') return <article className="collection-card"><div className="collection-card-top"><span className="collection-icon orange">✦ EVENT</span><span className="date-chip">{dateLabel(item.date)}</span></div><h2>{item.title}</h2><p>{item.description || 'A new campus event. Join in and be part of it.'}</p><div className="collection-card-foot"><span>⌖ {item.venue || 'Campus venue'}</span>{creatorLabel(item) && <small>{creatorLabel(item)}</small>}{editButton || <span className="card-link-arrow" aria-hidden="true">↗</span>}</div></article>
  if (page === 'study-materials') return <article className="collection-card"><div className="collection-card-top"><span className="collection-icon blue">▤ RESOURCE</span><span className="date-chip">{dateLabel(item.uploaded)}</span></div><h2>{item.title}</h2><p>{item.notes || `Study material shared for ${item.subject || 'your campus'}.`}</p><div className="collection-card-foot"><span>▤ {item.subject || 'General'}</span>{creatorLabel(item) && <small>{creatorLabel(item)}</small>}{editButton || <span className="card-link-arrow" aria-hidden="true">↗</span>}</div></article>
  if (page === 'complaints') return <article className="collection-card"><div className="collection-card-top"><span className="collection-icon green">♡ REQUEST</span><span className={`status-chip ${(item.status || 'pending').toLowerCase().replace(/\s/g, '-')}`}>{item.status || 'Pending'}</span></div><h2>{item.title}</h2><p>{item.description || 'Your message has been received.'}</p><div className="collection-card-foot"><span>{item.category || 'General support'}</span>{editButton || <span className="card-link-arrow" aria-hidden="true">↗</span>}</div></article>
  return <article className="collection-card"><div className="collection-card-top"><span className="collection-icon violet">◉ UPDATE</span><span className="date-chip">{dateLabel(item.date)}</span></div><h2>{item.title}</h2><p>{item.content || 'A new update from your campus community.'}</p><div className="collection-card-foot"><span>{item.category || 'Campus'}</span>{creatorLabel(item) && <small>{creatorLabel(item)}</small>}{editButton || <span className="card-link-arrow" aria-hidden="true">↗</span>}</div></article>
}

function LoadingLine() {
  return <div className="loading-line"><span /><span /><span /></div>
}

function EmptyState({ title, text }) {
  return <div className="small-empty"><span>✦</span><div><strong>{title}</strong><p>{text}</p></div></div>
}

function CreateModal({ type, item, onClose, onSubmit, submitting }) {
  const config = {
    announcements: { title: item ? 'Edit announcement' : 'Share an announcement', subtitle: 'A little update can make someone’s day.', fields: [['title', 'Title', 'text'], ['description', 'What would you like everyone to know?', 'textarea'], ['category', 'Category', 'select'], ['date', 'Published date', 'date']] },
    events: { title: item ? 'Edit event details' : 'Bring people together', subtitle: 'Add something lovely to the campus calendar.', fields: [['title', 'Event name', 'text'], ['description', 'Event details', 'textarea'], ['date', 'When is it?', 'date'], ['venue', 'Where is it?', 'text']] },
    'study-materials': { title: item ? 'Edit study notes' : 'Share a study resource', subtitle: 'Help your campus community learn together.', fields: [['title', 'Resource title', 'text'], ['subject', 'Subject', 'text'], ['notes', 'Notes and study details', 'textarea']] },
    complaints: { title: 'How can we help?', subtitle: 'Tell us what’s going on and we’ll take it from here.', fields: [['title', 'What do you need help with?', 'text'], ['description', 'Tell us a little more', 'textarea'], ['category', 'Category', 'select']] }
  }[type]
  const categoryOptions = type === 'announcements' ? ['general', 'academic', 'event'] : ['facility', 'food', 'technology', 'other']
  const initialValues = {
    title: item?.title || '',
    description: item?.content || item?.description || '',
    date: item?.date || '',
    venue: item?.venue || '',
    category: item?.category || categoryOptions[0],
    subject: item?.subject || '',
    notes: item?.notes || ''
  }

  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="create-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={onClose} aria-label="Close">×</button><span className="modal-spark">✦</span><p className="eyebrow">LET’S MAKE CAMPUS BETTER</p><h2 id="modal-title">{config.title}</h2><p className="modal-subtitle">{config.subtitle}</p><form onSubmit={onSubmit}>{config.fields.map(([name, label, kind]) => <label key={name} className="form-field">{label}{kind === 'textarea' ? <textarea name={name} rows="3" required placeholder="Write something..." defaultValue={initialValues[name]} /> : kind === 'select' ? <select name={name} defaultValue={initialValues[name]}>{categoryOptions.map((option) => <option key={option} value={option}>{option[0].toUpperCase() + option.slice(1)}</option>)}</select> : <input name={name} type={kind} required={name !== 'date' || type === 'events'} placeholder={name === 'date' ? '' : 'Type here...'} defaultValue={initialValues[name]} />}</label>)}<div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Maybe later</button><button type="submit" className="primary-button" disabled={submitting}>{submitting ? 'Saving...' : item ? 'Save changes' : 'Share with campus'} <span>→</span></button></div></form></section></div>
}

export default CampusWorkspace
