import { Link, Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'

export default function App() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, Arial', padding: 16 }}>
      <header style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 24 }}>MockingJay vF1</h1>
        <nav style={{ display: 'flex', gap: 12 }}>
          <NavLink to='/' style={({isActive}) => ({ textDecoration: isActive ? 'underline' : 'none' })}>Home</NavLink>
          <NavLink to='/projects' style={({isActive}) => ({ textDecoration: isActive ? 'underline' : 'none' })}>Projects</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/projects' element={<Projects />} />
      </Routes>

      <footer style={{ marginTop: 32, opacity: 0.6 }}>
        <small>Build seed for MJ → Flock 1.1</small>
      </footer>
    </div>
  )
}
