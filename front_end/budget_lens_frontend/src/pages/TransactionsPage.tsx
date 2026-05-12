import React, { useState } from 'react'

interface Transaction {
  id: number
  name: string
  category: string
  amount: number
  date: string
  type: 'income' | 'expense'
}

const allTransactions: Transaction[] = [
  { id: 1,  name: 'Salary deposit',   category: 'Income',        amount: 3200.00, date: '2025-05-10', type: 'income'  },
  { id: 2,  name: 'Whole Foods',       category: 'Groceries',     amount: -84.20,  date: '2025-05-11', type: 'expense' },
  { id: 3,  name: 'Netflix',           category: 'Subscriptions', amount: -15.99,  date: '2025-05-09', type: 'expense' },
  { id: 4,  name: 'Uber',              category: 'Transport',     amount: -12.40,  date: '2025-05-08', type: 'expense' },
  { id: 5,  name: 'Electric bill',     category: 'Utilities',     amount: -98.00,  date: '2025-05-07', type: 'expense' },
  { id: 6,  name: 'Gym membership',    category: 'Health',        amount: -45.00,  date: '2025-05-06', type: 'expense' },
  { id: 7,  name: 'Amazon',            category: 'Shopping',      amount: -134.99, date: '2025-05-05', type: 'expense' },
  { id: 8,  name: 'Freelance payment', category: 'Income',        amount: 650.00,  date: '2025-05-04', type: 'income'  },
  { id: 9,  name: 'Restaurant',        category: 'Food',          amount: -62.50,  date: '2025-05-03', type: 'expense' },
  { id: 10, name: 'Spotify',           category: 'Subscriptions', amount: -9.99,   date: '2025-05-02', type: 'expense' },
]

const categories = ['All', 'Income', 'Groceries', 'Subscriptions', 'Transport', 'Utilities', 'Health', 'Shopping', 'Food']

const TransactionsPage: React.FC = () => {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [type, setType] = useState<'all' | 'income' | 'expense'>('all')

  const filtered = allTransactions.filter((tx) => {
    const matchSearch = tx.name.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === 'All' || tx.category === category
    const matchType = type === 'all' || tx.type === type
    return matchSearch && matchCategory && matchType
  })

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <header style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8, color: 'var(--text-h)' }}>Transactions</h1>
        <p style={{ color: 'var(--text)', fontSize: 16 }}>All your income and expenses in one place.</p>
      </header>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ 
            padding: '12px 16px', 
            background: 'var(--bg)', 
            border: '1px solid var(--border)', 
            borderRadius: 10, 
            fontSize: 14, 
            width: 280,
            color: 'var(--text-h)',
            outline: 'none'
          }}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ 
            padding: '12px 16px', 
            background: 'var(--bg)', 
            border: '1px solid var(--border)', 
            borderRadius: 10, 
            fontSize: 14,
            color: 'var(--text-h)',
            cursor: 'pointer'
          }}
        >
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as any)}
          style={{ 
            padding: '12px 16px', 
            background: 'var(--bg)', 
            border: '1px solid var(--border)', 
            borderRadius: 10, 
            fontSize: 14,
            color: 'var(--text-h)',
            cursor: 'pointer'
          }}
        >
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Table Container */}
      <div style={{ 
        background: 'var(--bg)', 
        border: '1px solid var(--border)', 
        borderRadius: 16, 
        overflow: 'hidden',
        boxShadow: 'var(--shadow)' 
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ background: 'var(--code-bg)', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: 600, color: 'var(--text-dim)', textTransform: 'uppercase', fontSize: 12, letterSpacing: '0.05em' }}>Name</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: 600, color: 'var(--text-dim)', textTransform: 'uppercase', fontSize: 12, letterSpacing: '0.05em' }}>Category</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: 600, color: 'var(--text-dim)', textTransform: 'uppercase', fontSize: 12, letterSpacing: '0.05em' }}>Date</th>
              <th style={{ padding: '16px', textAlign: 'right', fontWeight: 600, color: 'var(--text-dim)', textTransform: 'uppercase', fontSize: 12, letterSpacing: '0.05em' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ padding: 48, textAlign: 'center', color: 'var(--text-dim)' }}>
                  No transactions found matching your filters.
                </td>
              </tr>
            ) : filtered.map((tx) => (
              <tr 
                key={tx.id} 
                style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--code-bg)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '16px', fontWeight: 500, color: 'var(--text-h)' }}>{tx.name}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ 
                    background: 'var(--accent-bg)', 
                    color: 'var(--accent)',
                    borderRadius: 6, 
                    padding: '4px 10px', 
                    fontSize: 12,
                    fontWeight: 600,
                    display: 'inline-block',
                    lineHeight: '1'
                  }}>
                    {tx.category}
                  </span>
                </td>
                <td style={{ padding: '16px', color: 'var(--text)' }}>{tx.date}</td>
                <td style={{ 
                  padding: '16px', 
                  textAlign: 'right', 
                  fontWeight: 700, 
                  color: tx.amount > 0 ? 'var(--success)' : 'var(--danger)',
                  fontFamily: 'var(--mono)'
                }}>
                  {tx.amount > 0 ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TransactionsPage;