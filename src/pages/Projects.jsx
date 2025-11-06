import { useEffect, useState } from 'react'
import { getProjects } from '../api/projects'

export default function Projects() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const data = await getProjects()
        setRows(data)
      } catch (e) {
        setError(e?.message || 'Failed to load')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  if (loading) return <p>Loading…</p>
  if (error)   return <p style={{color:'crimson'}}>Error: {error}</p>

  return (
    <div>
      <h2>Projects</h2>
      <table style={{ borderCollapse:'collapse', width:'100%', marginTop:12 }}>
        <thead>
          <tr>
            <th style={th}>ID</th>
            <th style={th}>Opportunity</th>
            <th style={th}>PM</th>
            <th style={th}>% Installed</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id}>
              <td style={td}>{r.id}</td>
              <td style={td}>{r.name}</td>
              <td style={td}>{r.pm}</td>
              <td style={td}>{r.percent}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const th = { textAlign:'left', borderBottom:'1px solid #ddd', padding:'8px' }
const td = { borderBottom:'1px solid #f0f0f0', padding:'8px' }
