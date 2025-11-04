import React, { useEffect, useRef } from 'react'

export default function ContactModal({ visible, onClose, onFeedback }) {
  const contentRef = useRef(null)

  useEffect(() => {
    if (!visible) return
    function onKey(e) {
      if (e.key === 'Escape') onClose && onClose()
    }
    window.addEventListener('keydown', onKey)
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
        <h2>Contact Us</h2>
        <div style={{display:'grid',gridTemplateColumns:'1fr',gap:12}}>
          <div>
            <h3>Event Headquarters</h3>
            <p>Student Fest Office</p>
            <p>Miyapur Road, Hyderabad, Telangana 560001</p>
            <p><strong>Phone:</strong> <a href="tel:+919391966502">+91 93919 66502</a></p>
            <p><strong>Email:</strong> <a href="mailto:studentfestconnect@gmail.com">studentfestconnect@gmail.com</a></p>
            <p><strong>Office Hours:</strong> Mon–Fri, 09:00 — 17:00</p>
          </div>

          <div>
            <h3>Get in touch</h3>
            <p>If you have questions about events, sponsorship, volunteering or partnerships, drop us a message or use the Feedback button below.</p>
            <div style={{marginTop:12}}>
              <button className="btn" onClick={() => { onFeedback && onFeedback(); onClose && onClose(); }}>Send Message / Feedback</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
