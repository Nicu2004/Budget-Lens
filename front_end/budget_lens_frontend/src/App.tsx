import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/sidebar'
import { useAuth } from './hooks/useAuth'
import DashboardPage       from './pages/DashboardPage'
import TransactionsPage    from './pages/TransactionsPage'
import AnalyticsPage       from './pages/AnalyticsPage'
import GoalsPage           from './pages/GoalsPage'
import RecommendationsPage from './pages/RecommendationsPage'
import MonthlyReportPage   from './pages/MonthlyReportPage'
import CategoriesPage      from './pages/CategoriesPage'
import ProfilePage         from './pages/ProfilePage'
import SettingsPage        from './pages/SettingsPage'
import LoginPage           from './pages/LoginPage'
import AnimatedBackground  from './pages/AnimatedBackground'

const App: React.FC = () => {
  const { isAuthenticated, signOut } = useAuth()
  
  // 1. Initialize theme from localStorage or system preference
  const [theme, setTheme] = useState<'light' | 'dark'>(
    (localStorage.getItem('theme') as 'light' | 'dark') || 'light'
  )

  // 2. Update the data-theme attribute whenever theme changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  if (!isAuthenticated) return <LoginPage />

  return (
    <BrowserRouter>
      {/* 1. Background sits at the very back of the router */}
      <AnimatedBackground />

      {/* 2. App Wrapper: Removed the background property so it's fully transparent! */}
      <div style={{ display: 'flex', minHeight: '100vh', color: 'var(--text-h)' }}>
        
        <Sidebar 
          onLogout={signOut} 
          theme={theme} 
          toggleTheme={toggleTheme} 
        />
        
        {/* Main Content Area */}
        <main style={{ flex: 1, padding: '32px', transition: '0.3s' }}>
          <Routes>
            <Route path="/"                element={<DashboardPage />} />
            <Route path="/transactions"    element={<TransactionsPage />} />
            <Route path="/analytics"       element={<AnalyticsPage />} />
            <Route path="/goals"           element={<GoalsPage />} />
            <Route path="/recommendations" element={<RecommendationsPage />} />
            <Route path="/report"          element={<MonthlyReportPage />} />
            <Route path="/categories"      element={<CategoriesPage />} />
            <Route path="/profile"         element={<ProfilePage />} />
            <Route path="/settings"        element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App