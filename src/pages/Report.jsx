import { useState } from 'react'
import { reportFakeMedicine } from '../api/medicineService'
import { useTranslation } from 'react-i18next'

function Report() {
  const [formData, setFormData] = useState({
    medicineName: '',
    batchNumber: '',
    location: '',
    description: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const { t } = useTranslation()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    if (!formData.medicineName || !formData.batchNumber || !formData.location) {
      setError('Please fill all required fields')
      return
    }
    setLoading(true)
    setError('')
    try {
      await reportFakeMedicine({
        ...formData,
        reportedAt: new Date().toISOString()
      })
      setSuccess(true)
      setFormData({ medicineName: '', batchNumber: '', location: '', description: '' })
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
        maxWidth: '520px',
        backgroundColor: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,68,68,0.2)',
        borderRadius: '24px',
        padding: '40px'
      }}>
        <h1 style={{
          color: '#ff4444',
          textShadow: '0 0 20px rgba(255,68,68,0.4)',
          marginBottom: '8px',
          fontSize: '32px'
        }}>
          🚨 {t('report_heading')}
        </h1>
        <p style={{ color: '#666', marginBottom: '32px' }}>
          {t('report_desc')}
        </p>

        {success && (
          <div className="fade-in" style={{
            backgroundColor: 'rgba(0,255,100,0.05)',
            border: '1px solid rgba(0,255,100,0.3)',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '24px'
          }}>
            <p style={{ color: '#00ff64', margin: 0 }}>
              ✅ {t('success_report')}
            </p>
          </div>
        )}

        {[
          { label: t('medicine_name'), name: 'medicineName', type: 'input' },
          { label: t('batch_number'), name: 'batchNumber', type: 'input' },
          { label: t('location'), name: 'location', type: 'input' },
          { label: t('additional'), name: 'description', type: 'textarea' },
        ].map((field) => (
          <div key={field.name}>
            <label style={labelStyle}>{field.label}</label>
            {field.type === 'textarea' ? (
              <textarea
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                rows={4}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            ) : (
              <input
                type="text"
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                style={inputStyle}
              />
            )}
          </div>
        ))}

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
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: '100%',
            padding: '14px',
            fontSize: '16px',
            backgroundColor: loading ? 'rgba(255,68,68,0.3)' : '#ff4444',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: '700',
            boxShadow: loading ? 'none' : '0 0 20px rgba(255,68,68,0.4)',
            transition: 'all 0.3s ease'
          }}
        >
          {loading ? '⏳ ' + t('submitting') : '🚨 ' + t('submit')}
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
  fontSize: '15px',
  marginBottom: '20px',
  borderRadius: '12px',
  border: '1px solid rgba(255,68,68,0.2)',
  backgroundColor: 'rgba(255,68,68,0.03)',
  color: 'white',
  boxSizing: 'border-box',
  transition: 'all 0.3s ease'
}

export default Report