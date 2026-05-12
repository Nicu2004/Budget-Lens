import React, { useState, useEffect } from 'react'

const reports = {
  'May 2025': { income: 3850, expenses: 1847, saved: 2003, topCategory: 'Housing', transactions: 24 },
  'Apr 2025': { income: 3200, expenses: 2250, saved: 950,  topCategory: 'Food',    transactions: 31 },
  'Mar 2025': { income: 3850, expenses: 2400, saved: 1450, topCategory: 'Shopping', transactions: 28 },
}

type Month = keyof typeof reports

const MonthlyReportPage: React.FC = () => {
  const [selected, setSelected] = useState<Month>('May 2025')
  const [isChanging, setIsChanging] = useState(false)
  const r = reports[selected]

  const savingsRatio = Math.round((r.saved / r.income) * 100)

  // Trigger animation state when month changes
  useEffect(() => {
    setIsChanging(true)
    const timer = setTimeout(() => setIsChanging(false), 300)
    return () => clearTimeout(timer)
  }, [selected])

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8, color: 'var(--text-h)' }}>Monthly report</h1>
          <p style={{ color: 'var(--text)', fontSize: 16, margin: 0 }}>Financial review for {selected}.</p>
        </div>
        
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value as Month)}
          style={{ 
            padding: '10px 16px', 
            background: 'var(--bg)',
            color: 'var(--text-h)',
            border: '1px solid var(--border)', 
            borderRadius: 10, 
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
            outline: 'none',
            boxShadow: 'var(--shadow)'
          }}
        >
          {Object.keys(reports).map((m) => <option key={m}>{m}</option>)}
        </select>
      </header>

      {/* Metrics Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: 20, 
        marginBottom: 32,
        opacity: isChanging ? 0.5 : 1,
        transform: isChanging ? 'translateY(8px)' : 'translateY(0)',
        transition: 'all 0.3s ease'
      }}>
        {[
          { label: 'Total income',    value: `$${r.income.toLocaleString()}`,    color: 'var(--success)' },
          { label: 'Total expenses',  value: `$${r.expenses.toLocaleString()}`,  color: 'var(--danger)' },
          { label: 'Net saved',       value: `$${r.saved.toLocaleString()}`,     color: 'var(--accent)' },
          { label: 'Transactions',    value: r.transactions,                      color: 'var(--text-h)' },
        ].map((m) => (
          <div key={m.label} style={{ 
            background: 'var(--code-bg)', 
            border: '1px solid var(--border)', 
            borderRadius: 16, 
            padding: '24px',
            boxShadow: 'var(--shadow)'
          }}>
            <p style={{ fontSize: 13, color: 'var(--text)', marginBottom: 8, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {m.label}
            </p>
            <p style={{ fontSize: 28, fontWeight: 700, color: m.color }}>{m.value}</p>
          </div>
        ))}
      </div>

      {/* Key Takeaways & Animated Ratio */}
      <div style={{ 
        background: 'var(--bg)', 
        border: '1px solid var(--border)', 
        borderRadius: 16, 
        padding: 32,
        boxShadow: 'var(--shadow)',
        display: 'grid',
        gridTemplateColumns: '1.5fr 1fr',
        gap: 40,
        alignItems: 'center'
      }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 20, color: 'var(--text-h)' }}>
            Key takeaways
          </h2>
          <ul style={{ 
            padding: 0, 
            margin: 0, 
            listStyle: 'none', 
            fontSize: 15, 
            color: 'var(--text)', 
            lineHeight: 1.8 
          }}>
            <li style={{ marginBottom: 16, display: 'flex', gap: 12 }}>
              <span style={{ color: 'var(--accent)' }}>•</span>
              <span>You saved <strong>${r.saved.toLocaleString()}</strong> — {savingsRatio}% of your income.</span>
            </li>
            <li style={{ marginBottom: 16, display: 'flex', gap: 12 }}>
              <span style={{ color: 'var(--accent)' }}>•</span>
              <span>Top spending category: <strong style={{ color: 'var(--text-h)' }}>{r.topCategory}</strong>.</span>
            </li>
            <li style={{ display: 'flex', gap: 12 }}>
              <span style={{ color: 'var(--accent)' }}>•</span>
              <span>Expenses were {r.expenses < 2000 ? 'below' : 'above'} your monthly target.</span>
            </li>
          </ul>
        </div>

        {/* Animated Savings Ratio Indicator */}
        <div style={{ 
          background: 'var(--code-bg)',
          padding: '32px',
          borderRadius: 20,
          border: '1px solid var(--border)',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: 8 }}>
            Savings Ratio
          </p>
          <div style={{ 
            fontSize: 48, 
            fontWeight: 800, 
            color: 'var(--accent)', 
            marginBottom: 16,
            // Added a subtle scale animation for the number
            transform: isChanging ? 'scale(0.95)' : 'scale(1)',
            transition: 'transform 0.3s ease'
          }}>
            {savingsRatio}%
          </div>
          
          {/* The Progress Bar Container */}
          <div style={{ 
            height: 12, 
            background: 'var(--border)', 
            borderRadius: 99, 
            width: '100%', 
            overflow: 'hidden' 
          }}>
            <div style={{ 
              height: '100%', 
              width: `${savingsRatio}%`, 
              background: 'var(--accent)', 
              borderRadius: 99,
              /* THE ANIMATION: Uses cubic-bezier for a "smooth-pop" feel */
              transition: 'width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)' 
            }} />
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 12 }}>
            Goal: 25% of income
          </p>
        </div>
      </div>
    </div>
  )
}

export default MonthlyReportPage