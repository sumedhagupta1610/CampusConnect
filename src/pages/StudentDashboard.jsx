import { useEffect, useRef, useState } from 'react'
import { useFlagsmith, useExperiment } from '@flagsmith/flagsmith/react'

function StudentDashboard({ navigate }) {
  const flagsmith = useFlagsmith()
  const experiment = useExperiment('student_dashboard')
  const tracked = useRef(false)

  const [preview, setPreview] = useState(null)
  const [active, setActive] = useState('Overview')

  const variant = preview || experiment?.value || 'dashboard_a'
  const advanced = variant === 'dashboard_b'

  useEffect(() => {
    if (!tracked.current) {
      flagsmith.trackEvent('student_dashboard_section_opened')
      tracked.current = true
    }
  }, [flagsmith])

  const sections = ['Overview', 'Attendance', 'Assignments', 'Timetable', 'Notices']

  return (
    <main className={`dashboard-page ${advanced ? 'student-advanced' : ''}`}>
      <header className="dashboard-topbar">
        <div className="brand"><span className="brand-icon">C</span> CampusConnect</div>
        <div className="topbar-right">
          <span>{advanced ? 'Student Workspace' : 'Student Portal'}</span>
          <button className="logout-button" onClick={() => navigate('home')}>Logout ↗</button>
        </div>
      </header>

      <div className="dashboard-layout">
        <aside className="sidebar">
          <div className="profile-mini">
            <div className="avatar">S</div>
            <div><strong>{advanced ? 'Student Member' : 'Student'}</strong><small>Student Portal</small></div>
          </div>

          <div className="sidebar-menu">
            {sections.map((s) => (
              <button key={s} className={active === s ? 'active' : ''} onClick={() => setActive(s)}>
                <span>{({Overview:'⌂',Attendance:'◷',Assignments:'▤',Timetable:'▦',Notices:'♢'})[s]}</span>{s}
              </button>
            ))}
          </div>
          <button className="sidebar-home" onClick={() => navigate('home')}>← Back to Home</button>
        </aside>

        <section className="dashboard-main">
          <div className="dashboard-heading">
            <div>
              <span className="eyebrow">STUDENT DASHBOARD</span>
              <h1>{advanced ? 'Good morning, Student! 👋' : 'Welcome back, Student!'}</h1>
              <p>{advanced ? 'Here is your personalized academic performance and campus activity.' : 'Here is your campus activity at a glance.'}</p>
            </div>
            <button className="toggle-button" onClick={() => setPreview(advanced ? 'dashboard_a' : 'dashboard_b')}>
              {advanced ? '← Simple Version' : 'Advanced Version →'}
            </button>
          </div>

          <div className="variant-label">{advanced ? 'Variant B · Advanced Experience' : 'Variant A · Simple Experience'}</div>

          {advanced && (
            <div className="student-hero-panel">
              <div>
                <span>YOUR ACADEMIC JOURNEY</span>
                <h2>Keep learning. Keep growing.</h2>
                <p>You are making progress this semester. Keep up the great work!</p>
              </div>
              <div className="hero-score"><strong>8.8</strong><span>Current CGPA</span></div>
            </div>
          )}

          <div className="stats-grid">
            <div className="stat-card"><span>📊</span><small>Attendance</small><strong>92%</strong><em>Good progress</em></div>
            <div className="stat-card"><span>📝</span><small>Assignments</small><strong>08</strong><em>2 pending</em></div>
            <div className="stat-card"><span>🎓</span><small>CGPA</small><strong>8.8</strong><em>Academic score</em></div>
            <div className="stat-card"><span>📅</span><small>Classes Today</small><strong>04</strong><em>On schedule</em></div>
          </div>

          {advanced && (
            <div className="student-advanced-grid">
              <div className="content-panel performance-panel">
                <h2>Attendance Performance</h2>
                <div className="progress-heading"><span>Overall attendance</span><strong>92%</strong></div>
                <div className="progress-track"><div className="progress-fill" style={{width:'92%'}} /></div>
                <div className="progress-foot"><span>Required: 75%</span><span>You're on track!</span></div>
                <h3>Subject-wise Attendance</h3>
                {[
                  ['Data Structures',95],
                  ['Artificial Intelligence',90],
                  ['Web Development',88],
                ].map(([name,value]) => (
                  <div className="subject-progress" key={name}>
                    <div><span>{name}</span><strong>{value}%</strong></div>
                    <div className="progress-track"><div className="progress-fill" style={{width:`${value}%`}} /></div>
                  </div>
                ))}
              </div>

              <div className="content-panel">
                <h2>Upcoming Assignments</h2>
                <div className="assignment-card"><span className="assignment-tag">WEB DEVELOPMENT</span><strong>Responsive Website</strong><small>Due: 02 December</small></div>
                <div className="assignment-card"><span className="assignment-tag purple-tag">AI FUNDAMENTALS</span><strong>Machine Learning Basics</strong><small>Due: 04 December</small></div>
                <div className="assignment-card"><span className="assignment-tag green-tag">DATA STRUCTURES</span><strong>Tree Traversal</strong><small>Due: 06 December</small></div>
              </div>
            </div>
          )}

          <div className="dashboard-content-grid">
            <div className="content-panel">
              <h2>{active === 'Overview' ? "Today's Schedule" : active}</h2>
              {active === 'Attendance' ? (
                <div className="schedule-row"><strong>Overall Attendance</strong><span>92%</span></div>
              ) : active === 'Assignments' ? (
                <div className="schedule-row"><strong>Web Development Assignment</strong><span>Pending</span></div>
              ) : active === 'Notices' ? (
                <div className="notice-item"><strong>📢 Important Campus Update</strong><p>Check the latest academic announcements.</p></div>
              ) : (
                <>
                  <div className="schedule-row"><strong>09:00 AM · Data Structures</strong><span>Room 204</span></div>
                  <div className="schedule-row"><strong>11:00 AM · AI Fundamentals</strong><span>Room 105</span></div>
                  <div className="schedule-row"><strong>01:00 PM · Web Development</strong><span>Lab 2</span></div>
                </>
              )}
            </div>

            <div className="content-panel">
              <h2>{advanced ? 'Campus Updates' : 'Recent Notices'}</h2>
              <div className="notice-item"><strong>📢 Assignment Reminder</strong><p>Submit pending assignments on time.</p></div>
              <div className="notice-item"><strong>📅 Academic Update</strong><p>Check your updated class schedule.</p></div>
            </div>
          </div>

          <p className="demo-note">Demo dashboard · All academic details are sample data</p>
        </section>
      </div>
    </main>
  )
}

export default StudentDashboard