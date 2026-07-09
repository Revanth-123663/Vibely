/*
  Vibely - Settings Page
  Desktop-optimized settings and preferences
  ==========================================
*/

import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { Avatar, Switch, Modal, Button, Toast } from '../components/ui'
import {
  ChevronRightIcon,
  UserIcon,
  BellIcon,
  LockIcon,
  EyeIcon,
  PaletteIcon,
  MoonIcon,
  SunIcon,
  HelpCircleIcon,
  InfoIcon,
  LogOutIcon,
  ShieldIcon,
  HeartIcon,
  BookmarkIcon,
  ClockIcon,
  UsersIcon,
  LinkIcon,
  DownloadIcon,
} from '../components/ui/Icons'

// ========================================
// SETTINGS PAGE
// ========================================

export default function Settings() {
  const navigate = useNavigate()
  const { user, logout } = useContext(AuthContext)
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [toast, setToast] = useState('')
  
  // Settings state
  const [darkMode, setDarkMode] = useState(
    document.documentElement.classList.contains('dark')
  )
  const [pushNotifications, setPushNotifications] = useState(true)
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [privateAccount, setPrivateAccount] = useState(false)
  const [activityStatus, setActivityStatus] = useState(true)
  const [storyReplies, setStoryReplies] = useState('everyone')

  const handleDarkModeToggle = () => {
    const html = document.documentElement
    html.classList.toggle('dark')
    const newMode = html.classList.contains('dark')
    setDarkMode(newMode)
    localStorage.theme = newMode ? 'dark' : 'light'
  }

  const handleLogout = () => {
    logout?.()
    navigate('/login')
  }

  const settingsSections = [
    {
      title: 'Account',
      items: [
        {
          icon: <UserIcon className="w-5 h-5" />,
          label: 'Edit Profile',
          onClick: () => navigate('/profile'),
        },
        {
          icon: <LockIcon className="w-5 h-5" />,
          label: 'Password & Security',
          onClick: () => setToast('Coming soon!'),
        },
        {
          icon: <ShieldIcon className="w-5 h-5" />,
          label: 'Privacy',
          onClick: () => navigate('/settings/privacy'),
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: darkMode ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />,
          label: 'Dark Mode',
          toggle: true,
          value: darkMode,
          onChange: handleDarkModeToggle,
        },
        {
          icon: <BellIcon className="w-5 h-5" />,
          label: 'Push Notifications',
          toggle: true,
          value: pushNotifications,
          onChange: () => setPushNotifications(!pushNotifications),
        },
        {
          icon: <EyeIcon className="w-5 h-5" />,
          label: 'Activity Status',
          toggle: true,
          value: activityStatus,
          onChange: () => setActivityStatus(!activityStatus),
          description: "Show when you're active",
        },
      ],
    },
    {
      title: 'Content & Activity',
      items: [
        {
          icon: <BookmarkIcon className="w-5 h-5" />,
          label: 'Saved',
          onClick: () => navigate('/saved'),
        },
        {
          icon: <HeartIcon className="w-5 h-5" />,
          label: 'Likes',
          onClick: () => navigate('/liked'),
        },
        {
          icon: <ClockIcon className="w-5 h-5" />,
          label: 'Your Activity',
          onClick: () => setToast('Coming soon!'),
        },
        {
          icon: <DownloadIcon className="w-5 h-5" />,
          label: 'Download Your Data',
          onClick: () => setToast('Coming soon!'),
        },
      ],
    },
    {
      title: 'Connections',
      items: [
        {
          icon: <UsersIcon className="w-5 h-5" />,
          label: 'Close Friends',
          onClick: () => setToast('Coming soon!'),
        },
        {
          icon: <LinkIcon className="w-5 h-5" />,
          label: 'Sharing & Integrations',
          onClick: () => setToast('Coming soon!'),
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: <HelpCircleIcon className="w-5 h-5" />,
          label: 'Help Center',
          onClick: () => window.open('https://help.vibely.app', '_blank'),
        },
        {
          icon: <InfoIcon className="w-5 h-5" />,
          label: 'About',
          onClick: () => navigate('/about'),
          detail: 'Version 1.0.0',
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage your account preferences</p>
      </div>

      {/* Profile Quick Access */}
      <div className="bg-white dark:bg-gray-900 rounded-xl px-4 py-4 mb-4 border border-gray-100 dark:border-gray-800">
        <button
          onClick={() => navigate('/profile')}
          className="flex items-center gap-4 w-full"
        >
          <Avatar
            src={user?.avatar}
            size="xl"
            fallback={user?.firstName?.[0] || '?'}
          />
          <div className="flex-1 text-left">
            <h2 className="font-semibold text-gray-900 dark:text-white">
              {user?.firstName} {user?.lastName}
            </h2>
            <p className="text-sm text-gray-500">
              @{user?.email?.split('@')?.[0] || 'user'}
            </p>
          </div>
          <ChevronRightIcon className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {settingsSections.map((section) => (
          <div key={section.title}>
            <h3 className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
              {section.title}
            </h3>
            <div className="bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800">
              {section.items.map((item, index) => (
                <SettingsItem key={index} {...item} />
              ))}
            </div>
          </div>
        ))}

        {/* Logout */}
        <div className="px-4 pt-4">
          <button
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center gap-3 w-full px-4 py-3 bg-white dark:bg-gray-900 rounded-xl text-red-500 font-medium hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
          >
            <LogOutIcon className="w-5 h-5" />
            <span>Log Out</span>
          </button>
        </div>

        {/* Footer */}
        <div className="px-4 py-8 text-center">
          <p className="text-sm text-gray-400">
            Vibely © 2024
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Made with ❤️ for creators
          </p>
        </div>
      </div>

      {/* Logout Modal */}
      <Modal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        size="sm"
      >
        <div className="p-6 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
            <LogOutIcon className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Log Out?
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Are you sure you want to log out of your account?
          </p>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setShowLogoutModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              className="flex-1"
              onClick={handleLogout}
            >
              Log Out
            </Button>
          </div>
        </div>
      </Modal>

      {/* Toast */}
      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  )
}

// ========================================
// SETTINGS ITEM
// ========================================

function SettingsItem({ icon, label, onClick, toggle, value, onChange, description, detail }) {
  if (toggle) {
    return (
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="text-gray-600 dark:text-gray-400">{icon}</span>
          <div>
            <span className="text-gray-900 dark:text-white">{label}</span>
            {description && (
              <p className="text-xs text-gray-500 mt-0.5">{description}</p>
            )}
          </div>
        </div>
        <Switch checked={value} onChange={onChange} />
      </div>
    )
  }

  return (
    <button
      onClick={onClick}
      className="flex items-center justify-between px-4 py-3 w-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
    >
      <div className="flex items-center gap-3">
        <span className="text-gray-600 dark:text-gray-400">{icon}</span>
        <span className="text-gray-900 dark:text-white">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {detail && (
          <span className="text-sm text-gray-400">{detail}</span>
        )}
        <ChevronRightIcon className="w-5 h-5 text-gray-400" />
      </div>
    </button>
  )
}
