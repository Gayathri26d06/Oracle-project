import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function Home() {
  const { t } = useTranslation()

  const features = [
    { icon: '⚡', title: t('feature1_title'), desc: t('feature1_desc') },
    { icon: '🚨', title: t('feature2_title'), desc: t('feature2_desc') },
    { icon: '📊', title: t('feature3_title'), desc: t('feature3_desc') },
    { icon: '🌍', title: t('feature4_title'), desc: t('feature4_desc') },
  ]

  return (
    <div style={{ backgroundColor: '#0a0a0f', minHeight: '100vh' }}>

      {/* Hero Section */}
      <div style={{
        minHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '60px 20px',
        background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.08) 0%, transparent 70%)',
      }}>

        {/* Badge */}
        <div style={{
          backgroundColor: 'rgba(0,212,255,0.1)',
          border: '1px solid rgba(0,212,255,0.3)',
          borderRadius: '20px',
          padding: '6px 18px',
          fontSize: '13px',
          color: '#00d4ff',
          marginBottom: '24px'
        }}>
          🛡️ Protecting India's Health
        </div>

        <h1 style={{
          fontSize: '64px',
          fontWeight: '800',
          color: '#00d4ff',
          marginBottom: '16px',
          lineHeight: '1.1'
        }}>
          💊 {t('hero_title')}
        </h1>

        <p style={{
          fontSize: '22px',
          color: '#00d4ff',
          marginBottom: '16px',
          opacity: 0.8
        }}>
          {t('hero_subtitle')}
        </p>

        <p style={{
          fontSize: '16px',
          color: '#888',
          maxWidth: '560px',
          lineHeight: '1.8',
          marginBottom: '48px'
        }}>
          {t('hero_description')}
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/verify" style={{
            backgroundColor: '#00d4ff',
            color: '#0a0a0f',
            padding: '16px 36px',
            borderRadius: '12px',
            textDecoration: 'none',
            fontWeight: '700',
            fontSize: '17px'
          }}>
            🔍 {t('verify_now')}
          </Link>
          <Link to="/report" style={{
            backgroundColor: 'transparent',
            color: '#ff4444',
            border: '1px solid #ff4444',
            padding: '16px 36px',
            borderRadius: '12px',
            textDecoration: 'none',
            fontWeight: '700',
            fontSize: '17px'
          }}>
            🚨 {t('report_now')}
          </Link>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex',
          gap: '48px',
          marginTop: '64px',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          {[
            { value: '10%', label: 'Medicines are Fake in India' },
            { value: '₹3000Cr', label: 'Counterfeit Market Annually' },
            { value: '3 Lang', label: 'Multilingual Support' },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '32px',
                fontWeight: '800',
                color: '#00d4ff'
              }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '13px', color: '#666', marginTop: '4px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '80px 20px'
      }}>
        <h2 style={{
          textAlign: 'center',
          fontSize: '36px',
          fontWeight: '700',
          color: 'white',
          marginBottom: '12px'
        }}>
          {t('why_title')}
        </h2>
        <p style={{
          textAlign: 'center',
          color: '#666',
          marginBottom: '48px'
        }}>
          Everything you need to stay safe from counterfeit medicines
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '24px'
        }}>
          {features.map((feature, index) => (
            <div key={index} style={{
              backgroundColor: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(0,212,255,0.15)',
              borderRadius: '16px',
              padding: '32px 24px',
              textAlign: 'center',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>
                {feature.icon}
              </div>
              <h3 style={{ color: '#00d4ff', marginBottom: '12px', fontSize: '18px' }}>
                {feature.title}
              </h3>
              <p style={{ color: '#777', lineHeight: '1.6', fontSize: '14px' }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div style={{
        backgroundColor: 'rgba(255,68,68,0.05)',
        border: '1px solid rgba(255,68,68,0.2)',
        borderRadius: '24px',
        padding: '60px 20px',
        textAlign: 'center',
        maxWidth: '900px',
        margin: '0 auto 80px'
      }}>
        <h2 style={{ color: 'white', fontSize: '32px', marginBottom: '12px' }}>
          {t('cta_title')}
        </h2>
        <p style={{ color: '#888', marginBottom: '32px', fontSize: '16px' }}>
          {t('cta_desc')}
        </p>
        <Link to="/report" style={{
          backgroundColor: '#ff4444',
          color: 'white',
          padding: '14px 36px',
          borderRadius: '12px',
          textDecoration: 'none',
          fontWeight: '700',
          fontSize: '17px'
        }}>
          🚨 {t('report_now')}
        </Link>
      </div>

      {/* Footer */}
      <div style={{
        borderTop: '1px solid rgba(0,212,255,0.1)',
        textAlign: 'center',
        padding: '24px',
        color: '#444',
        fontSize: '13px'
      }}>
        {t('footer')}
      </div>
    </div>
  )
}

export default Home