import React from 'react'
import { useAuth } from '../hooks/useAuth'

// Data arrays moved inside the file or imported
const metrics = [
  { label: 'Monthly budget', value: '$3,200.00', varColor: 'var(--text-h)' },
  { label: 'Spent so far', value: '$1,847.40', varColor: 'var(--danger)' },
  { label: 'Remaining', value: '$1,352.60', varColor: 'var(--success, #22c55e)' },
  { label: 'Savings this month', value: '$420.00', varColor: 'var(--accent)' },
]

const recentTransactions = [
  { id: 1, name: 'Whole Foods', category: 'Groceries', amount: -84.20, date: 'May 11' },
  { id: 2, name: 'Salary deposit', category: 'Income', amount: 3200.00, date: 'May 10' },
  { id: 3, name: 'Netflix', category: 'Subscriptions', amount: -15.99, date: 'May 9' },
  { id: 4, name: 'Uber', category: 'Transport', amount: -12.40, date: 'May 8' },
  { id: 5, name: 'Electric bill', category: 'Utilities', amount: -98.00, date: 'May 7' },
]

const goals = [
  { label: 'Emergency fund', current: 3200, target: 5000 },
  { label: 'Vacation', current: 870, target: 2000 },
  { label: 'New laptop', current: 450, target: 1200 },
]

const DashboardPage: React.FC = () => {
  const { user } = useAuth()

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <header style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8, color: 'var(--text-h)' }}>
          Dashboard
        </h1>
        <p style={{ color: 'var(--text)', fontSize: 16 }}>
          Welcome back, <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{user?.name ?? 'there'}</span>. Here's your May overview.
        </p>
      </header>

      {/* Metrics Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: 20, 
        marginBottom: 40 
      }}>
        {metrics.map((m) => (
          <div key={m.label} style={{ 
            background: 'var(--code-bg)', 
            border: '1px solid var(--border)', 
            borderRadius: 16, 
            padding: '24px',
            boxShadow: 'var(--shadow)'
          }}>
            <p style={{ fontSize: 14, color: 'var(--text)', marginBottom: 8, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {m.label}
            </p>
            <p style={{ fontSize: 28, fontWeight: 700, color: m.varColor }}>
              {m.value}
            </p>
          </div>
        ))}
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
        gap: 24 
      }}>
        {/* Recent Transactions */}
        <div style={{ 
          background: 'var(--bg)', 
          border: '1px solid var(--border)', 
          borderRadius: 16, 
          padding: 24,
          boxShadow: 'var(--shadow)'
        }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20, color: 'var(--text-h)' }}>
            Recent transactions
          </h2>
          {recentTransactions.map((tx) => (
            <div key={tx.id} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '12px 0', 
              borderBottom: '1px solid var(--border)' 
            }}>
              <div>
                <p style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-h)' }}>{tx.name}</p>
                <p style={{ fontSize: 13, color: 'var(--text)' }}>{tx.category} · {tx.date}</p>
              </div>
              <p style={{ fontSize: 15, fontWeight: 600, color: tx.amount > 0 ? 'var(--success, #22c55e)' : 'var(--danger)' }}>
                {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        {/* Goals snapshot */}
        <div style={{ 
          background: 'var(--bg)', 
          border: '1px solid var(--border)', 
          borderRadius: 16, 
          padding: 24,
          boxShadow: 'var(--shadow)'
        }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 24, color: 'var(--text-h)' }}>
            Goals snapshot
          </h2>
          {goals.map((g) => {
            const pct = Math.round((g.current / g.target) * 100)
            return (
              <div key={g.label} style={{ marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 10 }}>
                  <span style={{ color: 'var(--text-h)', fontWeight: 500 }}>{g.label}</span>
                  <span style={{ color: 'var(--text)' }}>${g.current.toLocaleString()} / ${g.target.toLocaleString()}</span>
                </div>
                <div style={{ background: 'var(--border)', borderRadius: 99, height: 8 }}>
                  <div style={{ 
                    width: `${pct}%`, 
                    background: 'var(--accent)', 
                    borderRadius: 99, 
                    height: 8,
                    transition: 'width 1s ease-in-out' 
                  }} />
                </div>
                <p style={{ fontSize: 12, color: 'var(--text)', marginTop: 8 }}>{pct}% reached</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default DashboardPage