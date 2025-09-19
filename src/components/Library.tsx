import React, { useState } from 'react'
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  Calendar, 
  Tag, 
  Play, 
  Share2, 
  Download, 
  Trash2,
  Plus
} from 'lucide-react'
import { AppView } from './AppShell'
import { useClips } from '../contexts/ClipContext'

interface LibraryProps {
  onNavigate: (view: AppView) => void
}

export function Library({ onNavigate }: LibraryProps) {
  const { clips } = useClips()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'ready' | 'processing' | 'shared'>('all')
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'duration'>('newest')

  const filteredClips = clips.filter(clip => {
    const matchesSearch = clip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         clip.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === 'all' || clip.status === filterStatus
    return matchesSearch && matchesFilter
  }).sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      case 'duration':
        return b.duration - a.duration
      default:
        return 0
    }
  })

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="border-b border-border p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">Clip Library</h1>
            <p className="text-text-secondary">Manage and organize your stream clips</p>
          </div>
          <button className="btn-accent flex items-center space-x-2 w-fit">
            <Plus className="w-4 h-4" />
            <span>Import VOD</span>
          </button>
        </div>

        {/* Filters and Search */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search clips..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>

          {/* Filter by Status */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="input"
          >
            <option value="all">All Clips</option>
            <option value="ready">Ready</option>
            <option value="processing">Processing</option>
            <option value="shared">Shared</option>
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="input"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="duration">Duration</option>
          </select>

          {/* View Mode */}
          <div className="flex border border-border rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Clips Grid/List */}
      <div className="flex-1 p-6 overflow-auto">
        {filteredClips.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mb-4">
              <Play className="w-8 h-8 text-text-secondary" />
            </div>
            <h3 className="text-lg font-medium text-text-primary mb-2">No clips found</h3>
            <p className="text-text-secondary">
              {searchQuery ? 'Try adjusting your search terms' : 'Start by capturing your first clip'}
            </p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 
            'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 
            'space-y-4'
          }>
            {filteredClips.map((clip) => (
              <div key={clip.clipId} className={`card p-4 hover:shadow-lg transition-all ${
                viewMode === 'list' ? 'flex items-center space-x-4' : ''
              }`}>
                {/* Thumbnail */}
                <div className={`relative ${viewMode === 'list' ? 'w-32 h-20' : 'aspect-video'} bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center mb-4 ${viewMode === 'list' ? 'mb-0' : ''}`}>
                  <Play className="w-8 h-8 text-primary" />
                  <div className="absolute bottom-2 right-2 bg-black/75 text-white text-xs px-2 py-1 rounded">
                    {clip.duration}s
                  </div>
                  <div className={`absolute top-2 right-2 px-2 py-1 text-xs rounded ${
                    clip.status === 'ready' ? 'bg-green-500/20 text-green-400' :
                    clip.status === 'processing' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {clip.status}
                  </div>
                </div>

                {/* Content */}
                <div className={`${viewMode === 'list' ? 'flex-1 min-w-0' : ''}`}>
                  <h3 className="font-medium text-text-primary mb-1 truncate">{clip.title}</h3>
                  <p className="text-sm text-text-secondary mb-3 line-clamp-2">{clip.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-text-secondary mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(clip.createdAt).toLocaleDateString()}</span>
                    </div>
                    {clip.tags.length > 0 && (
                      <div className="flex items-center space-x-1">
                        <Tag className="w-3 h-3" />
                        <span>{clip.tags[0]}</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => onNavigate('editor')}
                      className="flex-1 btn-secondary text-sm py-1 flex items-center justify-center space-x-1"
                    >
                      <Play className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                    <button className="p-2 hover:bg-surface rounded transition-colors">
                      <Share2 className="w-4 h-4 text-text-secondary" />
                    </button>
                    <button className="p-2 hover:bg-surface rounded transition-colors">
                      <Download className="w-4 h-4 text-text-secondary" />
                    </button>
                    <button className="p-2 hover:bg-surface rounded transition-colors">
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}