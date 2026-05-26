import { useState } from 'react'
import { verifyMedicine } from '../api/medicineService'
import { useTranslation } from 'react-i18next'

function Verify() {
  const [batchNumber, setBatchNumber] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { t } = useTranslation()

  const handleVerify = async () => {
    if (!batchNumber.trim()) {
      setError('Please enter a batch number')
      return
    }
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const response = await verifyMedicine(batchNumber.trim())
      setResult(response)
    } catch (err) {
      setError('Something went wrong. Please try again.')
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
      padding: '40px 20px'
    }}>
      <div className="fade-in" style={{
        width: '100%',
        maxWidth: '500px',
        backgroundColor: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(0,212,255,0.2)',
        borderRadius: '24px',
        padding: '40px'
      }}>
        <h1 style={{
          color: '#00d4ff',
          textShadow: '0 0 20px rgba(0,212,255,0.4)',
          marginBottom: '8px',
          fontSize: '32px'
        }}>
          🔍 {t('verify_heading')}
        </h1>
        <p style={{ color: '#666', marginBottom: '32px' }}>
          {t('verify_desc')}
        </p>

        {/* Input */}
        <input
          type="text"
          placeholder={t('verify_placeholder')}
          value={batchNumber}
          onChange={(e) => setBatchNumber(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
          style={{
            width: '100%',
            padding: '14px 16px',
            fontSize: '16px',
            marginBottom: '16px',
            borderRadius: '12px',
            border: '1px solid rgba(0,212,255,0.3)',
            backgroundColor: 'rgba(0,212,255,0.05)',
            color: 'white',
            boxSizing: 'border-box',
            transition: 'all 0.3s ease'
          }}
        />

        {/* Verify Button */}
        <button
          onClick={handleVerify}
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
          {loading ? '⏳ ' + t('verify_checking') : '🔍 ' + t('verify_button')}
        </button>

        {/* Error */}
        {error && (
          <p style={{
            color: '#ff4444',
            marginTop: '16px',
            padding: '12px',
            backgroundColor: 'rgba(255,68,68,0.1)',
            borderRadius: '8px',
            border: '1px solid rgba(255,68,68,0.2)'
          }}>
            ⚠️ {error}
          </p>
        )}

        {/* Result */}
        {result && (
          <div className="fade-in" style={{
            marginTop: '24px',
            padding: '24px',
            borderRadius: '16px',
            backgroundColor: result.authentic
              ? 'rgba(0,255,100,0.05)'
              : 'rgba(255,68,68,0.05)',
            border: `1px solid ${result.authentic ? 'rgba(0,255,100,0.3)' : 'rgba(255,68,68,0.3)'}`
          }}>
            {result.authentic ? (
              <>
                <h2 style={{ color: '#00ff64', marginBottom: '16px' }}>
                  ✅ {t('authentic')}
                </h2>
                {[
                  { label: 'Name', value: result.data.name },
                  { label: 'Manufacturer', value: result.data.manufacturer },
                  { label: 'Batch Number', value: result.data.batchNumber },
                  { label: 'Expiry Date', value: result.data.expiryDate },
                ].map((item, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.05)'
                  }}>
                    <span style={{ color: '#666', fontSize: '14px' }}>{item.label}</span>
                    <span style={{ color: '#e0e0e0', fontWeight: '600', fontSize: '14px' }}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </>
            ) : (
              <>
                <h2 style={{ color: '#ff4444', marginBottom: '12px' }}>
                  ❌ {t('fake')}
                </h2>
                <p style={{ color: '#888', marginBottom: '8px' }}>{t('fake_desc')}</p>
                <p style={{ color: '#ff4444', fontSize: '14px' }}>{t('fake_report')}</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Verify