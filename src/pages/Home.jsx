
import { useEffect, useRef, useState } from 'react'
import { useFlagsmith, useExperiment } from '@flagsmith/flagsmith/react'

function Home({ navigate }) {
  const flagsmith = useFlagsmith()
  const experiment = useExperiment('home_page')
  const tracked = useRef(false)

  const [preview, setPreview] = useState(null)

  // Flagsmith assignment or manual preview
  const variant = preview || experiment?.value || 'home_a'
  const advanced = variant === 'home_b'

  // Track homepage visit once
  useEffect(() => {
    if (!tracked.current) {
      flagsmith.trackEvent('home_page_viewed')
      tracked.current = true
    }
  }, [flagsmith])

  return (
    <main className={`home-page ${advanced ? 'home-variant-b' : 'home-variant-a'}`}>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">C</span>
          CampusConnect
        </div>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>

          <button
            className="nav-login"
            onClick={() => navigate('studentLogin')}
          >
            Get Started →
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        className="hero"
        style={advanced ? {
          background: 'linear-gradient(135deg, #eef2ff 0%, #f5f3ff 55%, #e0f2fe 100%)',
          borderRadius: '0 0 28px 28px',
          paddingTop: '75px',
          paddingBottom: '75px'
        } : {}}
      >
        <div className="hero-content">

          <span className="hero-tag">
            <span className="tag-dot"></span>
            {advanced
              ? 'THE SMARTER WAY TO EXPERIENCE CAMPUS'
              : 'YOUR CAMPUS. YOUR COMMUNITY.'}
          </span>

          <h1>
            {advanced ? (
              <>
                Your Campus.
                <br />
                <span style={{ color: '#6366f1' }}>
                  Reimagined for You.
                </span>
              </>
            ) : (
              <>
                One Campus.
                <br />
                <span>One Connected Experience.</span>
              </>
            )}
          </h1>

          <p className="hero-description">
            {advanced
              ? 'Discover a smarter digital campus where academics, communication and collaboration come together. Everything you need, designed around you.'
              : 'A smarter way to connect students, teachers and campus activities in one place. Manage academics, stay updated and make your campus experience better.'}
          </p>

          {/* SIMPLE / ADVANCED TOGGLE */}
          <button
            className="toggle-button"
            style={{ marginBottom: '20px' }}
            onClick={() => setPreview(advanced ? 'home_a' : 'home_b')}
          >
            {advanced ? '← Simple Version' : 'Advanced Version →'}
          </button>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate('studentLogin')}
            >
              Student Portal <span>→</span>
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate('teacherLogin')}
            >
              Teacher Portal <span>→</span>
            </button>
          </div>

          <div className="hero-trust">
            <div className="trust-icon">✦ ✦ ✦</div>
            <span>
              {advanced
                ? 'Learn smarter. Stay connected. Achieve more.'
                : 'One platform. Every campus connection.'}
            </span>
          </div>

          {advanced && (
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              marginTop: '24px'
            }}>
              {[
                '📚 Smart Academics',
                '📢 Instant Updates',
                '🤝 Campus Community'
              ].map(item => (
                <span
                  key={item}
                  style={{
                    background: '#ffffff',
                    padding: '10px 15px',
                    borderRadius: '12px',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#475569',
                    boxShadow: '0 4px 15px rgba(30,41,59,0.07)'
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* DASHBOARD PREVIEW */}
        <div className="hero-visual">
          <div className="visual-circle"></div>

          <div
            className="dashboard-card"
            style={advanced ? {
              border: '1px solid #c7d2fe',
              boxShadow: '0 25px 60px rgba(79,70,229,0.16)',
              transform: 'translateY(-8px)'
            } : {}}
          >
            <div className="dashboard-top">
              <div className="brand">
                <span className="brand-icon">C</span>
                CampusConnect
              </div>
              <span className="small-label">CAMPUS PORTAL</span>
            </div>

            <div
              className="welcome-box"
              style={advanced ? {
                background: 'linear-gradient(135deg, #4f46e5, #818cf8)',
                color: '#ffffff'
              } : {}}
            >
              <div>
                <p style={advanced ? { color: '#e0e7ff' } : {}}>
                  {advanced ? 'WELCOME TO YOUR SMART CAMPUS' : 'YOUR DIGITAL CAMPUS'}
                </p>
                <h3>
                  {advanced
                    ? 'Your campus, upgraded.'
                    : 'Everything in one place.'}
                </h3>
              </div>
              <span className="welcome-icon">🎓</span>
            </div>

            <div className="dashboard-menu">
              <span>📚 Academics</span>
              <span>📅 Schedule</span>
              <span>📢 Notices</span>
            </div>

            <div className="stat-grid">
              <div className="stat-box">
                <strong>01</strong>
                <small>Learn</small>
              </div>

              <div className="stat-box">
                <strong>02</strong>
                <small>Connect</small>
              </div>

              <div className="stat-box">
                <strong>03</strong>
                <small>Grow</small>
              </div>
            </div>

            <div className="dashboard-bottom">
              <span className="bottom-dot"></span>
              Your campus, connected
            </div>
          </div>

          <div className="floating-card">
            {advanced
              ? '🚀 Your Campus, Elevated'
              : '✨ Smarter Campus Experience'}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="section-tag">OUR FEATURES</span>
          <h2>
            {advanced
              ? 'Everything you need to thrive'
              : 'Everything your campus needs'}
          </h2>
          <p>
            One connected platform designed to simplify
            academics and improve campus communication.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Academic Management</h3>
            <p>
              Access academic information, assignments
              and learning updates in one place.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Smart Schedules</h3>
            <p>
              Stay organised with class schedules,
              daily timetables and upcoming activities.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📢</div>
            <h3>Campus Announcements</h3>
            <p>
              Never miss important notices and
              announcements from your institution.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-content">
          <span className="section-tag">WHY CAMPUSCONNECT?</span>

          <h2>
            Bringing your entire campus
            <br />
            closer together.
          </h2>

          <p>
            CampusConnect creates a unified digital space
            where students and teachers can access important
            campus information through dedicated portals.
          </p>

          <button
            className="primary-btn"
            onClick={() => navigate('studentLogin')}
          >
            Explore Student Portal →
          </button>
        </div>

        <div className="about-visual">
          <div>
            <div className="about-symbol">🎓</div>
            <div className="about-caption">
              Learn. Connect. Grow.
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="brand">
          <span className="brand-icon">C</span>
          CampusConnect
        </div>

        <p>© 2026 CampusConnect. Your Campus. Your Community.</p>
      </footer>

      {/* VARIANT LABEL */}
      <div style={{
        position: 'fixed',
        bottom: '12px',
        right: '12px',
        zIndex: 9999,
        background: '#1e293b',
        color: '#ffffff',
        padding: '7px 12px',
        borderRadius: '8px',
        fontSize: '11px',
        fontWeight: '600'
      }}>
        {advanced ? 'Variant B · Advanced' : 'Variant A · Simple'}
      </div>

    </main>
  )
}

export default Home
