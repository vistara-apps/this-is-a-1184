import React, { useState } from 'react'
import { Zap, Mail, Lock, User } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export function LoginForm() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const { login } = useAuth()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock login - in real app this would call an API
    login({
      userId: '1',
      username: username || 'streamergamer',
      email: email,
      subscriptionTier: 'Pro',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-text-primary">StreamClip Studio</h1>
          <p className="text-text-secondary mt-2">
            Clip, Edit, and Share Your Best Stream Moments
          </p>
        </div>

        {/* Form */}
        <div className="card p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold text-text-primary">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-text-secondary mt-1">
              {isLogin ? 'Sign in to your account' : 'Start clipping your best moments'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Username
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="input pl-10 w-full"
                    placeholder="Enter your username"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input pl-10 w-full"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input pl-10 w-full"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            {isLogin && (
              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="ml-2 text-sm text-text-secondary">Remember me</span>
                </label>
                <button type="button" className="text-sm text-primary hover:text-primary/80">
                  Forgot password?
                </button>
              </div>
            )}

            <button type="submit" className="w-full btn-accent py-3">
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-text-secondary">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="ml-1 text-primary hover:text-primary/80 font-medium"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>

          {/* Demo Notice */}
          <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <p className="text-sm text-primary text-center">
              🎬 Demo Mode - Enter any email/password to explore StreamClip Studio
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center mx-auto mb-2">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <p className="text-sm text-text-secondary">Instant Clipping</p>
          </div>
          <div>
            <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-lg">✂️</span>
            </div>
            <p className="text-sm text-text-secondary">Easy Editing</p>
          </div>
          <div>
            <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-lg">🚀</span>
            </div>
            <p className="text-sm text-text-secondary">Multi-Platform</p>
          </div>
        </div>
      </div>
    </div>
  )
}