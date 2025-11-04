import React, { useEffect, useState } from 'react'

export default function RegisterModal({ visible, onClose, event, user, onRegistered }) {
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [college, setCollege] = useState('')
  const [phoneNumber, setPhoneNumber] = useState(user?.phone || '')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    // Reset form or update with user data when visibility changes
    if (!visible) {
      setMsg('')
      if (!user) {
        setName('')
        setEmail('')
        setCollege('')
        setPhoneNumber('')
      }
    } else if (user) {
      setName(user.name || '')
      setEmail(user.email || '')
      setPhoneNumber(user.phone || '')
    }
  }, [visible, user])

  if (!visible) return null

  function handleSubmit(e) {
    e.preventDefault()
    if (!event) {
      setMsg('No event selected')
      return
    }

    const reg = {
      name,
      email,
      college,
      phoneNumber,
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.date,
      eventTime: event.time,
      registeredAt: new Date().toISOString()
    }

    try {
      const existing = JSON.parse(localStorage.getItem('sf_registrations') || '[]')
      // Check for duplicate registration
      const isDuplicate = existing.some(r => 
        r.email === email && 
        r.eventId === event.id
      )
      
      if (isDuplicate) {
        setMsg('You have already registered for this event')
        return
      }

      existing.push(reg)
      localStorage.setItem('sf_registrations', JSON.stringify(existing))
  // Notify other components in this window that registrations updated
  try { window.dispatchEvent(new Event('sf_registrations_updated')) } catch (e) {}
      setMsg('Registration successful!')
      onRegistered && onRegistered(reg)
      setTimeout(() => { 
        setMsg('')
        onClose && onClose() 
      }, 1500)
    } catch (err) {
      console.error('Registration error:', err)
      setMsg('Could not save registration. Please try again.')
    }
  }

  return (
    <div className="modal" style={{display:'block'}}>
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        <h2>Register for {event?.title}</h2>
        {event && (
          <div className="event-details" style={{marginBottom: 20}}>
            <p><strong>Date:</strong> {event.date}</p>
            <p><strong>Time:</strong> {event.time}</p>
            {event.description && <p>{event.description}</p>}
          </div>
        )}
        <form onSubmit={handleSubmit} className="reg-form">
          <input 
            value={name} 
            onChange={e => setName(e.target.value)} 
            type="text"
            placeholder="Full Name" 
            required 
          />
          <input 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            type="email"
            placeholder="Email" 
            required 
          />
          <input 
            value={college} 
            onChange={e => setCollege(e.target.value)} 
            type="text"
            placeholder="College Name" 
            required 
          />
          <input 
            value={phoneNumber} 
            onChange={e => setPhoneNumber(e.target.value)} 
            type="tel"
            placeholder="Phone Number" 
            required 
          />
          <button type="submit" className="btn">Register Now</button>
        </form>
        {msg && (
          <div className={`message ${msg.includes('error') || msg.includes('already') ? 'error' : 'success'}`} 
               style={{
                 marginTop: 15,
                 padding: '10px',
                 borderRadius: '4px',
                 backgroundColor: msg.includes('error') || msg.includes('already') ? '#ffebee' : '#e8f5e9',
                 color: msg.includes('error') || msg.includes('already') ? '#c62828' : '#2e7d32'
               }}>
            {msg}
          </div>
        )}
      </div>
    </div>
  )
}
