import React, { useEffect, useState } from 'react'

export default function UpcomingEvents({ onRegister, eventsVersion }) {
  const [events, setEvents] = useState(null)

  useEffect(() => {
    let mounted = true
    
    async function loadEvents() {
      try {
        // Load default events from JSON
        const response = await fetch('/upcoming-events.json')
        const data = await response.json()
        const defaultEvents = (data.events || []).map(ev => ({
          ...ev,
          id: ev.id || `default-${ev.title}`,
          source: 'default'
        }))

        // Load organizer-added events
        const added = JSON.parse(localStorage.getItem('sf_added_events') || '[]')
        const processedAdded = added.map(ev => ({
          ...ev,
          id: ev.id || `added-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          source: 'added'
        }))

        // Sort by date and time
        const merged = [...defaultEvents, ...processedAdded].sort((a, b) => {
          const dateA = new Date(`${a.date}T${a.time}`)
          const dateB = new Date(`${b.date}T${b.time}`)
          return dateA - dateB
        })

        // Filter out past events
        const now = new Date()
        const upcoming = merged.filter(ev => {
          const eventDate = new Date(`${ev.date}T${ev.time}`)
          return eventDate >= now
        })

        if (mounted) setEvents(upcoming)
      } catch (err) {
        console.error('Error loading events:', err)
        if (mounted) {
          try {
            // Fallback to only added events if JSON fails
            const added = JSON.parse(localStorage.getItem('sf_added_events') || '[]')
            const processed = added.map(ev => ({
              ...ev,
              id: ev.id || `added-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              source: 'added'
            }))
            setEvents(processed)
          } catch (e) {
            setEvents([])
          }
        }
      }
    }

    loadEvents()
    return () => { mounted = false }
  }, [eventsVersion])

  return (
    <section id="upcoming-events" className="upcoming-events">
      <h2>Upcoming Events</h2>
      <div className="upcoming-events-list">
        {events === null && <p className="loading">Loading events...</p>}
        {Array.isArray(events) && events.length === 0 && <p>No upcoming events.</p>}
        {Array.isArray(events) && events.map((ev, idx) => (
          <div 
            className="upcoming-event-card" 
            key={idx} 
            onClick={() => onRegister && onRegister(ev)} 
            style={{
              cursor: 'pointer',
              animationDelay: `${0.2 * idx}s`
            }}
          >
            <h3>{ev.title}</h3>
            <p>{ev.date} | {ev.time}</p>
            <p>{ev.description}</p>
            <div style={{marginTop:10}}>
              <button className="btn" onClick={(e) => {
                e.stopPropagation();
                onRegister && onRegister(ev);
              }}>
                Register
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
