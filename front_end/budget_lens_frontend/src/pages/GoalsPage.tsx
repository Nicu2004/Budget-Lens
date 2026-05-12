import React, { useState } from 'react'

interface Goal {
  id: number
  label: string
  current: number
  target: number
  deadline: string
  color: string
}

const initialGoals: Goal[] = [
  { id: 1, label: 'Emergency fund', current: 3200, target: 5000, deadline: '2025-12-01', color: 'var(--accent)' },
  { id: 2, label: 'Vacation',       current: 870,  target: 2000, deadline: '2025-08-01', color: '#f59e0b' },
  { id: 3, label: 'New laptop',     current: 450,  target: 1200, deadline: '2025-07-01', color: '#8b5cf6' },
]

const GoalsPage: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>(initialGoals)
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ label: '', target: '', deadline: '' })

  const addGoal = () => {
    if (!form.label || !form.target) return
    const newGoal: Goal = {
      id: Date.now(),
      label: form.label,
      current: 0,
      target: parseFloat(form.target),
      deadline: form.deadline,
      color: 'var(--success)',
    }
    setGoals([...goals, newGoal])
    setForm({ label: '', target: '', deadline: '' })
    setAdding(false)
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      {/* 1. Progress Bar Animation */}
      <style>{`
        @keyframes fillUp {
          from { width: 0; }
          to { width: var(--goal-pct); }
        }
        .goal-card {
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .goal-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-border) !important;
        }
      `}</style>

      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8, color: 'var(--text-h)' }}>Goals</h1>
          <p style={{ color: 'var(--text)', fontSize: 16, margin: 0 }}>Track your savings milestones.</p>
        </div>
        <button
          onClick={() => setAdding(!adding)}
          style={{ 
            padding: '12px 24px', 
            background: 'var(--accent)', 
            color: '#fff', 
            border: 'none', 
            borderRadius: 10, 
            fontSize: 14, 
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 12px var(--accent-bg)',
            transition: 'opacity 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.opacity = '0.9'}
          onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
        >
          {adding ? 'Cancel' : '+ New goal'}
        </button>
      </header>

      {/* Add Goal Form */}
      {adding && (
        <div style={{ 
          background: 'var(--bg)', 
          border: '1px solid var(--border)', 
          borderRadius: 16, 
          padding: 24, 
          marginBottom: 32, 
          display: 'flex', 
          gap: 16, 
          flexWrap: 'wrap', 
          alignItems: 'flex-end',
          boxShadow: 'var(--shadow)',
          animation: 'slideIn 0.3s ease' 
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minWidth: 200 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-dim)', textTransform: 'uppercase' }}>Goal name</label>
            <input 
              value={form.label} 
              onChange={(e) => setForm({ ...form, label: e.target.value })} 
              placeholder="e.g. New car" 
              style={{ padding: '12px', background: 'var(--code-bg)', color: 'var(--text-h)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 14, outline: 'none' }} 
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-dim)', textTransform: 'uppercase' }}>Target ($)</label>
            <input 
              type="number" 
              value={form.target} 
              onChange={(e) => setForm({ ...form, target: e.target.value })} 
              placeholder="5000" 
              style={{ padding: '12px', background: 'var(--code-bg)', color: 'var(--text-h)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 14, width: 120, outline: 'none' }} 
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-dim)', textTransform: 'uppercase' }}>Deadline</label>
            <input 
              type="date" 
              value={form.deadline} 
              onChange={(e) => setForm({ ...form, deadline: e.target.value })} 
              style={{ padding: '12px', background: 'var(--code-bg)', color: 'var(--text-h)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 14, outline: 'none' }} 
            />
          </div>
          <button 
            onClick={addGoal} 
            style={{ padding: '12px 24px', background: 'var(--success)', color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}
          >
            Save Goal
          </button>
        </div>
      )}

      {/* Goals Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
        {goals.map((g) => {
          const pct = Math.min(100, Math.round((g.current / g.target) * 100))
          return (
            <div key={g.id} className="goal-card" style={{ 
              background: 'var(--bg)', 
              border: '1px solid var(--border)', 
              borderRadius: 16, 
              padding: 24,
              boxShadow: 'var(--shadow)' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, alignItems: 'flex-start' }}>
                <div>
                  <p style={{ fontWeight: 600, fontSize: 18, color: 'var(--text-h)', margin: 0 }}>{g.label}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 4 }}>Due {g.deadline}</p>
                </div>
                <div style={{ padding: '4px 8px', background: 'var(--code-bg)', borderRadius: 6, fontSize: 12, color: 'var(--text)', fontWeight: 600 }}>
                  {pct}%
                </div>
              </div>

              <p style={{ fontSize: 28, fontWeight: 700, color: g.color, marginBottom: 16 }}>
                ${g.current.toLocaleString()}
                <span style={{ fontSize: 16, color: 'var(--text-dim)', fontWeight: 400 }}> / ${g.target.toLocaleString()}</span>
              </p>

              <div style={{ background: 'var(--border)', borderRadius: 99, height: 10, marginBottom: 12, overflow: 'hidden' }}>
                <div style={{ 
                  width: `${pct}%`, 
                  background: g.color, 
                  borderRadius: 99, 
                  height: '100%',
                  // @ts-ignore
                  '--goal-pct': `${pct}%`,
                  animation: 'fillUp 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards'
                }} />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <p style={{ fontSize: 13, color: 'var(--text)', margin: 0 }}>
                  ${(g.target - g.current).toLocaleString()} remaining
                </p>
                {pct === 100 && (
                  <span style={{ fontSize: 12, color: 'var(--success)', fontWeight: 700 }}>🎉 Completed</span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default GoalsPage