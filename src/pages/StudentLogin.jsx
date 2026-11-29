import { useState } from 'react'
import { useFlagsmith, useExperiment } from '@flagsmith/flagsmith/react'

function StudentLogin({ navigate }) {
  const flagsmith = useFlagsmith()
  const experiment = useExperiment('student_login')

  const [preview, setPreview] = useState(null)
  const [form, setForm] = useState({
    name: '', studentId: '', email: '', password: '', branch: ''
  })

  const variant = preview || experiment?.value || 'login_a'
  const advanced = variant === 'login_b'

  const update = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    flagsmith.trackEvent('student_login_submitted')
    navigate('studentDashboard')
  }

  return (
    <main className={`auth-page ${advanced ? 'premium-auth student-premium' : ''}`}>
      <button className="back-button" onClick={() => navigate('home')}>← Back to Home</button>

      <div className="preview-toolbar">
        <span>Student Login · {advanced ? 'Advanced B' : 'Simple A'}</span>
        <button className="toggle-button" onClick={() => setPreview(advanced ? 'login_a' : 'login_b')}>
          {advanced ? '← Simple Version' : 'Advanced Version →'}
        </button>
      </div>

      <div className={`auth-card ${advanced ? 'advanced-card' : ''}`}>
        <div className="auth-icon">🎓</div>
        <span className="eyebrow">STUDENT PORTAL</span>
        <h1>{advanced ? 'Your Campus Journey Starts Here' : 'Welcome Back!'}</h1>
        <p>{advanced ? 'Access your personalized academic workspace.' : 'Sign in to continue to your campus.'}</p>

        <div className="variant-label">{advanced ? 'Variant B · Advanced Experience' : 'Variant A · Simple Experience'}</div>

        <form onSubmit={submit}>
          {advanced && (
            <>
              <label>Full Name</label>
              <input name="name" placeholder="Enter your full name" value={form.name} onChange={update} required />

              <label>Student ID</label>
              <input name="studentId" placeholder="e.g. STU2026001" value={form.studentId} onChange={update} required />
            </>
          )}

          <label>Email Address</label>
          <input name="email" type="email" placeholder="Enter your student email" value={form.email} onChange={update} required />

          <label>Password</label>
          <input name="password" type="password" placeholder="Enter your password" value={form.password} onChange={update} required />

          {advanced && (
            <>
              <label>Branch</label>
              <select name="branch" value={form.branch} onChange={update} required>
                <option value="">Select your branch</option>
                <option>Computer Science</option>
                <option>Artificial Intelligence</option>
                <option>Information Technology</option>
                <option>Electronics</option>
                <option>Other</option>
              </select>
              <label className="remember"><input type="checkbox" /> Remember me</label>
            </>
          )}

          <button className="primary-button full-button" type="submit">
            {advanced ? 'Enter Student Workspace →' : 'Login →'}
          </button>
        </form>

        <p className="demo-note">Demo interface · No real account authentication</p>
      </div>
    </main>
  )
}

export default StudentLogin