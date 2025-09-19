import React from 'react'
import { 
  Scissors, 
  Upload, 
  TrendingUp, 
  Clock,
  Play,
  Share2,
  Star
} from 'lucide-react'
import { AppView } from './AppShell'
import { useClips } from '../contexts/ClipContext'

interface DashboardProps {
  onNavigate: (view: AppView) => void
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { clips, recentClips } = useClips()

  const stats = [
    { label: 'Total Clips', value: clips.length, icon: Scissors, color: 'text-accent' },
    { label: 'This Month', value: clips.filter(c => new Date(c.createdAt).getMonth() === new Date().getMonth()).length, icon: TrendingUp, color: 'text-primary' },
    { label: 'Shared', value: clips.filter(c => c.status === 'shared').length, icon: Share2, color: 'text-green-400' },
    { label: 'Processing', value: clips.filter(c => c.status === 'processing').length, icon: Clock, color: 'text-yellow-400' },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary">Manage your stream clips and highlights</p>
        </div>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          <button className="btn-accent flex items-center justify-center space-x-2">
            <Scissors className="w-4 h-4" />
            <span>New Clip</span>
          </button>
          <button 
            onClick={() => onNavigate('library')}
            className="btn-secondary flex items-center justify-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Import VOD</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
              </div>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Clips */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text-primary">Recent Clips</h2>
              <button 
                onClick={() => onNavigate('library')}
                className="text-primary hover:text-primary/80 text-sm font-medium"
              >
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentClips.slice(0, 5).map((clip) => (
                <div key={clip.clipId} className="flex items-center space-x-4 p-3 hover:bg-surface rounded-lg transition-colors">
                  <div className="relative">
                    <div className="w-16 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-md flex items-center justify-center">
                      <Play className="w-6 h-6 text-primary" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-background text-xs px-1 rounded border border-border">
                      {clip.duration}s
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-text-primary truncate">{clip.title}</h3>
                    <p className="text-sm text-text-secondary">{new Date(clip.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded ${
                      clip.status === 'ready' ? 'bg-green-500/20 text-green-400' :
                      clip.status === 'processing' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {clip.status}
                    </span>
                    <button 
                      onClick={() => onNavigate('editor')}
                      className="p-2 hover:bg-card-bg rounded-md transition-colors"
                    >
                      <Scissors className="w-4 h-4 text-text-secondary" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions & Tips */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button 
                onClick={() => onNavigate('editor')}
                className="w-full flex items-center space-x-3 p-3 hover:bg-surface rounded-lg transition-colors text-left"
              >
                <Scissors className="w-5 h-5 text-accent" />
                <span className="text-text-primary">Open Editor</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 hover:bg-surface rounded-lg transition-colors text-left">
                <Upload className="w-5 h-5 text-primary" />
                <span className="text-text-primary">Import VOD</span>
              </button>
              <button 
                onClick={() => onNavigate('settings')}
                className="w-full flex items-center space-x-3 p-3 hover:bg-surface rounded-lg transition-colors text-left"
              >
                <Star className="w-5 h-5 text-yellow-400" />
                <span className="text-text-primary">Upgrade Plan</span>
              </button>
            </div>
          </div>

          {/* Pro Tip */}
          <div className="card p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <h3 className="text-lg font-semibold text-text-primary mb-2">💡 Pro Tip</h3>
            <p className="text-sm text-text-secondary">
              Set up hotkeys in your streaming software to capture clips instantly during your stream. 
              Configure them in Settings → Hotkeys.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}