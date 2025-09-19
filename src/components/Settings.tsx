import React, { useState } from 'react'
import { 
  User, 
  Key, 
  Bell, 
  Palette, 
  Zap, 
  Shield, 
  Download, 
  Upload,
  Link,
  Star,
  Check
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export function Settings() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'hotkeys', label: 'Hotkeys', icon: Key },
    { id: 'platforms', label: 'Platforms', icon: Link },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'subscription', label: 'Subscription', icon: Star },
    { id: 'security', label: 'Security', icon: Shield },
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileSettings />
      case 'hotkeys':
        return <HotkeySettings />
      case 'platforms':
        return <PlatformSettings />
      case 'notifications':
        return <NotificationSettings />
      case 'subscription':
        return <SubscriptionSettings />
      case 'security':
        return <SecuritySettings />
      default:
        return <ProfileSettings />
    }
  }

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-64 border-r border-border bg-surface p-4">
        <h1 className="text-2xl font-bold text-text-primary mb-6">Settings</h1>
        <nav className="space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-card-bg'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-auto">
        {renderTabContent()}
      </div>
    </div>
  )
}

function ProfileSettings() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-2">Profile Settings</h2>
        <p className="text-text-secondary">Manage your account information</p>
      </div>

      <div className="card p-6 space-y-6">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-white">A</span>
          </div>
          <div>
            <button className="btn-secondary">Change Avatar</button>
            <p className="text-sm text-text-secondary mt-1">JPG, PNG up to 5MB</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Username</label>
            <input type="text" defaultValue="streamergamer" className="input w-full" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Display Name</label>
            <input type="text" defaultValue="Awesome Streamer" className="input w-full" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Email</label>
            <input type="email" defaultValue="streamer@example.com" className="input w-full" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Time Zone</label>
            <select className="input w-full">
              <option>UTC-5 (Eastern Time)</option>
              <option>UTC-8 (Pacific Time)</option>
              <option>UTC+0 (GMT)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">Bio</label>
          <textarea className="input w-full resize-none" rows={3} placeholder="Tell us about yourself..."></textarea>
        </div>

        <div className="flex justify-end">
          <button className="btn-primary">Save Changes</button>
        </div>
      </div>
    </div>
  )
}

function HotkeySettings() {
  const hotkeys = [
    { action: 'Capture 30s clip', key: 'Ctrl+Alt+C', description: 'Captures the last 30 seconds' },
    { action: 'Capture 60s clip', key: 'Ctrl+Alt+V', description: 'Captures the last 60 seconds' },
    { action: 'Start recording', key: 'Ctrl+Alt+R', description: 'Starts a new recording session' },
    { action: 'Quick share', key: 'Ctrl+Alt+S', description: 'Opens share dialog for last clip' },
  ]

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-2">Hotkey Settings</h2>
        <p className="text-text-secondary">Configure keyboard shortcuts for quick actions</p>
      </div>

      <div className="card p-6 space-y-4">
        {hotkeys.map((hotkey, index) => (
          <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <h3 className="font-medium text-text-primary">{hotkey.action}</h3>
              <p className="text-sm text-text-secondary">{hotkey.description}</p>
            </div>
            <div className="flex items-center space-x-3">
              <kbd className="px-3 py-1 bg-surface border border-border rounded text-sm font-mono">
                {hotkey.key}
              </kbd>
              <button className="btn-secondary text-sm">Edit</button>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <h3 className="font-medium text-text-primary mb-4">Integration Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-text-primary">OBS WebSocket</h4>
              <p className="text-sm text-text-secondary">Connect to OBS for real-time capture</p>
            </div>
            <button className="btn-accent">Connect</button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-text-primary">Streamlabs</h4>
              <p className="text-sm text-text-secondary">Integrate with Streamlabs Desktop</p>
            </div>
            <button className="btn-secondary">Connect</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function PlatformSettings() {
  const platforms = [
    { name: 'Twitch', connected: true, icon: '🟣' },
    { name: 'YouTube', connected: true, icon: '🔴' },
    { name: 'TikTok', connected: false, icon: '⚫' },
    { name: 'Twitter/X', connected: true, icon: '⚪' },
    { name: 'Discord', connected: false, icon: '🔵' },
  ]

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-2">Platform Connections</h2>
        <p className="text-text-secondary">Connect your social media accounts for easy sharing</p>
      </div>

      <div className="space-y-4">
        {platforms.map((platform) => (
          <div key={platform.name} className="card p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-2xl">{platform.icon}</span>
                <div>
                  <h3 className="font-medium text-text-primary">{platform.name}</h3>
                  <p className="text-sm text-text-secondary">
                    {platform.connected ? 'Connected' : 'Not connected'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                {platform.connected && (
                  <Check className="w-5 h-5 text-green-400" />
                )}
                <button className={platform.connected ? 'btn-secondary' : 'btn-accent'}>
                  {platform.connected ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            </div>
            
            {platform.connected && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Auto-share new clips</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-card-bg peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Add watermark</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-card-bg peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function NotificationSettings() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-2">Notification Settings</h2>
        <p className="text-text-secondary">Choose what notifications you'd like to receive</p>
      </div>

      <div className="card p-6 space-y-6">
        <div>
          <h3 className="font-medium text-text-primary mb-4">Email Notifications</h3>
          <div className="space-y-4">
            {[
              { label: 'Clip processing complete', description: 'When your clips finish processing' },
              { label: 'Weekly recap', description: 'Summary of your clips and analytics' },
              { label: 'New features', description: 'Updates about new StreamClip features' },
              { label: 'Account security', description: 'Important security notifications' },
            ].map((notification, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <h4 className="text-text-primary">{notification.label}</h4>
                  <p className="text-sm text-text-secondary">{notification.description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={index < 2} className="sr-only peer" />
                  <div className="w-11 h-6 bg-card-bg peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <h3 className="font-medium text-text-primary mb-4">Desktop Notifications</h3>
          <div className="space-y-4">
            {[
              { label: 'Clip ready for editing', description: 'Desktop alert when clips are processed' },
              { label: 'Upload complete', description: 'When clips finish uploading to platforms' },
            ].map((notification, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <h4 className="text-text-primary">{notification.label}</h4>
                  <p className="text-sm text-text-secondary">{notification.description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-card-bg peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function SubscriptionSettings() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      features: ['5 clips per month', 'Basic editing tools', '720p export'],
      current: false,
    },
    {
      name: 'Pro',
      price: '$15',
      features: ['Unlimited clips', 'Advanced editing', '1080p export', 'Team features'],
      current: true,
    },
    {
      name: 'Business',
      price: '$49',
      features: ['Everything in Pro', 'Analytics', 'Priority support', 'Enterprise integrations'],
      current: false,
    },
  ]

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-2">Subscription</h2>
        <p className="text-text-secondary">Manage your subscription and billing</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan.name} className={`card p-6 ${plan.current ? 'border-primary' : ''}`}>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-text-primary">{plan.name}</h3>
              <div className="text-3xl font-bold text-text-primary mt-2">
                {plan.price}
                <span className="text-sm font-normal text-text-secondary">/mo</span>
              </div>
            </div>
            
            <ul className="space-y-3 mt-6">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-text-secondary">{feature}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-6">
              {plan.current ? (
                <button className="w-full btn-primary" disabled>
                  Current Plan
                </button>
              ) : (
                <button className="w-full btn-accent">
                  {plan.name === 'Free' ? 'Downgrade' : 'Upgrade'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <h3 className="font-medium text-text-primary mb-4">Billing Information</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Current period</span>
            <span className="text-text-primary">Jan 1 - Jan 31, 2024</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Next billing date</span>
            <span className="text-text-primary">Feb 1, 2024</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-secondary">Payment method</span>
            <span className="text-text-primary">•••• •••• •••• 1234</span>
          </div>
        </div>
        <div className="flex space-x-3 mt-6">
          <button className="btn-secondary">Update Payment</button>
          <button className="btn-secondary">Download Invoice</button>
        </div>
      </div>
    </div>
  )
}

function SecuritySettings() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-2">Security Settings</h2>
        <p className="text-text-secondary">Keep your account secure</p>
      </div>

      <div className="card p-6 space-y-6">
        <div>
          <h3 className="font-medium text-text-primary mb-4">Password</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Current Password</label>
              <input type="password" className="input w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">New Password</label>
              <input type="password" className="input w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Confirm New Password</label>
              <input type="password" className="input w-full" />
            </div>
            <button className="btn-primary">Update Password</button>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <h3 className="font-medium text-text-primary mb-4">Two-Factor Authentication</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-primary">Secure your account with 2FA</p>
              <p className="text-sm text-text-secondary">Add an extra layer of security to your account</p>
            </div>
            <button className="btn-accent">Enable 2FA</button>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <h3 className="font-medium text-text-primary mb-4">Active Sessions</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div>
                <p className="text-text-primary">Chrome on Windows</p>
                <p className="text-sm text-text-secondary">Current session • New York, NY</p>
              </div>
              <span className="text-green-400 text-sm">Active</span>
            </div>
            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div>
                <p className="text-text-primary">Mobile App</p>
                <p className="text-sm text-text-secondary">2 hours ago • New York, NY</p>
              </div>
              <button className="text-red-400 text-sm">Revoke</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}