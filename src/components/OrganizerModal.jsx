import React, { useState, useEffect } from 'react'

export default function OrganizerModal({ visible, onClose, onAdd, prefillUser }) {
  // organizer details
  const [orgId, setOrgId] = useState('')
  const [password, setPassword] = useState('')
  const [orgName, setOrgName] = useState('')
  const [orgEmail, setOrgEmail] = useState('')
  const [orgPhone, setOrgPhone] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)
  
  // event form
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [desc, setDesc] = useState('')
  const [msg, setMsg] = useState('')
  
  // events list for editing
  const [events, setEvents] = useState([])
  const [editingEvent, setEditingEvent] = useState(null)
  const [registrations, setRegistrations] = useState([])
  const [selectedEventForRegs, setSelectedEventForRegs] = useState(null)
  const [selectedEventRegs, setSelectedEventRegs] = useState([])
  const [view, setView] = useState('add') // 'add' or 'list'

  // Load organizer login state and events on mount
  useEffect(() => {
    try {
      const org = JSON.parse(localStorage.getItem('sf_organizer') || 'null')
      if (org) {
        setOrgId(org.orgId)
        setOrgName(org.orgName)
        setOrgEmail(org.orgEmail)
        setOrgPhone(org.orgPhone)
        setLoggedIn(true)
      }
    } catch (err) {}
    loadEvents()
    loadRegistrations()

    // Listen for registration updates dispatched from RegisterModal
    function onRegsUpdate() { loadRegistrations() }
    window.addEventListener('sf_registrations_updated', onRegsUpdate)
    return () => window.removeEventListener('sf_registrations_updated', onRegsUpdate)
  }, [])

  function loadRegistrations() {
    try {
      const regs = JSON.parse(localStorage.getItem('sf_registrations') || '[]')
      setRegistrations(regs)
    } catch (err) { setRegistrations([]) }
  }

  function loadEvents() {
    try {
      const added = JSON.parse(localStorage.getItem('sf_added_events') || '[]')
      setEvents(added)
    } catch (err) { setEvents([]) }
  }

  if (!visible) return null

  function handleLogin(e) {
    e.preventDefault()
    if (!orgId.trim() || !password.trim() || !orgName.trim() || !orgEmail.trim()) {
      return setMsg('Please fill in all organizer details')
    }
    // Save organizer details (except password)
    try {
      const org = { orgId, orgName, orgEmail, orgPhone }
      localStorage.setItem('sf_organizer', JSON.stringify(org))
      setLoggedIn(true)
      setMsg('Logged in successfully')
    } catch (err) {
      setMsg('Could not save organizer details')
    }
  }

  function handleAdd(e) {
    e.preventDefault()
    if (!name.trim() || !date || !time) return setMsg('Please provide title, date and time')
    
    try {
      const existing = JSON.parse(localStorage.getItem('sf_added_events') || '[]')
      const ev = {
        id: Date.now(), // unique id for editing
        title: name.trim(),
        date,
        time,
        description: desc,
        addedBy: orgName,
        organizerId: orgId
      }
      
      if (editingEvent) {
        // Update existing event
        const idx = existing.findIndex(e => e.id === editingEvent.id)
        if (idx !== -1) {
          existing[idx] = { ...ev, id: editingEvent.id }
          setMsg('Event updated')
        }
      } else {
        // Add new event
        existing.push(ev)
        setMsg('Event added')
      }
      
      localStorage.setItem('sf_added_events', JSON.stringify(existing))
      loadEvents()
      onAdd && onAdd()
      
      // Clear form
      setName('')
      setDate('')
      setTime('')
      setDesc('')
      setEditingEvent(null)
      
      if (view === 'list') setView('add')
    } catch (err) {
      setMsg('Could not save event')
    }
  }

  function handleLogout() {
    try {
      localStorage.removeItem('sf_organizer')
      setLoggedIn(false)
      setOrgId('')
      setOrgName('')
      setOrgEmail('')
      setOrgPhone('')
      setPassword('')
      setMsg('Logged out')
    } catch (err) {}
  }

  function handleEdit(ev) {
    setEditingEvent(ev)
    setName(ev.title)
    setDate(ev.date)
    setTime(ev.time)
    setDesc(ev.description || '')
    setView('add')
  }

  function handleDelete(ev) {
    try {
      const existing = JSON.parse(localStorage.getItem('sf_added_events') || '[]')
      const filtered = existing.filter(e => e.id !== ev.id)
      localStorage.setItem('sf_added_events', JSON.stringify(filtered))
      loadEvents()
      onAdd && onAdd()
      setMsg('Event deleted')
    } catch (err) {
      setMsg('Could not delete event')
    }
  }

  function viewRegistrations(ev) {
    const regs = registrations.filter(r => r.eventId === ev.id)
    setSelectedEventForRegs(ev)
    setSelectedEventRegs(regs)
  }

  function closeRegsView() {
    setSelectedEventForRegs(null)
    setSelectedEventRegs([])
  }

  function deleteRegistration(regId) {
    try {
      const existing = JSON.parse(localStorage.getItem('sf_registrations') || '[]')
      const filtered = existing.filter(r => r.registeredAt !== regId)
      localStorage.setItem('sf_registrations', JSON.stringify(filtered))
      loadRegistrations()
      // update current view
      if (selectedEventForRegs) {
        setSelectedEventRegs(filtered.filter(r => r.eventId === selectedEventForRegs.id))
      }
    } catch (err) { console.error(err) }
  }

  return (
    <div className="modal" style={{display:'block'}}>
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        {!loggedIn ? (
          <div>
            <h2>Organizer Login</h2>
            <div style={{marginBottom:10}}>
              <em>Please enter your organizer details to manage events.</em>
            </div>
            {prefillUser ? (
              <div style={{marginBottom:10}}>
                <strong>Current student:</strong>
                <div>{prefillUser.name} {prefillUser.studentId ? `(${prefillUser.studentId})` : ''}</div>
                <div style={{fontSize:12,color:'#666'}}>Student info is shown for convenience.</div>
              </div>
            ) : null}
            <form onSubmit={handleLogin} className="organizer-login-form">
              <input value={orgId} onChange={e=>setOrgId(e.target.value)} placeholder="Organizer ID" required />
              <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" required />
              <input value={orgName} onChange={e=>setOrgName(e.target.value)} placeholder="Full Name" required />
              <input value={orgEmail} onChange={e=>setOrgEmail(e.target.value)} type="email" placeholder="Email" required />
              <input value={orgPhone} onChange={e=>setOrgPhone(e.target.value)} type="tel" placeholder="Phone (optional)" />
              <button className="btn">Login</button>
            </form>
            {msg && <div style={{marginTop:10}}>{msg}</div>}
          </div>
        ) : (
          <div>
            <div style={{marginBottom:15}}>
              <div><strong>Welcome, {orgName}</strong></div>
              <div style={{fontSize:13,color:'#666'}}>ID: {orgId} | {orgEmail}</div>
            </div>
            
            <div style={{display:'flex',gap:10,marginBottom:15}}>
              <button className={`btn ${view==='add'?'active':''}`} onClick={()=>setView('add')}>
                {editingEvent ? 'Edit Event' : 'Add Event'}
              </button>
              <button className={`btn ${view==='list'?'active':''}`} onClick={()=>setView('list')}>
                Manage Events
              </button>
              <button className="btn" onClick={handleLogout}>Logout</button>
            </div>

            {view === 'add' ? (
              <div>
                <h3>{editingEvent ? 'Edit Event' : 'Add New Event'}</h3>
                <form onSubmit={handleAdd} className="organizer-add-form">
                  <input value={name} onChange={e=>setName(e.target.value)} placeholder="Event Title" required />
                  <input type="date" value={date} onChange={e=>setDate(e.target.value)} required />
                  <input type="time" value={time} onChange={e=>setTime(e.target.value)} required />
                  <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description" rows={3} />
                  <div style={{display:'flex',gap:10}}>
                    <button type="submit" className="btn">{editingEvent ? 'Update Event' : 'Add Event'}</button>
                    {editingEvent && (
                      <button type="button" className="btn" onClick={() => {
                        setEditingEvent(null)
                        setName('')
                        setDate('')
                        setTime('')
                        setDesc('')
                      }}>Cancel Edit</button>
                    )}
                  </div>
                </form>
              </div>
            ) : (
              <div>
                <h3>Manage Events</h3>
                {events.length === 0 ? (
                  <p>No events added yet.</p>
                ) : (
                  <div className="events-list" style={{maxHeight:400,overflowY:'auto'}}>
                    {events.map(ev => (
                      <div key={ev.id} className="event-item" style={{
                        padding:'10px',
                        border:'1px solid #ddd',
                        borderRadius:4,
                        marginBottom:10
                      }}>
                        <div><strong>{ev.title}</strong></div>
                        <div>{ev.date} | {ev.time}</div>
                        <div style={{fontSize:13,color:'#666'}}>Added by: {ev.addedBy || 'Unknown'}</div>
                        <div style={{display:'flex',gap:10,marginTop:8,alignItems:'center'}}>
                          <button className="btn small" onClick={() => handleEdit(ev)}>Edit</button>
                          <button className="btn small danger" onClick={() => handleDelete(ev)}>Delete</button>
                          <div style={{marginLeft:10,fontSize:13,color:'#333'}}>
                            Registrations: <strong>{registrations.filter(r => r.eventId === ev.id).length}</strong>
                          </div>
                          <button className="btn small" onClick={() => viewRegistrations(ev)}>View Registrations</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            
            {msg && <div style={{marginTop:10}}>{msg}</div>}
          </div>
        )}
      </div>
      {/* Registrations viewer */}
      {selectedEventForRegs && (
        <div className="modal" style={{display:'block'}}>
          <div className="modal-content">
            <span className="close" onClick={closeRegsView}>&times;</span>
            <h3>Registrations for: {selectedEventForRegs.title}</h3>
            {selectedEventRegs.length === 0 ? (
              <p>No registrations yet for this event.</p>
            ) : (
              <div style={{maxHeight:300,overflowY:'auto'}}>
                {selectedEventRegs.map(r => (
                  <div key={r.registeredAt} style={{padding:10,borderBottom:'1px solid #eee'}}>
                    <div><strong>{r.name}</strong> <span style={{fontSize:12,color:'#666'}}>({r.email})</span></div>
                    <div style={{fontSize:13,color:'#444'}}>{r.college} | {r.phoneNumber}</div>
                    <div style={{fontSize:12,color:'#888'}}>Registered: {new Date(r.registeredAt).toLocaleString()}</div>
                    <div style={{marginTop:6}}>
                      <button className="btn small danger" onClick={() => deleteRegistration(r.registeredAt)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
