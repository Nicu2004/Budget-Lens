import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

const SettingsPage: React.FC = () => {
  const { user, updateUser, changePassword } = useAuth()
  
  const [notifications, setNotifications] = useState({ weekly: true, budgetAlerts: true, goalUpdates: false })
  const [currency, setCurrency] = useState('USD')
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' })
  const [pwMsg, setPwMsg] = useState('')

  const [preview, setPreview] = useState<string | null>(user?.photoUrl || null)

  const handlePasswordChange = async () => {
    if (pwForm.next !== pwForm.confirm) { setPwMsg('Passwords do not match.'); return }
    if (changePassword) {
        const result = await changePassword(pwForm.current, pwForm.next)
        setPwMsg(result.success ? 'Password updated successfully.' : result.error ?? 'Error.')
        if (result.success) setPwForm({ current: '', next: '', confirm: '' })
        setTimeout(() => setPwMsg(''), 3000)
    }
  }

  const toggle = (key: keyof typeof notifications) =>
    setNotifications((n) => ({ ...n, [key]: !n[key] }))

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 2 * 1024 * 1024) {
      alert("Please choose an image smaller than 2MB")
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      const base64String = reader.result as string
      setPreview(base64String) 
      
      if (updateUser && user) {
        updateUser({ ...user, photoUrl: base64String })
      }
    }
    
    reader.readAsDataURL(file)
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <header style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8, color: 'var(--text-h)' }}>
          Settings
        </h1>
        <p style={{ color: 'var(--text)', fontSize: 16 }}>
          App preferences and account security.
        </p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 600 }}>
        
        {/* Profile Photo Card */}
        <section style={{ 
          background: 'var(--bg)', 
          border: '1px solid var(--border)', 
          borderRadius: 16, 
          padding: 24,
          boxShadow: 'var(--shadow)' 
        }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20, color: 'var(--text-h)' }}>
            Profile Photo
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            
            {/* 1. Link the Avatar to the hidden input via htmlFor */}
            <label htmlFor="profile-upload" style={{ cursor: 'pointer', flexShrink: 0 }}>
              <div style={{ 
                width: 80, 
                height: 80, 
                borderRadius: '50%', 
                background: 'var(--code-bg)',
                border: '2px dashed var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                transition: 'opacity 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.opacity = '0.7'}
              onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
              >
                {preview ? (
                  <img src={preview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span style={{ fontSize: 24 }}>👤</span>
                )}
              </div>
            </label>

            <div>
              {/* 2. Link the Button to the SAME hidden input via htmlFor */}
              <label 
                htmlFor="profile-upload"
                style={{
                  padding: '10px 20px',
                  background: 'var(--code-bg)',
                  color: 'var(--text-h)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                  marginBottom: 8,
                  display: 'inline-block',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = 'var(--border)'}
                onMouseOut={(e) => e.currentTarget.style.background = 'var(--code-bg)'}
              >
                Upload new photo
              </label>
              
              <p style={{ fontSize: 13, color: 'var(--text)', margin: 0 }}>
                JPG, GIF or PNG. Max size of 2MB.
              </p>

              {/* 3. The SINGLE hidden input with the matching ID */}
              <input 
                id="profile-upload"
                type="file" 
                onChange={handleImageChange} 
                accept="image/png, image/jpeg, image/gif"
                style={{ display: 'none' }} 
              />
            </div>
          </div>
        </section>

        {/* Notifications Card */}
        <section style={{ 
          background: 'var(--bg)', 
          border: '1px solid var(--border)', 
          borderRadius: 16, 
          padding: 24,
          boxShadow: 'var(--shadow)' 
        }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20, color: 'var(--text-h)' }}>
            Notifications
          </h2>
          {([
            { key: 'weekly',       label: 'Weekly spending summary' },
            { key: 'budgetAlerts', label: 'Budget limit alerts' },
            { key: 'goalUpdates',  label: 'Goal milestone updates' },
          ] as const).map(({ key, label }, index, arr) => (
            <div key={key} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '16px 0', 
              borderBottom: index === arr.length - 1 ? 'none' : '1px solid var(--border)' 
            }}>
              <span style={{ fontSize: 15, color: 'var(--text-h)' }}>{label}</span>
              <div
                onClick={() => toggle(key)}
                style={{ 
                  width: 44, 
                  height: 24, 
                  borderRadius: 99, 
                  background: notifications[key] ? 'var(--accent)' : 'var(--border)', 
                  cursor: 'pointer', 
                  position: 'relative', 
                  transition: 'all 0.2s ease' 
                }}
              >
                <div style={{ 
                  width: 18, 
                  height: 18, 
                  background: '#fff', 
                  borderRadius: '50%', 
                  position: 'absolute', 
                  top: 3, 
                  left: notifications[key] ? 23 : 3, 
                  transition: 'left 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
                }} />
              </div>
            </div>
          ))}
        </section>

        {/* Preferences Card */}
        <section style={{ 
          background: 'var(--bg)', 
          border: '1px solid var(--border)', 
          borderRadius: 16, 
          padding: 24,
          boxShadow: 'var(--shadow)' 
        }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20, color: 'var(--text-h)' }}>
            Preferences
          </h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ fontSize: 15, color: 'var(--text-h)' }}>Currency</label>
            <select 
              value={currency} 
              onChange={(e) => setCurrency(e.target.value)} 
              style={{ 
                padding: '10px 16px', 
                background: 'var(--code-bg)',
                color: 'var(--text-h)',
                border: '1px solid var(--border)', 
                borderRadius: 10, 
                fontSize: 14,
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option>USD</option><option>EUR</option><option>GBP</option><option>RON</option>
            </select>
          </div>
        </section>

        {/* Change Password Card */}
        <section style={{ 
          background: 'var(--bg)', 
          border: '1px solid var(--border)', 
          borderRadius: 16, 
          padding: 24,
          boxShadow: 'var(--shadow)' 
        }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20, color: 'var(--text-h)' }}>
            Security
          </h2>
          {[
            { label: 'Current password', key: 'current' },
            { label: 'New password',     key: 'next' },
            { label: 'Confirm password', key: 'confirm' },
          ].map(({ label, key }) => (
            <div key={key} style={{ marginBottom: 16 }}>
              <label style={{ 
                fontSize: 13, 
                fontWeight: 500, 
                color: 'var(--text)', 
                display: 'block', 
                marginBottom: 8,
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>{label}</label>
              <input
                type="password"
                value={pwForm[key as keyof typeof pwForm]}
                onChange={(e) => setPwForm({ ...pwForm, [key]: e.target.value })}
                style={{ 
                  width: '100%', 
                  padding: '12px 16px', 
                  background: 'var(--code-bg)',
                  color: 'var(--text-h)',
                  border: '1px solid var(--border)', 
                  borderRadius: 10, 
                  fontSize: 15,
                  boxSizing: 'border-box',
                  outline: 'none'
                }}
              />
            </div>
          ))}
          {pwMsg && (
            <p style={{ 
              fontSize: 14, 
              color: pwMsg.includes('success') ? 'var(--success)' : 'var(--danger)', 
              marginBottom: 16,
              fontWeight: 500
            }}>
              {pwMsg}
            </p>
          )}
          <button 
            onClick={handlePasswordChange} 
            style={{ 
              width: '100%',
              padding: '14px', 
              background: 'var(--accent)', 
              color: '#fff', 
              border: 'none', 
              borderRadius: 10, 
              fontSize: 15, 
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'opacity 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.opacity = '0.9'}
            onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
          >
            Update password
          </button>
        </section>
      </div>
    </div>
  )
}

export default SettingsPage