import React, { useState } from 'react'

const monthlyData = [
  { month: 'Jan', income: 3200, expenses: 2100 },
  { month: 'Feb', income: 3200, expenses: 1980 },
  { month: 'Mar', income: 3850, expenses: 2400 },
  { month: 'Apr', income: 3200, expenses: 2250 },
  { month: 'May', income: 3850, expenses: 1847 },
]

const categoryBreakdown = [
  { category: 'Housing',       amount: 900,  pct: 49, color: '#3b82f6' },
  { category: 'Groceries',     amount: 280,  pct: 15, color: '#22c55e' },
  { category: 'Transport',     amount: 140,  pct: 8,  color: '#f59e0b' },
  { category: 'Subscriptions', amount: 80,   pct: 4,  color: '#8b5cf6' },
  { category: 'Health',        amount: 120,  pct: 7,  color: '#ec4899' },
  { category: 'Food',          amount: 200,  pct: 11, color: '#ef4444' },
  { category: 'Other',         amount: 127,  pct: 7,  color: '#9ca3af' },
]

const maxVal = Math.max(...monthlyData.flatMap((d) => [d.income, d.expenses]))

const AnalyticsPage: React.FC = () => {
  const [view, setView] = useState<'both' | 'income' | 'expenses'>('both')
  const tabs = ['both', 'income', 'expenses'] as const
  const activeIndex = tabs.indexOf(view)

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <style>{`
        @keyframes growLine {
          from { width: 0; }
          to { width: var(--line-width); }
        }
        .bar-transition {
          transition: height 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), 
                      opacity 0.3s ease,
                      flex 0.4s ease;
        }
        .category-line {
          animation: growLine 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .tab-button {
          position: relative;
          z-index: 2;
          padding: 8px 24px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          background: transparent;
          transition: color 0.3s ease;
        }
      `}</style>

      <header style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8, color: 'var(--text-h)' }}>Analytics</h1>
        <p style={{ color: 'var(--text)', fontSize: 16 }}>Detailed visual insights into your financial health.</p>
      </header>

      {/* Sliding Tab Switcher */}

<div style={{ 
  display: 'inline-flex', 
  background: 'var(--code-bg)', 
  padding: '4px', // The "gutter"
  borderRadius: '14px', 
  marginBottom: '32px',
  border: '1px solid var(--border)',
  position: 'relative',
  width: 'fit-content' // Keeps the container tight around buttons
}}>
  {/* The Moving Box (Indicator) */}
  <div style={{
    position: 'absolute',
    top: '4px',
    bottom: '4px',
    left: '4px',
    /* 
       Calculation: 
       Width of the box = (100% - total inner gutter) / number of tabs 
    */
    width: `calc((100% - 8px) / ${tabs.length})`,
    background: 'var(--accent)',
    borderRadius: '10px',
    zIndex: 1,
    /* 
       The transform should move by exactly 100% of the button width.
    */
    transform: `translateX(${activeIndex * 100}%)`,
    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 2px 8px var(--accent-bg)'
  }} />

  {tabs.map((v) => (
    <button
      key={v}
      onClick={() => setView(v)}
      className="tab-button"
      style={{ 
        color: view === v ? '#fff' : 'var(--text)',
        /* Ensure all buttons have the exact same width for the math to work */
        minWidth: '100px', 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8px 16px',
        zIndex: 2, // Must be above indicator
        position: 'relative'
      }}
    >
      {v.charAt(0).toUpperCase() + v.slice(1)}
    </button>
  ))}
</div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: 24 }}>
        
        {/* Monthly Overview (Bar Chart) */}
        <div style={{ 
          background: 'var(--bg)', 
          border: '1px solid var(--border)', 
          borderRadius: 20, 
          padding: 24,
          boxShadow: 'var(--shadow)' 
        }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 24, color: 'var(--text-h)' }}>Monthly Overview</h2>
          
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 200, paddingBottom: 20 }}>
            {monthlyData.map((d) => (
              <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'flex-end' }}>
                <div style={{ width: '100%', display: 'flex', gap: 4, alignItems: 'flex-end', justifyContent: 'center', height: '100%' }}>
                  <div 
                    className="bar-transition"
                    style={{ 
                      flex: (view === 'both' || view === 'income') ? 1 : 0, 
                      background: 'var(--success)', 
                      borderRadius: '6px 6px 0 0', 
                      height: (view === 'both' || view === 'income') ? `${(d.income / maxVal) * 100}%` : '0%',
                      opacity: (view === 'both' || view === 'income') ? 1 : 0,
                    }} 
                  />
                  <div 
                    className="bar-transition"
                    style={{ 
                      flex: (view === 'both' || view === 'expenses') ? 1 : 0, 
                      background: 'var(--danger)', 
                      borderRadius: '6px 6px 0 0', 
                      height: (view === 'both' || view === 'expenses') ? `${(d.expenses / maxVal) * 100}%` : '0%',
                      opacity: (view === 'both' || view === 'expenses') ? 1 : 0,
                    }} 
                  />
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-dim)', textAlign: 'center', marginTop: 12 }}>{d.month}</p>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: 12, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text)' }}>
              <div style={{ width: 12, height: 12, background: 'var(--success)', borderRadius: 3 }} /> Income
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text)' }}>
              <div style={{ width: 12, height: 12, background: 'var(--danger)', borderRadius: 3 }} /> Expenses
            </div>
          </div>
        </div>

        {/* Category Breakdown (Animated Lines) */}
        <div style={{ 
          background: 'var(--bg)', 
          border: '1px solid var(--border)', 
          borderRadius: 20, 
          padding: 24,
          boxShadow: 'var(--shadow)' 
        }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 24, color: 'var(--text-h)' }}>Spending by Category</h2>
          {categoryBreakdown.map((c, index) => (
            <div key={c.category} style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 8 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--text-h)', fontWeight: 500 }}>
                  <span style={{ width: 10, height: 10, background: c.color, borderRadius: '50%' }} />
                  {c.category}
                </span>
                <span style={{ color: 'var(--text-dim)', fontWeight: 600 }}>
                  ${c.amount} <span style={{ fontWeight: 400, opacity: 0.7 }}>({c.pct}%)</span>
                </span>
              </div>
              <div style={{ background: 'var(--border)', borderRadius: 99, height: 8, width: '100%', overflow: 'hidden' }}>
                <div 
                  key={`${view}-${index}`} // Re-trigger animation on view change
                  className="category-line"
                  style={{ 
                    height: '100%', 
                    background: c.color, 
                    borderRadius: 99,
                    // @ts-ignore
                    '--line-width': `${c.pct}%`,
                    animationDelay: `${index * 0.1}s` 
                  }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AnalyticsPage