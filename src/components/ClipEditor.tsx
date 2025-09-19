import React, { useState } from 'react'
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Scissors, 
  Type, 
  Image as ImageIcon, 
  Download,
  Share2,
  Save,
  Undo,
  Redo,
  Volume2
} from 'lucide-react'
import { AppView } from './AppShell'
import { useClips } from '../contexts/ClipContext'

interface ClipEditorProps {
  onNavigate: (view: AppView) => void
}

export function ClipEditor({ onNavigate }: ClipEditorProps) {
  const { clips } = useClips()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(45)
  const [duration] = useState(120)
  const [trimStart, setTrimStart] = useState(10)
  const [trimEnd, setTrimEnd] = useState(110)
  const [showShareModal, setShowShareModal] = useState(false)

  const activeClip = clips[0] // Mock active clip

  const platforms = [
    { name: 'Twitch', icon: '🟣', enabled: true },
    { name: 'YouTube', icon: '🔴', enabled: true },
    { name: 'TikTok', icon: '⚫', enabled: false },
    { name: 'Twitter/X', icon: '⚪', enabled: true },
    { name: 'Discord', icon: '🔵', enabled: false },
  ]

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Clip Editor</h1>
            <p className="text-text-secondary">Edit and enhance your stream highlights</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn-secondary flex items-center space-x-2">
              <Undo className="w-4 h-4" />
              <span className="hidden sm:inline">Undo</span>
            </button>
            <button className="btn-secondary flex items-center space-x-2">
              <Redo className="w-4 h-4" />
              <span className="hidden sm:inline">Redo</span>
            </button>
            <button className="btn-secondary flex items-center space-x-2">
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">Save</span>
            </button>
            <button 
              onClick={() => setShowShareModal(true)}
              className="btn-accent flex items-center space-x-2"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Main Editor */}
        <div className="flex-1 flex flex-col">
          {/* Video Preview */}
          <div className="flex-1 bg-card-bg flex items-center justify-center p-4">
            <div className="max-w-4xl w-full">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center relative">
                <div className="text-center">
                  <Play className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-text-primary mb-2">Video Preview</h3>
                  <p className="text-text-secondary">
                    {activeClip ? activeClip.title : 'Select a clip to start editing'}
                  </p>
                </div>
                
                {/* Video Overlay Elements */}
                <div className="absolute top-4 left-4 bg-black/50 px-3 py-1 rounded text-white text-sm">
                  StreamClip Studio
                </div>
                <div className="absolute bottom-4 right-4 bg-black/50 px-3 py-1 rounded text-white text-sm">
                  @YourChannel
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="border-t border-border p-4 bg-surface">
            <div className="space-y-4">
              {/* Playback Controls */}
              <div className="flex items-center justify-center space-x-4">
                <button className="p-2 hover:bg-card-bg rounded-md transition-colors">
                  <SkipBack className="w-5 h-5 text-text-secondary" />
                </button>
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-3 bg-primary hover:bg-primary/90 rounded-full transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 text-white" />
                  ) : (
                    <Play className="w-6 h-6 text-white" />
                  )}
                </button>
                <button className="p-2 hover:bg-card-bg rounded-md transition-colors">
                  <SkipForward className="w-5 h-5 text-text-secondary" />
                </button>
                <div className="flex items-center space-x-2 ml-4">
                  <Volume2 className="w-5 h-5 text-text-secondary" />
                  <div className="w-16 h-2 bg-card-bg rounded-full">
                    <div className="w-3/4 h-full bg-primary rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Timeline Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm text-text-secondary">
                  <span>{Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}</span>
                  <span>{Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}</span>
                </div>
                <div className="relative">
                  <input
                    type="range"
                    min="0"
                    max={duration}
                    value={currentTime}
                    onChange={(e) => setCurrentTime(parseInt(e.target.value))}
                    className="w-full h-2 bg-card-bg rounded-lg appearance-none cursor-pointer slider"
                  />
                  {/* Trim handles */}
                  <div 
                    className="absolute top-0 w-2 h-6 bg-accent rounded cursor-pointer"
                    style={{ left: `${(trimStart / duration) * 100}%`, transform: 'translateX(-50%)' }}
                  ></div>
                  <div 
                    className="absolute top-0 w-2 h-6 bg-accent rounded cursor-pointer"
                    style={{ left: `${(trimEnd / duration) * 100}%`, transform: 'translateX(-50%)' }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <span>Trim: {Math.floor(trimStart / 60)}:{(trimStart % 60).toString().padStart(2, '0')}</span>
                  <span>to {Math.floor(trimEnd / 60)}:{(trimEnd % 60).toString().padStart(2, '0')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tools Panel */}
        <div className="w-full lg:w-80 border-l border-border bg-surface">
          <div className="p-4 space-y-6">
            <h3 className="text-lg font-semibold text-text-primary">Tools & Effects</h3>
            
            {/* Trim Controls */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-text-primary flex items-center space-x-2">
                <Scissors className="w-4 h-4" />
                <span>Trim Clip</span>
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-text-secondary mb-1">Start Time</label>
                  <input 
                    type="number" 
                    value={trimStart}
                    onChange={(e) => setTrimStart(parseInt(e.target.value))}
                    className="input w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-text-secondary mb-1">End Time</label>
                  <input 
                    type="number" 
                    value={trimEnd}
                    onChange={(e) => setTrimEnd(parseInt(e.target.value))}
                    className="input w-full text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Text Overlays */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-text-primary flex items-center space-x-2">
                <Type className="w-4 h-4" />
                <span>Text Overlays</span>
              </h4>
              <div className="space-y-3">
                <button className="w-full btn-secondary text-sm">Add Title Text</button>
                <button className="w-full btn-secondary text-sm">Add Watermark</button>
                <button className="w-full btn-secondary text-sm">Add Call-to-Action</button>
              </div>
            </div>

            {/* Templates */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-text-primary flex items-center space-x-2">
                <ImageIcon className="w-4 h-4" />
                <span>Templates</span>
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {['Gaming', 'Esports', 'IRL', 'Tutorial'].map((template) => (
                  <button key={template} className="aspect-video bg-card-bg rounded border border-border hover:border-primary transition-colors flex items-center justify-center text-xs">
                    {template}
                  </button>
                ))}
              </div>
            </div>

            {/* Export Settings */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-text-primary">Export Settings</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-text-secondary mb-1">Quality</label>
                  <select className="input w-full text-sm">
                    <option>1080p (Recommended)</option>
                    <option>720p</option>
                    <option>480p</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-text-secondary mb-1">Format</label>
                  <select className="input w-full text-sm">
                    <option>MP4</option>
                    <option>WebM</option>
                    <option>GIF</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-border">
              <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export Clip</span>
              </button>
              <button 
                onClick={() => setShowShareModal(true)}
                className="w-full btn-accent flex items-center justify-center space-x-2"
              >
                <Share2 className="w-4 h-4" />
                <span>Share to Platforms</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card-bg border border-border rounded-lg shadow-modal max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-text-primary">Share to Platforms</h3>
              <button 
                onClick={() => setShowShareModal(false)}
                className="text-text-secondary hover:text-text-primary"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              {platforms.map((platform) => (
                <div key={platform.name} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{platform.icon}</span>
                    <span className="text-text-primary">{platform.name}</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      defaultChecked={platform.enabled}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-card-bg peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3">
              <div>
                <label className="block text-sm text-text-secondary mb-2">Caption</label>
                <textarea 
                  className="input w-full resize-none" 
                  rows={3}
                  placeholder="Add a caption for your clip..."
                />
              </div>
              <div className="flex space-x-3">
                <button 
                  onClick={() => setShowShareModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setShowShareModal(false)}
                  className="flex-1 btn-accent"
                >
                  Share Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}