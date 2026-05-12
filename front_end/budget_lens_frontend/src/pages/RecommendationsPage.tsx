import React from 'react'

const recommendations = [
  {
    id: 1, icon: '💡', title: 'Reduce subscription spending',
    body: 'You have 4 active subscriptions totalling $71.97/mo. Consider reviewing which ones you actually use.',
    tag: 'Savings', tagColor: 'var(--success)',
  },
  {
    id: 2, icon: '🎯', title: 'Boost your emergency fund',
    body: 'You\'re 64% of the way to your emergency fund goal. Adding $150/mo would get you there by September.',
    tag: 'Goals', tagColor: 'var(--accent)',
  },
  {
    id: 3, icon: '📉', title: 'Food spending is above average',
    body: 'You spent $262 on food & dining this month — 18% above your usual average of $222.',
    tag: 'Spending', tagColor: '#f59e0b', // Amber/Warning
  },
  {
    id: 4, icon: '💰', title: 'You have extra cash this month',
    body: 'You have $1,352 remaining in your budget. Consider allocating some toward your vacation goal.',
    tag: 'Budget', tagColor: 'var(--accent)',
  },
]

const RecommendationsPage: React.FC = () => {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      {/* 1. Global entry animation styles */}
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .recommendation-card {
          animation: slideIn 0.5s ease forwards;
          opacity: 0;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .recommendation-card:hover {
          transform: scale(1.01);
          box-shadow: var(--shadow);
          border-color: var(--accent-border) !important;
        }
      `}</style>

      <header style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8, color: 'var(--text-h)' }}>
          Recommendations
        </h1>
        <p style={{ color: 'var(--text)', fontSize: 16 }}>
          Personalized insights based on your spending habits.
        </p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {recommendations.map((r, index) => (
          <div 
            key={r.id} 
            className="recommendation-card"
            style={{ 
              background: 'var(--bg)', 
              border: '1px solid var(--border)', 
              borderRadius: 16, 
              padding: '24px', 
              display: 'flex', 
              gap: 20, 
              alignItems: 'flex-start',
              animationDelay: `${index * 0.1}s`, // Staggered entry
              boxShadow: 'var(--shadow)'
            }}
          >
            {/* Icon Circle */}
            <div style={{ 
              fontSize: 28, 
              width: 56, 
              height: 56, 
              background: 'var(--code-bg)', 
              borderRadius: 12, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              flexShrink: 0
            }}>
              {r.icon}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <p style={{ fontWeight: 600, fontSize: 18, color: 'var(--text-h)', margin: 0 }}>
                  {r.title}
                </p>
                <span style={{ 
                  fontSize: 11, 
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  background: 'var(--accent-bg)', 
                  color: r.tagColor, 
                  borderRadius: 6, 
                  padding: '4px 10px',
                  border: '1px solid var(--accent-border)'
                }}>
                  {r.tag}
                </span>
              </div>
              <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.6, margin: 0 }}>
                {r.body}
              </p>
            </div>

            {/* Action Button (Optional UI addition) */}
            <button style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text-h)',
              padding: '8px 16px',
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
              alignSelf: 'center',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'var(--code-bg)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
            >
              Take Action
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecommendationsPage