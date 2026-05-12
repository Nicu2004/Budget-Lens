import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

type Tab = 'login' | 'register'

const LoginPage: React.FC = () => {
  const { signIn, signUp } = useAuth()
  const [tab, setTab] = useState<Tab>('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (tab === 'register') {
      if (!form.name.trim()) return setError('Name is required.')
      if (form.password !== form.confirm) return setError('Passwords do not match.')
      if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    }

    setLoading(true)

    const result =
      tab === 'login'
        ? await signIn({ email: form.email, password: form.password })
        : await signUp({ name: form.name, email: form.email, password: form.password })

    setLoading(false)
    if (!result.success) setError(result.error ?? 'Something went wrong.')
  }

  const switchTab = (t: Tab) => {
    setTab(t)
    setError('')
    setForm({ name: '', email: '', password: '', confirm: '' })
  }

  return (
    <>
      {/* Animated background */}
      <div style={styles.bg}>
        <div style={{ ...styles.shape, ...styles.shape1 }} />
        <div style={{ ...styles.shape, ...styles.shape2 }} />
        <div style={{ ...styles.shape, ...styles.shape3 }} />
        <div style={{ ...styles.shape, ...styles.shape4 }} />
      </div>

      {/* Internal Styles for Animations & Pseudo-classes */}
      <style>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(10deg); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-8deg); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float4 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(25px) rotate(-12deg); }
        }
        
        /* Glass Input Hover/Focus States */
        .glass-input::placeholder {
          color: rgba(255, 255, 255, 0.4);
        }
        .glass-input:focus {
          border-color: rgba(255, 255, 255, 0.6) !important;
          background: rgba(255, 255, 255, 0.18) !important;
          box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.1);
        }

        /* Button Hover States */
        .glass-submit:hover:not(:disabled) {
          background: #ffffff !important;
          transform: translateY(-1px);
        }
        .glass-oauth:hover {
          background: rgba(255, 255, 255, 0.18) !important;
        }
        .glass-link:hover {
          color: #ffffff !important;
        }
      `}</style>

      {/* Page */}
      <div style={styles.page}>
        <div style={{ width: '100%', maxWidth: 420, padding: '0 16px' }}>

          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={styles.logoIcon}>💸</div>
            <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0, color: '#fff', letterSpacing: '-0.02em' }}>
              Budget Lens
            </h1>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
              Personal finance tracker
            </p>
          </div>

          {/* Glass card */}
          <div style={styles.card}>

            {/* Tabs */}
            <div style={styles.tabBar}>
              {(['login', 'register'] as Tab[]).map((t) => (
                <button
                  key={t}
                  onClick={() => switchTab(t)}
                  style={{
                    ...styles.tabBtn,
                    background: tab === t ? 'rgba(255,255,255,0.25)' : 'transparent',
                    color: tab === t ? '#fff' : 'rgba(255,255,255,0.55)',
                    boxShadow: tab === t ? '0 2px 8px rgba(0,0,0,0.1)' : 'none'
                  }}
                >
                  {t === 'login' ? 'Sign in' : 'Create account'}
                </button>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

              {tab === 'register' && (
                <div>
                  <label style={styles.label}>Full name</label>
                  <input
                    type="text"
                    className="glass-input"
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Jane Doe"
                    required
                    style={styles.input}
                  />
                </div>
              )}

              <div>
                <label style={styles.label}>Email address</label>
                <input
                  type="email"
                  className="glass-input"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="jane@example.com"
                  required
                  style={styles.input}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <label style={{ ...styles.label, marginBottom: 0 }}>Password</label>
                  {tab === 'login' && (
                    <a href="#" className="glass-link" style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: 'color 0.2s' }}>
                      Forgot password?
                    </a>
                  )}
                </div>
                <input
                  type="password"
                  className="glass-input"
                  value={form.password}
                  onChange={update('password')}
                  placeholder="••••••••"
                  required
                  style={styles.input}
                />
              </div>

              {tab === 'register' && (
                <div>
                  <label style={styles.label}>Confirm password</label>
                  <input
                    type="password"
                    className="glass-input"
                    value={form.confirm}
                    onChange={update('confirm')}
                    placeholder="••••••••"
                    required
                    style={styles.input}
                  />
                </div>
              )}

              {error && (
                <div style={styles.errorBox}>
                  ⚠️ {error}
                </div>
              )}

              <button
                type="submit"
                className="glass-submit"
                disabled={loading}
                style={{
                  ...styles.submitBtn,
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
              >
                {loading
                  ? 'Please wait...'
                  : tab === 'login' ? 'Sign in' : 'Create account'}
              </button>
            </form>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '20px 0' }}>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.15)' }} />
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>or</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.15)' }} />
            </div>

            {/* OAuth placeholder */}
            <button className="glass-oauth" style={styles.oauthBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24" style={{ marginRight: 10 }}>
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
          </div>

          {/* Footer */}
          <p style={{ textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 24, lineHeight: 1.5 }}>
            By continuing you agree to our{' '}
            <a href="#" className="glass-link" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'underline', transition: 'color 0.2s' }}>Terms</a>
            {' '}and{' '}
            <a href="#" className="glass-link" style={{ color: 'rgba(255,255,255,0.65)', textDecoration: 'underline', transition: 'color 0.2s' }}>Privacy Policy</a>.
          </p>
        </div>
      </div>
    </>
  )
}

// ─── Styles ────────────────────────────────────────────────────────────────────

const styles: Record<string, React.CSSProperties> = {
  bg: {
    position: 'fixed',
    inset: 0,
    /* Transitioning from your Dark Mode background to your Primary Purple Accent */
    background: 'linear-gradient(135deg, #0f172a 0%, #3b0764 50%, #aa3bff 100%)',
    zIndex: 0,
    overflow: 'hidden',
  },
  shape: {
    position: 'absolute',
    borderRadius: '40%',
    opacity: 0.15,
    background: '#fff',
  },
  shape1: {
    width: 400,
    height: 400,
    top: '-100px',
    left: '-100px',
    animation: 'float1 8s ease-in-out infinite',
  },
  shape2: {
    width: 300,
    height: 300,
    top: '10%',
    right: '-80px',
    borderRadius: '30%',
    animation: 'float2 10s ease-in-out infinite',
  },
  shape3: {
    width: 250,
    height: 250,
    bottom: '5%',
    left: '10%',
    borderRadius: '50%',
    animation: 'float3 9s ease-in-out infinite',
  },
  shape4: {
    width: 200,
    height: 200,
    bottom: '-60px',
    right: '15%',
    borderRadius: '35%',
    animation: 'float4 7s ease-in-out infinite',
  },
  page: {
    position: 'relative',
    zIndex: 1,
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: {
    width: 56,
    height: 56,
    background: 'rgba(255,255,255,0.15)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.3)',
    borderRadius: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 28,
    margin: '0 auto 16px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  card: {
    background: 'rgba(255,255,255,0.12)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255,255,255,0.25)',
    borderRadius: 24,
    padding: 32,
    boxShadow: '0 12px 40px rgba(0,0,0,0.25)',
  },
  tabBar: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    background: 'rgba(0,0,0,0.2)',
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
  },
  tabBtn: {
    padding: '10px 0',
    border: 'none',
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  label: {
    display: 'block',
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 8,
    fontWeight: 500,
    letterSpacing: '0.02em',
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: 10,
    fontSize: 15,
    color: '#fff',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'all 0.2s',
  },
  errorBox: {
    background: 'rgba(239,68,68,0.2)',
    border: '1px solid rgba(239,68,68,0.4)',
    borderRadius: 10,
    padding: '12px 16px',
    fontSize: 13,
    fontWeight: 500,
    color: '#fee2e2',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  submitBtn: {
    padding: '14px 0',
    background: 'rgba(255,255,255,0.95)',
    color: '#1e3a8a',
    border: 'none',
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 700,
    marginTop: 8,
    transition: 'all 0.2s',
    width: '100%',
  },
  oauthBtn: {
    width: '100%',
    padding: '12px 0',
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 500,
    color: '#fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
  },
}

export default LoginPage