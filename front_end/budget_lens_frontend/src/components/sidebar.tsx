import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import './sidebar.css'

interface NavItem {
  to: string
  icon: string
  label: string
}

const mainNav: NavItem[] = [
  { to: '/',              icon: '🏠', label: 'Dashboard' },
  { to: '/transactions',  icon: '💸', label: 'Transactions' },
  { to: '/analytics',     icon: '📊', label: 'Analytics' },
  { to: '/goals',         icon: '🎯', label: 'Goals' },
]

const insightsNav: NavItem[] = [
  { to: '/recommendations', icon: '🧠', label: 'Recommendations' },
  { to: '/report',          icon: '📄', label: 'Monthly report' },
  { to: '/categories',      icon: '🏷️', label: 'Categories' },
]

interface Props {
  onLogout: () => void
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

const Sidebar: React.FC<Props> = ({ onLogout, theme, toggleTheme }) => {
  const { user } = useAuth()

  return (
    <nav className="sidebar">
      {/* Brand Header */}
      <div className="sidebar__brand">
        <span className="sidebar__brand-name">Budget Lens</span>
        <span className="sidebar__brand-sub">Personal finance tracker</span>
      </div>

    {/* User Profile Card */}
<div className="sidebar__profile">
  <div className="sidebar__avatar">
    {user?.photoUrl ? (
      <img 
        src={user.photoUrl} 
        alt="Profile" 
        style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} 
      />
    ) : (
      user?.name?.slice(0, 2).toUpperCase() ?? 'U'
    )}
  </div>
  <div className="sidebar__profile-info">
    <p className="sidebar__profile-name">{user?.name ?? 'User'}</p>
    <p className="sidebar__profile-email">{user?.email ?? 'No email connected'}</p>
  </div>
</div>

      {/* Scrollable Area (The Slider) */}
      <div className="sidebar__nav">
        
        {/* 1. Main Section */}
        <div className="sidebar__section">
          <p className="sidebar__section-label">Main</p>
          {mainNav.map(({ to, icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `sidebar__item ${isActive ? 'sidebar__item--active' : ''}`
              }
            >
              <span>{icon}</span> {label}
            </NavLink>
          ))}
        </div>

        {/* 2. Insights Section */}
        <div className="sidebar__section">
          <p className="sidebar__section-label">Insights</p>
          {insightsNav.map(({ to, icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `sidebar__item ${isActive ? 'sidebar__item--active' : ''}`
              }
            >
              <span>{icon}</span> {label}
            </NavLink>
          ))}
        </div>

        {/* 3. System Section (Moved inside the scrollable nav) */}
        {/* MarginTop: 'auto' pushes it to the bottom if there is extra space! */}
        <div className="sidebar__section" style={{ marginTop: 'auto', marginBottom: '24px' }}>
          <p className="sidebar__section-label">System</p>
          
          <button className="sidebar__item sidebar__theme-toggle" onClick={toggleTheme}>
            <span>{theme === 'light' ? '🌙' : '☀️'}</span>
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `sidebar__item ${isActive ? 'sidebar__item--active' : ''}`
            }
          >
            <span>👤</span> Profile
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `sidebar__item ${isActive ? 'sidebar__item--active' : ''}`
            }
          >
            <span>⚙️</span> Settings
          </NavLink>

          <button className="sidebar__logout" onClick={onLogout}>
            <span>🚪</span> Logout
          </button>
        </div>

      </div>
    </nav>
  )
}

export default Sidebar