import { useState } from 'react'
import Home from './pages/Home'
import StudentLogin from './pages/StudentLogin'
import TeacherLogin from './pages/TeacherLogin'
import StudentDashboard from './pages/StudentDashboard'
import TeacherDashboard from './pages/TeacherDashboard'
import './App.css'

function App() {
  const [page, setPage] = useState('home')

  const navigate = (nextPage) => {
    setPage(nextPage)
    window.scrollTo(0, 0)
  }

  return (
    <div className="app">
      {page === 'home' && <Home navigate={navigate} />}

      {page === 'studentLogin' && (
        <StudentLogin navigate={navigate} />
      )}

      {page === 'teacherLogin' && (
        <TeacherLogin navigate={navigate} />
      )}

      {page === 'studentDashboard' && (
        <StudentDashboard navigate={navigate} />
      )}

      {page === 'teacherDashboard' && (
        <TeacherDashboard navigate={navigate} />
      )}
    </div>
  )
}

export default App