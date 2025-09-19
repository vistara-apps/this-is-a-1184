import React from 'react'
import { 
  Home, 
  Scissors, 
  FolderOpen, 
  Settings, 
  Menu,
  Zap,
  Upload,
  Share2
} from 'lucide-react'
import { AppView } from './AppShell'
import { useAuth } from '../contexts/AuthContext'

interface SidebarProps {
  currentView: AppView
  onViewChange: (view: AppView) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

export function Sidebar({ currentView, onViewChange, collapsed, onToggleCollapse }: SidebarProps) {
  const { user, logout } = useAuth()

  const menuItems = [
    { id: 'dashboard' as AppView, icon: Home, label: 'Dashboard' },
    { id: 'editor' as AppView, icon: Scissors, label: 'Editor' },
    { id: 'library' as AppView, icon: FolderOpen, label: 'Library' },
    { id: 'settings' as AppView, icon: Settings, label: 'Settings' },
  ]

  return (
    <div className={`fixed left-0 top-0 h-full bg-surface border-r border-border transition-all duration-250 z-50 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-text-primary">StreamClip</span>
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="p-2 hover:bg-card-bg rounded-md transition-colors"
        >
          <Menu className="w-5 h-5 text-text-secondary" />
        </button>
      </div>

      {/* User Info */}
      {!collapsed && (
        <div className="p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <span className="text-white font-medium">{user?.username.charAt(0).toUpperCase()}</span>
            </div>
            <div>
              <div className="text-sm font-medium text-text-primary">{user?.username}</div>
              <div className="text-xs text-accent">{user?.subscriptionTier} Plan</div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="p-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
              currentView === item.id
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:text-text-primary hover:bg-card-bg'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {!collapsed && <span className="font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Quick Actions */}
      {!collapsed && (
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <div className="space-y-2">
            <button className="w-full btn-accent flex items-center justify-center space-x-2">
              <Scissors className="w-4 h-4" />
              <span>Quick Clip</span>
            </button>
            <button 
              onClick={logout}
              className="w-full text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}