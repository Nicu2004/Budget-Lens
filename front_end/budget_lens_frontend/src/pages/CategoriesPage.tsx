import React, { useState } from 'react'

interface Category {
  id: number
  name: string
  budget: number
  spent: number
  color: string
}

const initialCategories: Category[] = [
  { id: 1, name: 'Housing',       budget: 1000, spent: 900,  color: '#3b82f6' },
  { id: 2, name: 'Groceries',     budget: 350,  spent: 280,  color: '#22c55e' },
  { id: 3, name: 'Transport',     budget: 200,  spent: 140,  color: '#f59e0b' },
  { id: 4, name: 'Subscriptions', budget: 100,  spent: 80,   color: '#8b5cf6' },
  { id: 5, name: 'Health',        budget: 150,  spent: 120,  color: '#ec4899' },
  { id: 6, name: 'Food & dining', budget: 220,  spent: 262,  color: '#ef4444' },
]

const CategoriesPage: React.FC = () => {
  const [categories] = useState<Category[]>(initialCategories)

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      {/* 1. Animation Styles (Injected via Style Tag) */}
      <style>{`
        @keyframes growWidth {
          from { width: 0; }
          to { width: var(--final-width); }
        }
        .category-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .category-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow);
        }
      `}</style>

      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8, color: 'var(--text-h)' }}>Categories</h1>
          <p style={{ color: 'var(--text)', fontSize: 16, margin: 0 }}>Manage your spending categories and budgets.</p>
        </div>
        <button style={{ 
          padding: '12px 24px', 
          background: 'var(--accent)', 
          color: '#fff', 
          border: 'none', 
          borderRadius: 10, 
          fontSize: 14, 
          fontWeight: 600,
          cursor: 'pointer',
          boxShadow: '0 4px 12px var(--accent-bg)'
        }}>
          + Add category
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
        {categories.map((c) => {
          const pct = Math.min(100, Math.round((c.spent / c.budget) * 100))
          const over = c.spent > c.budget
          
          return (
            <div 
              key={c.id} 
              className="category-card"
              style={{ 
                background: 'var(--bg)', 
                border: '1px solid var(--border)', 
                borderRadius: 16, 
                padding: 24,
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Header: Name and Status */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', background: c.color }} />
                  <p style={{ fontWeight: 600, fontSize: 16, color: 'var(--text-h)', margin: 0 }}>{c.name}</p>
                </div>
                {over && (
                  <span style={{ 
                    fontSize: 11, 
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    background: 'var(--danger-soft)', 
                    color: 'var(--danger)', 
                    borderRadius: 6, 
                    padding: '4px 8px' 
                  }}>
                    Over Limit
                  </span>
                )}
              </div>

              {/* Budget Details */}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 12 }}>
                <span style={{ color: 'var(--text)' }}>
                  Spent: <strong style={{ color: over ? 'var(--danger)' : 'var(--text-h)' }}>${c.spent}</strong>
                </span>
                <span style={{ color: 'var(--text-dim)' }}>Goal: ${c.budget}</span>
              </div>

              {/* Progress Bar with Animation */}
              <div style={{ background: 'var(--border)', borderRadius: 99, height: 10, width: '100%', overflow: 'hidden' }}>
                <div style={{ 
                  width: `${pct}%`, 
                  background: over ? 'var(--danger)' : c.color, 
                  borderRadius: 99, 
                  height: '100%',
                  // @ts-ignore (CSS Variable for animation)
                  '--final-width': `${pct}%`,
                  animation: 'growWidth 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards'
                }} />
              </div>

              {/* Percentage Label */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
                <p style={{ fontSize: 12, color: 'var(--text-dim)', margin: 0 }}>
                  {pct}% of budget used
                </p>
                {pct >= 90 && !over && (
                  <p style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600, margin: 0 }}>Almost full</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CategoriesPage