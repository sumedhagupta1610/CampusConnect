
import { useEffect, useRef, useState } from 'react'
import { useFlagsmith, useExperiment } from '@flagsmith/flagsmith/react'

function TeacherDashboard({ navigate }) {
  const flagsmith = useFlagsmith()
  const experiment = useExperiment('teacher_dashboard')
  const tracked = useRef(false)

  const [preview, setPreview] = useState(null)
  const [active, setActive] = useState('Overview')

  const variant = preview || experiment?.value || 'dashboard_a'
  const advanced = variant === 'dashboard_b'

  // Track dashboard opening once
  useEffect(() => {
    if (!tracked.current) {
      flagsmith.trackEvent('teacher_dashboard_section_opened')
      tracked.current = true
    }
  }, [flagsmith])

  const sections = ['Overview', 'My Classes', 'Attendance', 'Assignments', 'Notices']

  // Track every sidebar section click
  const handleSectionClick = (section) => {
    setActive(section)
    flagsmith.trackEvent('teacher_dashboard_section_opened')
  }

  return (
    <main className={`dashboard-page ${advanced ? 'teacher-advanced' : ''}`}>
      <header className="dashboard-topbar">
        <div className="brand">
          <span className="brand-icon">C</span> CampusConnect
        </div>

        <div className="topbar-right">
          <span>{advanced ? 'Faculty Workspace' : 'Teacher Portal'}</span>
          <button className="logout-button" onClick={() => navigate('home')}>
            Logout ↗
          </button>
        </div>
      </header>

      <div className="dashboard-layout">
        <aside className="sidebar">
          <div className="profile-mini">
            <div className="avatar teacher-avatar">T</div>
            <div>
              <strong>{advanced ? 'Faculty Member' : 'Teacher'}</strong>
              <small>Faculty Portal</small>
            </div>
          </div>

          <div className="sidebar-menu">
            {sections.map((s) => (
              <button
                key={s}
                className={active === s ? 'active' : ''}
                onClick={() => handleSectionClick(s)}
              >
                <span>
                  {({
                    Overview: '⌂',
                    'My Classes': '▦',
                    Attendance: '◷',
                    Assignments: '▤',
                    Notices: '♢'
                  })[s]}
                </span>
                {s}
              </button>
            ))}
          </div>

          <button className="sidebar-home" onClick={() => navigate('home')}>
            ← Back to Home
          </button>
        </aside>

        <section className="dashboard-main">
          <div className="dashboard-heading">
            <div>
              <span className="eyebrow">FACULTY DASHBOARD</span>
              <h1>
                {advanced
                  ? 'Welcome to your Faculty Hub 👋'
                  : 'Welcome back, Teacher!'}
              </h1>
              <p>
                {advanced
                  ? 'Manage your classes, monitor student progress and organize your teaching tasks.'
                  : 'Here is your teaching activity at a glance.'}
              </p>
            </div>

            <button
              className="toggle-button"
              onClick={() =>
                setPreview(advanced ? 'dashboard_a' : 'dashboard_b')
              }
            >
              {advanced ? '← Simple Version' : 'Advanced Version →'}
            </button>
          </div>

          <div className="variant-label">
            {advanced
              ? 'Variant B · Advanced Experience'
              : 'Variant A · Simple Experience'}
          </div>

          {advanced && (
            <div className="teacher-hero-panel">
              <div>
                <span>FACULTY OVERVIEW</span>
                <h2>Empowering learning, every day.</h2>
                <p>
                  Your teaching workspace is ready. Review your classes and pending tasks.
                </p>
              </div>
              <div className="teacher-hero-icon">📚</div>
            </div>
          )}

          <div className="stats-grid">
            <div className="stat-card">
              <span>👨‍🎓</span>
              <small>Total Students</small>
              <strong>120</strong>
              <em>Across your classes</em>
            </div>

            <div className="stat-card">
              <span>📚</span>
              <small>My Classes</small>
              <strong>04</strong>
              <em>Active classes</em>
            </div>

            <div className="stat-card">
              <span>📝</span>
              <small>Assignments</small>
              <strong>06</strong>
              <em>To review</em>
            </div>

            <div className="stat-card">
              <span>📅</span>
              <small>Today's Classes</small>
              <strong>03</strong>
              <em>Scheduled</em>
            </div>
          </div>

          {advanced && (
            <div className="teacher-advanced-grid">
              <div className="content-panel">
                <h2>Class Performance</h2>

                {[
                  ['Computer Science', 84],
                  ['Artificial Intelligence', 91],
                  ['Web Development', 78],
                ].map(([name, value]) => (
                  <div className="subject-progress" key={name}>
                    <div>
                      <span>{name}</span>
                      <strong>{value}%</strong>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill teacher-fill"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="content-panel">
                <h2>Pending Tasks</h2>

                <div className="task-row">
                  <span>📝</span>
                  <div>
                    <strong>Review assignments</strong>
                    <small>6 submissions pending</small>
                  </div>
                </div>

                <div className="task-row">
                  <span>✓</span>
                  <div>
                    <strong>Update attendance</strong>
                    <small>2 classes need updates</small>
                  </div>
                </div>

                <div className="task-row">
                  <span>📢</span>
                  <div>
                    <strong>Post class notice</strong>
                    <small>Share an academic update</small>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="dashboard-content-grid">
            <div className="content-panel">
              <h2>
                {active === 'Overview' ? "Today's Classes" : active}
              </h2>

              {active === 'Attendance' ? (
                <div className="schedule-row">
                  <strong>Attendance records</strong>
                  <span>View records</span>
                </div>
              ) : active === 'Assignments' ? (
                <div className="schedule-row">
                  <strong>Assignments to review</strong>
                  <span>06 pending</span>
                </div>
              ) : active === 'Notices' ? (
                <div className="notice-item">
                  <strong>📢 Faculty Announcement</strong>
                  <p>Review the latest campus updates.</p>
                </div>
              ) : active === 'My Classes' ? (
                <>
                  <div className="schedule-row">
                    <strong>Computer Science</strong>
                    <span>40 Students</span>
                  </div>
                  <div className="schedule-row">
                    <strong>Artificial Intelligence</strong>
                    <span>35 Students</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="schedule-row">
                    <strong>09:00 AM · Computer Science</strong>
                    <span>Room 204</span>
                  </div>
                  <div className="schedule-row">
                    <strong>11:00 AM · Artificial Intelligence</strong>
                    <span>Room 105</span>
                  </div>
                  <div className="schedule-row">
                    <strong>02:00 PM · Web Development</strong>
                    <span>Lab 2</span>
                  </div>
                </>
              )}
            </div>

            <div className="content-panel">
              <h2>Quick Actions</h2>
              <div className="quick-action">＋ Mark Attendance</div>
              <div className="quick-action">＋ Create Assignment</div>
              <div className="quick-action">＋ Post Announcement</div>
            </div>
          </div>

          <p className="demo-note">
            Demo dashboard · All faculty details are sample data
          </p>
        </section>
      </div>
    </main>
  )
}

export default TeacherDashboard
