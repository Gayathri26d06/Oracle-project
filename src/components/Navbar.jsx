import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { auth } from '../api/firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { useTranslation } from 'react-i18next'

function Navbar() {
  const [user, setUser] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const { t, i18n } = useTranslation()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => {
      unsubscribe()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleLogout = async () => {
    await signOut(auth)
    navigate('/')
  }

  const changeLanguage = (lang) => i18n.changeLanguage(lang)

  return (
    <nav style={{
      backgroundColor: scrolled ? 'rgba(10,10,15,0.95)' : 'rgba(10,10,15,0.8)',
      backdropFilter: 'blur(12px)',
      padding: '16px 32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      borderBottom: '1px solid rgba(0,212,255,0.15)',
      transition: 'all 0.3s ease',
      flexWrap: 'wrap',
      gap: '12px'
    }}>
      {/* Logo */}
      <Link to="/" style={{
        color: '#00d4ff',
        textDecoration: 'none',
        fontSize: '24px',
        fontWeight: 'bold',
        textShadow: '0 0 10px rgba(0,212,255,0.5)',
        letterSpacing: '1px'
      }}>
        💊 MediChain
      </Link>

      {/* Nav Links */}
      <div style={{
        display: 'flex',
        gap: '20px',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        {[
          { to: '/', label: t('home') },
          { to: '/verify', label: t('verify') },
          { to: '/report', label: t('report') },
        ].map((link) => (
          <Link key={link.to} to={link.to} style={linkStyle}>
            {link.label}
          </Link>
        ))}

        {user && (
          <Link to="/dashboard" style={linkStyle}>{t('dashboard')}</Link>
        )}

        {user ? (
          <button onClick={handleLogout} className="glow-btn" style={glowBtnStyle}>
            {t('logout')}
          </button>
        ) : (
          <Link to="/login" style={linkStyle}>{t('login')}</Link>
        )}

        {/* Language Toggle */}
        <div style={{ display: 'flex', gap: '6px' }}>
          {['en', 'ta', 'hi'].map((lang) => (
            <button
              key={lang}
              onClick={() => changeLanguage(lang)}
              style={{
                padding: '4px 10px',
                borderRadius: '6px',
                border: `1px solid ${i18n.language === lang ? '#00d4ff' : 'rgba(0,212,255,0.3)'}`,
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '12px',
                backgroundColor: i18n.language === lang ? 'rgba(0,212,255,0.15)' : 'transparent',
                color: i18n.language === lang ? '#00d4ff' : '#888',
                transition: 'all 0.3s ease'
              }}
            >
              {lang === 'en' ? 'EN' : lang === 'ta' ? 'த' : 'हि'}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

const linkStyle = {
  color: '#ccc',
  textDecoration: 'none',
  fontSize: '15px',
  fontWeight: '500',
  transition: 'color 0.3s ease',
  padding: '4px 0',
  borderBottom: '2px solid transparent',
}

const glowBtnStyle = {
  backgroundColor: 'transparent',
  color: '#00d4ff',
  border: '1px solid #00d4ff',
  padding: '8px 18px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: '600',
  fontSize: '14px',
  transition: 'all 0.3s ease'
}

export default Navbar