import { useState, useEffect } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../api/firebase'

function Dashboard() {
  const [reports, setReports] = useState([])
  const [medicines, setMedicines] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const reportsSnap = await getDocs(collection(db, 'reports'))
        setReports(reportsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })))
        const medicinesSnap = await getDocs(collection(db, 'medicines'))
        setMedicines(medicinesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })))
      } catch (err) {
        console.error('Error:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#0a0a0f',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <h2 style={{ color: '#00d4ff' }}>⏳ Loading dashboard...</h2>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0f', padding: '40px 20px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        {/* Header */}
        <h1 style={{
          color: '#00d4ff',
          textShadow: '0 0 20px rgba(0,212,255,0.4)',
          marginBottom: '8px',
          fontSize: '36px'
        }}>
          📊 Admin Dashboard
        </h1>
        <p style={{ color: '#555', marginBottom: '40px' }}>
          Real-time overview of MediChain activity
        </p>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '48px'
        }}>
          {[
            { value: medicines.length, label: 'Registered Medicines', icon: '💊', color: '#00d4ff' },
            { value: reports.length, label: 'Fake Medicine Reports', icon: '🚨', color: '#ff4444' },
            { value: Math.max(0, medicines.length - reports.length), label: 'Safe Medicines', icon: '✅', color: '#00ff64' },
          ].map((stat, i) => (
            <div key={i} style={{
              backgroundColor: 'rgba(255,255,255,0.03)',
              border: `1px solid ${stat.color}30`,
              borderRadius: '16px',
              padding: '28px 24px',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>{stat.icon}</div>
              <div style={{
                fontSize: '40px',
                fontWeight: '800',
                color: stat.color,
                textShadow: `0 0 20px ${stat.color}40`
              }}>
                {stat.value}
              </div>
              <div style={{ color: '#666', fontSize: '14px', marginTop: '4px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Reports Table */}
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,68,68,0.2)',
          borderRadius: '16px',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '20px 24px',
            borderBottom: '1px solid rgba(255,68,68,0.15)'
          }}>
            <h2 style={{ color: '#ff4444', fontSize: '20px' }}>🚨 Recent Reports</h2>
          </div>

          {reports.length === 0 ? (
            <p style={{ color: '#555', padding: '32px', textAlign: 'center' }}>
              No reports submitted yet.
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                <thead>
                  <tr style={{ backgroundColor: 'rgba(255,68,68,0.05)' }}>
                    {['Medicine', 'Batch No', 'Location', 'Description', 'Date'].map((h) => (
                      <th key={h} style={{
                        padding: '14px 16px',
                        textAlign: 'left',
                        color: '#666',
                        fontWeight: '600',
                        borderBottom: '1px solid rgba(255,255,255,0.05)'
                      }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {reports.map((report) => (
                    <tr key={report.id}
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', transition: 'background 0.2s ease' }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,68,68,0.05)'}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <td style={tdStyle}>{report.medicineName}</td>
                      <td style={{ ...tdStyle, color: '#00d4ff' }}>{report.batchNumber}</td>
                      <td style={tdStyle}>{report.location}</td>
                      <td style={{ ...tdStyle, color: '#555' }}>{report.description || '—'}</td>
                      <td style={{ ...tdStyle, color: '#555' }}>
                        {report.reportedAt ? new Date(report.reportedAt).toLocaleDateString() : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

const tdStyle = {
  padding: '14px 16px',
  color: '#ccc',
  verticalAlign: 'top'
}

export default Dashboard