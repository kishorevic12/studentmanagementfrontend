import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import StudentsList from './pages/StudentsList'
import StudentForm from './pages/StudentForm'

export default function App() {
  const navigate = useNavigate()
  const location = useLocation()
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 16 }}>
      <header style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <h1 style={{ margin: 0 }}>Student Management</h1>
        <nav style={{ display: 'flex', gap: 8 }}>
          <Link to="/">Students</Link>
          <Link to="/students/new">Add Student</Link>
        </nav>
      </header>
      <main style={{ marginTop: 16 }}>
        <Routes>
          <Route path="/" element={<StudentsList />} />
          <Route path="/students/new" element={<StudentForm />} />
          <Route path="/students/:id" element={<StudentForm />} />
        </Routes>
      </main>
    </div>
  )
}
