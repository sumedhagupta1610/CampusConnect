import { useState } from 'react'
import { useFlagsmith, useExperiment } from '@flagsmith/flagsmith/react'

function TeacherLogin({ navigate }) {
  const flagsmith = useFlagsmith()
  const experiment = useExperiment('teacher_login')

  const [preview, setPreview] = useState(null)
  const [form, setForm] = useState({
    name: '', facultyId: '', email: '', password: '', department: ''
  })

  const variant = preview || experiment?.value || 'login_a'
  const advanced = variant === 'login_b'

  const update = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    flagsmith.trackEvent('teacher_login_submitted')
    navigate('teacherDashboard')
  }

  return (
    <main className={`auth-page ${advanced ? 'premium-auth teacher-premium' : ''}`}>
      <button className="back-button" onClick={() => navigate('home')}>← Back to Home</button>

      <div className="preview-toolbar">
        <span>Teacher Login · {advanced ? 'Advanced B' : 'Simple A'}</span>
        <button className="toggle-button" onClick={() => setPreview(advanced ? 'login_a' : 'login_b')}>
          {advanced ? '← Simple Version' : 'Advanced Version →'}
        </button>
      </div>

      <div className={`auth-card ${advanced ? 'advanced-card' : ''}`}>
        <div className="auth-icon">👨‍🏫</div>
        <span className="eyebrow">FACULTY PORTAL</span>
        <h1>{advanced ? 'Welcome to Your Faculty Workspace' : 'Welcome Back, Teacher!'}</h1>
        <p>{advanced ? 'Your teaching tools and classroom resources, all in one place.' : 'Sign in to manage your campus activities.'}</p>

        <div className="variant-label">{advanced ? 'Variant B · Advanced Experience' : 'Variant A · Simple Experience'}</div>

        <form onSubmit={submit}>
          {advanced && (
            <>
              <label>Full Name</label>
              <input name="name" placeholder="Enter your full name" value={form.name} onChange={update} required />

              <label>Faculty ID</label>
              <input name="facultyId" placeholder="e.g. FAC2026001" value={form.facultyId} onChange={update} required />
            </>
          )}

          <label>Faculty Email</label>
          <input name="email" type="email" placeholder="Enter your faculty email" value={form.email} onChange={update} required />

          <label>Password</label>
          <input name="password" type="password" placeholder="Enter your password" value={form.password} onChange={update} required />

          {advanced && (
            <>
              <label>Department</label>
              <select name="department" value={form.department} onChange={update} required>
                <option value="">Select department</option>
                <option>Computer Science</option>
                <option>Artificial Intelligence</option>
                <option>Information Technology</option>
                <option>Electronics</option>
                <option>Management</option>
                <option>Other</option>
              </select>
              <label className="remember"><input type="checkbox" /> Remember me</label>
            </>
          )}

          <button className="primary-button full-button" type="submit">
            {advanced ? 'Access Faculty Workspace →' : 'Login →'}
          </button>
        </form>

        <p className="demo-note">Demo interface · No real account authentication</p>
      </div>
    </main>
  )
}

export default TeacherLogin