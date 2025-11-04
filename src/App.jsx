import React from 'react'
import UpcomingEvents from './UpcomingEvents'
import LoginModal from './components/LoginModal'
import FeedbackModal from './components/FeedbackModal'
import RegisterModal from './components/RegisterModal'
import OrganizerModal from './components/OrganizerModal'
import HelpModal from './components/HelpModal'
import ContactModal from './components/ContactModal'
import { useEffect, useState } from 'react'
import './organizer.css'
import './animations.css'
import './registration.css'

export default function App() {
  const [loginVisible, setLoginVisible] = useState(false)
  const [feedbackVisible, setFeedbackVisible] = useState(false)
  const [user, setUser] = useState(null)
  const [organizer, setOrganizer] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [registerVisible, setRegisterVisible] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [organizerVisible, setOrganizerVisible] = useState(false)
  const [helpVisible, setHelpVisible] = useState(false)
  const [contactVisible, setContactVisible] = useState(false)
  const [eventsVersion, setEventsVersion] = useState(0)

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem('sf_user') || 'null')
      setUser(u)
    } catch (err) {}
    try {
      const o = JSON.parse(localStorage.getItem('sf_organizer') || 'null')
      setOrganizer(o)
    } catch (err) {}
  }, [])

  function handleLogout() {
    try { localStorage.removeItem('sf_user') } catch (e) {}
    setUser(null)
  }

  function handleLogin(u) { setUser(u) }

  function handleOrganizerLogin(o) {
    setOrganizer(o)
  }

  function handleRegister(ev) {
    setSelectedEvent(ev)
    setRegisterVisible(true)
  }

  function handleRegistrationSaved(reg) {
    // placeholder: could show toast
    console.log('registered', reg)
  }

  function handleOrganizerAdd() {
    setEventsVersion(v => v + 1)
  }

  return (
    <div>
      <header>
        <nav className="navbar">
          <div className="navbar-logo-title">
            <img src="/logo.png" alt="Logo" className="navbar-logo-img" />
            <h1 className="logo">Student Fest 2025</h1>
          </div>
          <button className="hamburger" aria-label="Toggle menu" onClick={() => setMenuOpen(v => !v)}>
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
          <ul className={"nav-links" + (menuOpen ? ' open' : '')}>
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#events" onClick={() => setMenuOpen(false)}>Events</a></li>
            <li><a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a></li>
            <li><a href="#contact" onClick={(e)=>{ e.preventDefault(); setContactVisible(true); setMenuOpen(false); }}>Contact</a></li>
            <li><a href="#help" onClick={(e)=>{ e.preventDefault(); setHelpVisible(true); setMenuOpen(false); }}>Help & Support</a></li>
            <li><a href="#feedback" onClick={(e)=>{e.preventDefault(); setFeedbackVisible(true); setMenuOpen(false);}}>Feedback</a></li>
            <li>
              <a href="#organizer" onClick={(e)=>{
                e.preventDefault();
                // If a student is logged in, block access to organizer
                if (user && !organizer) {
                  // Inform the user to logout the student first
                  alert('You are currently logged in as a student. Please logout before accessing the Organizer panel.')
                  setMenuOpen(false)
                  return
                }
                // If organizer already logged in, open organizer panel; otherwise open login modal in organizer mode
                if (organizer) setOrganizerVisible(true)
                else setLoginVisible(true)
                setMenuOpen(false)
              }}>Organizer</a>
            </li>
          </ul>
          {!user && <button className="login-btn" onClick={() => { setLoginVisible(true); setMenuOpen(false); }}>Login</button>}
          {user && (
            <div style={{display:'flex',alignItems:'center',gap:10}}>
              <div style={{color:'#fff'}}>{user.name}</div>
              <button className="login-btn" onClick={handleLogout}>Logout</button>
            </div>
          )}
        </nav>
      </header>

      <section id="home" className="hero">
        <h2>Welcome to Student Fest 2025 🎉</h2>
        <p>Join us for technical, cultural, and fun events!</p>
      </section>

  <UpcomingEvents onRegister={handleRegister} eventsVersion={eventsVersion} />


      <section id="events" className="events">
        <h2>Our Events</h2>
        <div className="event-cards">
          <div className="card"><h3>Hackathon</h3><p>24-hour coding challenge for innovators.</p></div>
          <div className="card"><h3>Cultural Night</h3><p>Dance, drama, music & talent showcase.</p></div>
          <div className="card"><h3>Sports Meet</h3><p>Football, Cricket, Badminton & more.</p></div>
          <div className="card"><h3>Workshop Zone</h3><p>Hands-on sessions and expert-led workshops on trending topics.</p></div>
          <div className="card"><h3>Fun & Informal Zone</h3><p>Gaming, Open Mic, Treasure Hunt and more informal activities for everyone!</p></div>
        </div>
      </section>

      {/* Help content moved to modal; opened from navbar */}

      <section id="gallery" className="gallery">
        <h2>Gallery</h2>
        <div className="gallery-grid">
          <img src="/Hackthon.jpg" alt="Fest 1" />
          <img src={encodeURI('/Cultural Night.jpeg')} alt="Fest 2" />
          <img src={encodeURI('/Sports Meet 1.jpeg')} alt="Fest 3" />
        </div>
      </section>

      {/* Contact moved to modal; opened from navbar */}

      <footer className="pro-footer">
        <div className="footer-main">
          <div className="footer-col footer-logo">
            <img src="/logo.png" alt="Fest CONNECT" className="footer-logo-img" />
            <div className="footer-logo-title">FEST CONNECT</div>
          </div>
          <div className="footer-col">
            <div className="footer-title">Quick Links</div>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#events">Events</a></li>
              <li><a href="#blogs">Blogs</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#team">Our Team</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <div className="footer-title">Follow Us</div>
            <ul className="footer-links">
                <li><a href="https://linkedin.com" target="_blank"> <img src={encodeURI('/Linkedin.jpeg')} alt="LinkedIn" className="footer-icon" /> LinkedIn</a></li>
                <li><a href="https://instagram.com" target="_blank"> <img src={encodeURI('/instagram.jpeg')} alt="Instagram" className="footer-icon" /> Instagram</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <div className="footer-title">Website Developed By:</div>
            <div className="footer-dev">Deepak Akshith and Deepthi</div>
          </div>
          <div className="footer-col">
            <div className="footer-title">Feedback</div>
            <button className="btn" onClick={() => setFeedbackVisible(true)}>Give Feedback</button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 <a href="#" style={{color:'#b36aff'}}>Fest Connect</a>. All rights reserved.</span>
        </div>
      </footer>

  <LoginModal visible={loginVisible} onClose={() => setLoginVisible(false)} onLogin={handleLogin} user={user} onOpenOrganizer={() => { setOrganizerVisible(true); setLoginVisible(false); }} />
  <FeedbackModal visible={feedbackVisible} onClose={() => setFeedbackVisible(false)} user={user} />
  <RegisterModal visible={registerVisible} onClose={() => setRegisterVisible(false)} event={selectedEvent} user={user} onRegistered={handleRegistrationSaved} />
  <OrganizerModal visible={organizerVisible} onClose={() => setOrganizerVisible(false)} onAdd={handleOrganizerAdd} prefillUser={user} />
  <HelpModal visible={helpVisible} onClose={() => setHelpVisible(false)} />
  <ContactModal visible={contactVisible} onClose={() => setContactVisible(false)} onFeedback={() => setFeedbackVisible(true)} />
    </div>
  )
}
