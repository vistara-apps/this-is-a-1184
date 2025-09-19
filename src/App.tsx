import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { AuthProvider } from './contexts/AuthContext'
import { ClipProvider } from './contexts/ClipContext'

function App() {
  return (
    <AuthProvider>
      <ClipProvider>
        <AppShell />
      </ClipProvider>
    </AuthProvider>
  )
}

export default App