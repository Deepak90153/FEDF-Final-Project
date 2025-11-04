import React, { useEffect, useRef } from 'react'

export default function HelpModal({ visible, onClose }) {
  const contentRef = useRef(null)

  useEffect(() => {
    if (!visible) return
    function onKey(e) {
      if (e.key === 'Escape') onClose && onClose()
    }
    window.addEventListener('keydown', onKey)
    // focus the modal content for accessibility
    const el = contentRef.current
    el && el.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [visible, onClose])

  if (!visible) return null

  return (
    <div
      className="modal"
      style={{ display: 'block' }}
      role="dialog"
      aria-modal="true"
      onClick={(e) => { if (e.target.classList && e.target.classList.contains('modal')) onClose && onClose() }}
    >
      <div className="modal-content" ref={contentRef} tabIndex={-1}>
        <span className="close" onClick={onClose}>&times;</span>
        <h2>Help & Support</h2>
        <div style={{display:'grid',gridTemplateColumns:'1fr',gap:12}}>
          <div>
            <h3>What events do we conduct?</h3>
            <ul>
              <li><strong>Hackathon</strong> — Intense 24-hour coding competitions for teams and individuals.</li>
              <li><strong>Cultural Night</strong> — Music, dance, drama and talent showcases.</li>
              <li><strong>Sports Meet</strong> — Inter-college sports tournaments and friendly matches.</li>
              <li><strong>Workshops</strong> — Hands-on sessions led by industry experts and alumni.</li>
              <li><strong>Fun Zone</strong> — Games, open-mic, quizzes, treasure hunts and casual activities.</li>
            </ul>
          </div>

          <div>
            <h3>How to participate</h3>
            <ol>
              <li>Create or login with your <strong>Student account</strong> using the Login button.</li>
              <li>Go to <strong>Upcoming Events</strong>, pick an event and click <em>Register</em>.</li>
              <li>Fill the registration form — you'll get added to local registrations stored in your browser.</li>
              <li>Organizers will confirm spot or send additional details by email/phone.</li>
            </ol>
          </div>

          <div>
            <h3>Organizer enquiries</h3>
            <p>If you are an organizer or want to add events, use the <strong>Organizer</strong> link in the navbar. Note: Organizer access is restricted while a student is logged in — please logout first.</p>
            <p>For partnership or sponsorship queries, email <a href="mailto:partners@studentfest2025.example">partners@studentfest2025.example</a>.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
