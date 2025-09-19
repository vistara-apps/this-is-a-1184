import React, { createContext, useContext, useState, ReactNode } from 'react'

interface Clip {
  clipId: string
  userId: string
  sourceVODId?: string
  captureTimestamp: string
  duration: number
  title: string
  description: string
  tags: string[]
  status: 'processing' | 'ready' | 'shared'
  storageUrl: string
  thumbnailUrl: string
  createdAt: string
  updatedAt: string
}

interface ClipContextType {
  clips: Clip[]
  recentClips: Clip[]
  addClip: (clip: Clip) => void
  updateClip: (clipId: string, updates: Partial<Clip>) => void
  deleteClip: (clipId: string) => void
}

const ClipContext = createContext<ClipContextType | undefined>(undefined)

// Mock data
const mockClips: Clip[] = [
  {
    clipId: '1',
    userId: '1',
    captureTimestamp: '2024-01-15T14:30:00Z',
    duration: 45,
    title: 'Epic Pentakill Moment',
    description: 'Incredible 1v5 clutch play that won us the game',
    tags: ['gaming', 'highlight', 'pentakill'],
    status: 'ready',
    storageUrl: '/clips/1.mp4',
    thumbnailUrl: '/thumbnails/1.jpg',
    createdAt: '2024-01-15T14:30:00Z',
    updatedAt: '2024-01-15T14:30:00Z'
  },
  {
    clipId: '2',
    userId: '1',
    captureTimestamp: '2024-01-14T20:15:00Z',
    duration: 30,
    title: 'Funny Chat Reaction',
    description: 'Chat went wild when this happened',
    tags: ['funny', 'chat', 'reaction'],
    status: 'shared',
    storageUrl: '/clips/2.mp4',
    thumbnailUrl: '/thumbnails/2.jpg',
    createdAt: '2024-01-14T20:15:00Z',
    updatedAt: '2024-01-14T20:15:00Z'
  },
  {
    clipId: '3',
    userId: '1',
    captureTimestamp: '2024-01-13T16:45:00Z',
    duration: 60,
    title: 'Tutorial Explanation',
    description: 'Clear explanation of advanced technique',
    tags: ['tutorial', 'educational'],
    status: 'processing',
    storageUrl: '/clips/3.mp4',
    thumbnailUrl: '/thumbnails/3.jpg',
    createdAt: '2024-01-13T16:45:00Z',
    updatedAt: '2024-01-13T16:45:00Z'
  },
  {
    clipId: '4',
    userId: '1',
    captureTimestamp: '2024-01-12T19:20:00Z',
    duration: 25,
    title: 'Speedrun PB',
    description: 'New personal best on this level',
    tags: ['speedrun', 'pb', 'achievement'],
    status: 'ready',
    storageUrl: '/clips/4.mp4',
    thumbnailUrl: '/thumbnails/4.jpg',
    createdAt: '2024-01-12T19:20:00Z',
    updatedAt: '2024-01-12T19:20:00Z'
  },
  {
    clipId: '5',
    userId: '1',
    captureTimestamp: '2024-01-11T21:30:00Z',
    duration: 40,
    title: 'Viewer Challenge',
    description: 'Completing impossible challenge from chat',
    tags: ['challenge', 'viewer', 'interactive'],
    status: 'ready',
    storageUrl: '/clips/5.mp4',
    thumbnailUrl: '/thumbnails/5.jpg',
    createdAt: '2024-01-11T21:30:00Z',
    updatedAt: '2024-01-11T21:30:00Z'
  }
]

export function ClipProvider({ children }: { children: ReactNode }) {
  const [clips, setClips] = useState<Clip[]>(mockClips)

  const recentClips = clips
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10)

  const addClip = (clip: Clip) => {
    setClips(prev => [clip, ...prev])
  }

  const updateClip = (clipId: string, updates: Partial<Clip>) => {
    setClips(prev => prev.map(clip => 
      clip.clipId === clipId 
        ? { ...clip, ...updates, updatedAt: new Date().toISOString() }
        : clip
    ))
  }

  const deleteClip = (clipId: string) => {
    setClips(prev => prev.filter(clip => clip.clipId !== clipId))
  }

  return (
    <ClipContext.Provider value={{ 
      clips, 
      recentClips, 
      addClip, 
      updateClip, 
      deleteClip 
    }}>
      {children}
    </ClipContext.Provider>
  )
}

export function useClips() {
  const context = useContext(ClipContext)
  if (context === undefined) {
    throw new Error('useClips must be used within a ClipProvider')
  }
  return context
}