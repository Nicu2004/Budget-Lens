import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

const ProfilePage: React.FC = () => {
  const { user, updateProfile } = useAuth()
  const [form, setForm] = useState({ name: user?.name ?? '', email: user?.email ?? '' })
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    // Assuming updateProfile exists in your useAuth hook
    if (updateProfile) {
      await updateProfile(form)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
      <header style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8, color: 'var(--text-h)' }}>
          Profile
        </h1>
        <p style={{ color: 'var(--text)', fontSize: 16 }}>
          Manage your personal information and account settings.
        </p>
      </header>

      <div style={{ 
        maxWidth: 540, 
        background: 'var(--bg)', 
        border: '1px solid var(--border)', 
        borderRadius: 16, 
        padding: 32,
        boxShadow: 'var(--shadow)' 
      }}>
        {/* Avatar Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
          <div style={{ 
            width: 80, 
            height: 80, 
            borderRadius: 20, // Matches the "modern" look of your sidebar
            background: 'var(--accent-bg)', 
            color: 'var(--accent)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            fontSize: 28, 
            fontWeight: 600,
            border: '1px solid var(--accent-border)'
          }}>
            {user?.name?.slice(0, 2).toUpperCase() ?? 'U'}
          </div>
          <div>
            <p style={{ fontWeight: 600, fontSize: 18, color: 'var(--text-h)', margin: '0 0 4px 0' }}>
              {user?.name}
            </p>
            <p style={{ fontSize: 14, color: 'var(--text)', margin: 0 }}>
              {user?.email}
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div style={{ marginBottom: 24 }}>
          {[
            { label: 'Full name', key: 'name', type: 'text' },
            { label: 'Email address', key: 'email', type: 'email' },
          ].map(({ label, key, type }) => (
            <div key={key} style={{ marginBottom: 20 }}>
              <label style={{ 
                fontSize: 13, 
                fontWeight: 500, 
                color: 'var(--text)', 
                display: 'block', 
                marginBottom: 8,
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                {label}
              </label>
              <input
                type={type}
                value={form[key as keyof typeof form]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                style={{ 
                  width: '100%', 
                  padding: '12px 16px', 
                  background: 'var(--code-bg)', 
                  border: '1px solid var(--border)', 
                  borderRadius: 10, 
                  fontSize: 15,
                  color: 'var(--text-h)',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
              />
            </div>
          ))}
        </div>

        <button
          onClick={handleSave}
          style={{ 
            width: '100%',
            padding: '14px', 
            background: saved ? 'var(--success)' : 'var(--accent)', 
            color: '#fff', 
            border: 'none', 
            borderRadius: 10, 
            fontSize: 15, 
            fontWeight: 600,
            cursor: 'pointer', 
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8
          }}
        >
          {saved ? (
            <><span>✓</span> Changes saved</>
          ) : (
            'Save changes'
          )}
        </button>
      </div>
    </div>
  )
}

export default ProfilePage