import React, { useState } from 'react'
import { Sidebar } from './Sidebar'
import { Dashboard } from './Dashboard'
import { ClipEditor } from './ClipEditor'
import { Library } from './Library'
import { Settings } from './Settings'
import { useAuth } from '../contexts/AuthContext'
import { LoginForm } from './LoginForm'

export type AppView = 'dashboard' | 'editor' | 'library' | 'settings'

export function AppShell() {
  const [currentView, setCurrentView] = useState<AppView>('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const { user } = useAuth()

  if (!user) {
    return <LoginForm />
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />
      case 'editor':
        return <ClipEditor onNavigate={setCurrentView} />
      case 'library':
        return <Library onNavigate={setCurrentView} />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard onNavigate={setCurrentView} />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar 
        currentView={currentView}
        onViewChange={setCurrentView}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <main className={`flex-1 transition-all duration-250 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
        {renderView()}
      </main>
    </div>
  )
}