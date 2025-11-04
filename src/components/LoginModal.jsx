import React, { useState, useEffect } from 'react'

export default function LoginModal({ visible, onClose, onLogin, user, onOpenOrganizer }) {
  const [mode, setMode] = useState('student') // 'student' or 'organizer'

  // student fields
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [studentId, setStudentId] = useState('')
  const [phone, setPhone] = useState('')

  // organizer preview / fields
  const [orgId, setOrgId] = useState('')
  const [orgPass, setOrgPass] = useState('')

  useEffect(() => {
    // whenever modal opens, if a student user exists, prefill student fields
    if (visible && user) {
      setName(user.name || '')
      setEmail(user.email || '')
      setStudentId(user.studentId || '')
      setPhone(user.phone || '')
      // also prefills orgId for convenience
      setOrgId(user.studentId || user.email || '')
    }
  }, [visible, user])

  function handleSubmitStudent(e) {
    e.preventDefault()
    const u = { name, email, studentId, phone }
    try { localStorage.setItem('sf_user', JSON.stringify(u)) } catch (err) {}
    onLogin && onLogin(u)
    onClose && onClose()
  }

  function handleOrganizerSelect(e) {
    e && e.preventDefault()
    // If a student is currently logged in, block opening the organizer panel
    if (user) {
      // do not open organizer while a student is logged in
      alert('You are logged in as a student. Please logout before accessing the Organizer panel.')
      return
    }
    // Open the Organizer modal (the Organizer modal will display the prefilling student info)
    onOpenOrganizer && onOpenOrganizer()
    onClose && onClose()
  }

  if (!visible) return null

  return (
    <div className="modal" style={{ display: 'block' }}>
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        <div style={{display:'flex',gap:10,marginBottom:10}}>
          <button className={mode==='student' ? 'btn active' : 'btn'} onClick={()=>setMode('student')}>Student Login</button>
          <button className={mode==='organizer' ? 'btn active' : 'btn'} onClick={()=>setMode('organizer')}>Organizer Login</button>
        </div>

        {mode === 'student' ? (
          <div>
            <h2>Student Login</h2>
            <form onSubmit={handleSubmitStudent} className="student-login-form">
              <input value={name} onChange={e => setName(e.target.value)} type="text" placeholder="Full Name" required />
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email" required />
              <input value={studentId} onChange={e => setStudentId(e.target.value)} type="text" placeholder="Student ID" required />
              <input value={phone} onChange={e => setPhone(e.target.value)} type="tel" placeholder="Phone Number" required />
              <button type="submit" className="btn">Login</button>
            </form>
          </div>
        ) : (
          <div>
            <h2>Organizer Login</h2>
            {user ? (
              <div style={{marginBottom:10}}>
                <strong>Current student logged in:</strong>
                <div>{user.name} {user.studentId ? `(${user.studentId})` : ''}</div>
                <div style={{fontSize:12,color:'#666'}}>You can use this student's ID to prefill organizer id or switch to a different organizer id.</div>
              </div>
            ) : null}
            <div className="organizer-login-form">
              <input value={orgId} onChange={e=>setOrgId(e.target.value)} placeholder="Organizer ID (or Student ID)" />
              <input value={orgPass} onChange={e=>setOrgPass(e.target.value)} placeholder="Password" type="password" />
              <div style={{display:'flex',gap:10}}>
                <button className="btn" onClick={handleOrganizerSelect} disabled={!!user}>
                  Open Organizer Panel
                </button>
                <button className="btn" onClick={()=>{ setMode('student') }}>Back</button>
              </div>
              {user && <div style={{marginTop:8,color:'#b71c1c'}}>Organizer access is blocked while a student is logged in. Please logout first.</div>}
            </div>
            <div style={{marginTop:8,fontSize:12,color:'#666'}}>Note: organizer panel is a lightweight demo. If a student is logged in, their info is shown above for convenience.</div>
          </div>
        )}
      </div>
    </div>
  )
}
