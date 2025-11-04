import React, { useEffect, useState } from 'react'

export default function FeedbackModal({ visible, onClose, user }) {
  const [message, setMessage] = useState('')
  const [subject, setSubject] = useState('')
  const [rating, setRating] = useState('5')
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [list, setList] = useState([])
  const [success, setSuccess] = useState('')

  useEffect(() => {
    try {
      const existing = JSON.parse(localStorage.getItem('sf_feedback') || '[]')
      // sort newest first
      existing.sort((a,b) => new Date(b.date) - new Date(a.date))
      setList(existing)
    } catch (err) { setList([]) }
  }, [visible])

  useEffect(() => {
    if (user) {
      setName(user.name || '')
      setEmail(user.email || '')
    }
  }, [user])

  function saveList(next) {
    try { localStorage.setItem('sf_feedback', JSON.stringify(next)) } catch (e) {}
    setList(next)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!subject.trim() || !message.trim()) return setSuccess('Please fill subject and message.')
    const entry = {
      subject: subject.trim(),
      message: message.trim(),
      rating: Number(rating),
      name: name.trim() || 'Anonymous',
      email: email.trim() || '',
      date: new Date().toISOString()
    }
    try {
      const existing = JSON.parse(localStorage.getItem('sf_feedback') || '[]')
      existing.push(entry)
      saveList(existing.sort((a,b)=> new Date(b.date) - new Date(a.date)))
      setSuccess('Thank you — your feedback was submitted.')
      setSubject('')
      setMessage('')
      setRating('5')
    } catch (err) {
      setSuccess('Could not save feedback locally.')
    }
    // auto-close after short delay
    setTimeout(() => {
      setSuccess('')
      onClose && onClose()
    }, 1200)
  }

  function handleDelete(idx) {
    const next = [...list]
    next.splice(idx,1)
    saveList(next)
  }

  if (!visible) return null

  return (
    <div className="modal feedback-modal" style={{ display: 'block' }}>
      <div className="modal-content feedback-modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        <h2 className="feedback-title">Give Feedback</h2>
        <div className="feedback-body">
          <form onSubmit={handleSubmit} className="feedback-form">
            <input className="feedback-input" type="text" placeholder="Subject" value={subject} onChange={e=>setSubject(e.target.value)} required />
            <div className="feedback-row">
              <input className="feedback-input" type="text" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
              <input className="feedback-input" type="email" placeholder="Your email" value={email} onChange={e=>setEmail(e.target.value)} />
            </div>
            <div className="feedback-row" style={{alignItems:'center'}}>
              <label className="feedback-label">Rating:</label>
              <div className="rating-stars" role="radiogroup" aria-label="Rating">
                {[1,2,3,4,5].map(n => (
                  <button
                    type="button"
                    key={n}
                    className={"star" + (Number(rating) >= n ? ' selected' : '')}
                    aria-checked={Number(rating) === n}
                    role="radio"
                    onClick={() => setRating(n)}
                    onKeyDown={(e) => { if(e.key === 'Enter' || e.key === ' ') setRating(n) }}
                    title={`${n} star${n>1?'s':''}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            <textarea className="feedback-textarea" value={message} onChange={e => setMessage(e.target.value)} placeholder="Your feedback" rows={6} required />
            <div className="feedback-actions">
              <button type="submit" className="btn">Send</button>
              {success && <div className="feedback-success">{success}</div>}
            </div>
          </form>

          <div className="feedback-list">
            <h3>Previous feedback</h3>
            {list.length===0 && <p className="muted">No feedback yet.</p>}
            <div className="feedback-entries">
              {list.map((f, i) => (
                <div key={i} className="feedback-entry">
                  <div className="feedback-entry-head">
                    <strong>{f.subject}</strong>
                    <small className="muted">{new Date(f.date).toLocaleString()}</small>
                  </div>
                  <div className="feedback-entry-body">{f.message}</div>
                  <div className="feedback-entry-foot">
                    <div className="muted">Rating: {f.rating} • {f.name}{f.email?` • ${f.email}`:''}</div>
                    <button className="btn btn-danger" onClick={()=>handleDelete(i)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
