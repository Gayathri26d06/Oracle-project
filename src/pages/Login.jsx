import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../api/firebase'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter email and password')
      return
    }
    setLoading(true)
    setError('')
    try {
      await signInWithEmailAndPassword(auth, email, password)
      navigate('/dashboard')
    } catch (err) {
      setError('Invalid email or password. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
  minHeight: '100vh',
  backgroundColor: '#0a0a0f',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '20px',
  background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.05) 0%, #0a0a0f 100%)'
}}>
      <div className="fade-in" style={{
  width: '100%',
  maxWidth: '420px',
  backgroundColor: '#0d1117',   // ← solid dark instead of transparent
  border: '1px solid rgba(0,212,255,0.2)',
  borderRadius: '24px',
  padding: '48px 40px'
}}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>💊</div>
          <h1 style={{
            color: '#00d4ff',
            textShadow: '0 0 20px rgba(0,212,255,0.4)',
            fontSize: '28px',
            marginBottom: '8px'
          }}>
            MediChain
          </h1>
          <p style={{ color: '#555', fontSize: '14px' }}>Admin Portal</p>
        </div>

        <label style={labelStyle}>Email</label>
        <input
          type="email"
          placeholder="admin@medichain.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <label style={labelStyle}>Password</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          style={inputStyle}
        />

        {error && (
          <p style={{
            color: '#ff4444',
            fontSize: '14px',
            marginBottom: '16px',
            padding: '12px',
            backgroundColor: 'rgba(255,68,68,0.1)',
            borderRadius: '8px',
            border: '1px solid rgba(255,68,68,0.2)'
          }}>
            ⚠️ {error}
          </p>
        )}

        <button
          onClick={handleLogin}
          disabled={loading}
          className="glow-btn"
          style={{
            width: '100%',
            padding: '14px',
            fontSize: '16px',
            backgroundColor: loading ? 'rgba(0,212,255,0.3)' : '#00d4ff',
            color: '#0a0a0f',
            border: 'none',
            borderRadius: '12px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: '700',
            transition: 'all 0.3s ease'
          }}
        >
          {loading ? '⏳ Logging in...' : '🔐 Login'}
        </button>
      </div>
    </div>
  )
}

const labelStyle = {
  display: 'block',
  marginBottom: '8px',
  fontWeight: '500',
  color: '#888',
  fontSize: '14px'
}

const inputStyle = {
  width: '100%',
  padding: '14px 16px',
  fontSize: '16px',
  marginBottom: '20px',
  borderRadius: '12px',
  border: '1px solid rgba(0,212,255,0.3)',
  backgroundColor: 'rgba(0,212,255,0.05)',
  color: 'white',
  boxSizing: 'border-box',
  transition: 'all 0.3s ease'
}

export default Login