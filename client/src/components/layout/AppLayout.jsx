/*
  Vibely - Mobile-First App Layout
  Bottom navigation, header, and main content structure
  Optimized for one-hand mobile usage
  ===============================================
*/

import React, { useState, useContext } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { Avatar, IconButton } from '../ui'
import {
  HomeIcon,
  HomeFilledIcon,
  SearchIcon,
  PlusSquareIcon,
  HeartIcon,
  MessengerIcon,
  MenuIcon,
  ChevronLeftIcon,
} from '../ui/Icons'

// ========================================
// MAIN APP LAYOUT
// ========================================

export function AppLayout({ children, title, showBack = false, showHeader = true, headerRight }) {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      {/* Header */}
      {showHeader && (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 h-14">
          <div className="max-w-screen-md mx-auto h-full px-4 flex items-center justify-between">
            {/* Left */}
            <div className="flex items-center gap-2 min-w-[80px]">
              {showBack ? (
                <button
                  onClick={() => navigate(-1)}
                  className="p-2 -ml-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                >
                  <ChevronLeftIcon className="w-6 h-6" />
                </button>
              ) : (
                <Link to="/dashboard" className="flex items-center gap-2">
                  <span className="text-xl font-bold gradient-text">Vibely</span>
                </Link>
              )}
              {title && showBack && (
                <h1 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                  {title}
                </h1>
              )}
            </div>

            {/* Center - Title (when not showing back) */}
            {title && !showBack && (
              <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                {title}
              </h1>
            )}

            {/* Right */}
            <div className="flex items-center gap-1 min-w-[80px] justify-end">
              {headerRight || (
                <>
                  <IconButton variant="ghost" size="md">
                    <HeartIcon className="w-6 h-6" />
                  </IconButton>
                  <Link to="/messages">
                    <IconButton variant="ghost" size="md" badge={3}>
                      <MessengerIcon className="w-6 h-6" />
                    </IconButton>
                  </Link>
                </>
              )}
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className={`flex-1 ${showHeader ? 'pt-14' : ''} pb-16`}>
        <div className="max-w-screen-md mx-auto">
          {children}
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}

// ========================================
// BOTTOM NAVIGATION
// ========================================

export function BottomNav() {
  const { user } = useContext(AuthContext)
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { 
      path: '/dashboard', 
      icon: HomeIcon, 
      activeIcon: HomeFilledIcon, 
      label: 'Home' 
    },
    { 
      path: '/explore', 
      icon: SearchIcon, 
      activeIcon: SearchIcon, 
      label: 'Explore' 
    },
    { 
      path: '/create', 
      icon: PlusSquareIcon, 
      activeIcon: PlusSquareIcon, 
      label: 'Create',
      isCreate: true 
    },
    { 
      path: '/notifications', 
      icon: HeartIcon, 
      activeIcon: HeartIcon, 
      label: 'Activity' 
    },
    { 
      path: '/profile', 
      icon: null, 
      label: 'Profile',
      isProfile: true 
    },
  ]

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path
        const Icon = isActive && item.activeIcon ? item.activeIcon : item.icon

        if (item.isCreate) {
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-lg shadow-primary-500/30 active:scale-95 transition-transform touch-manipulation"
            >
              <PlusSquareIcon className="w-6 h-6" />
            </button>
          )
        }

        if (item.isProfile) {
          return (
            <Link
              key={item.path}
              to={item.path}
              className="bottom-nav-item"
            >
              <div className={`p-0.5 rounded-full ${isActive ? 'ring-2 ring-gray-900 dark:ring-white' : ''}`}>
                <Avatar 
                  src={user?.avatar} 
                  size="xs" 
                  fallback={user?.firstName?.[0]}
                />
              </div>
            </Link>
          )
        }

        return (
          <Link
            key={item.path}
            to={item.path}
            className={`bottom-nav-item ${isActive ? 'bottom-nav-item-active' : ''}`}
          >
            <Icon className={`w-6 h-6 ${isActive ? 'scale-110' : ''} transition-transform`} />
          </Link>
        )
      })}
    </nav>
  )
}

// ========================================
// DESKTOP SIDEBAR (for larger screens)
// ========================================

export function DesktopSidebar() {
  const { user, logout } = useContext(AuthContext)
  const location = useLocation()

  const navItems = [
    { path: '/dashboard', icon: HomeIcon, activeIcon: HomeFilledIcon, label: 'Home' },
    { path: '/explore', icon: SearchIcon, label: 'Search' },
    { path: '/create', icon: PlusSquareIcon, label: 'Create' },
    { path: '/notifications', icon: HeartIcon, label: 'Notifications' },
    { path: '/messages', icon: MessengerIcon, label: 'Messages' },
    { path: '/profile', icon: null, label: 'Profile', isProfile: true },
  ]

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 xl:w-72 flex-col border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
      {/* Logo */}
      <Link to="/dashboard" className="flex items-center gap-3 px-3 py-4 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
          <span className="text-white text-xl font-bold">V</span>
        </div>
        <span className="text-2xl font-bold text-gray-900 dark:text-white">Vibely</span>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = isActive && item.activeIcon ? item.activeIcon : item.icon

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
            >
              {item.isProfile ? (
                <Avatar src={user?.avatar} size="sm" fallback={user?.firstName?.[0]} />
              ) : (
                <Icon className="w-6 h-6" />
              )}
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* User Menu */}
      <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-800">
        <button 
          onClick={logout}
          className="nav-item w-full text-left"
        >
          <MenuIcon className="w-6 h-6" />
          <span>More</span>
        </button>
      </div>
    </aside>
  )
}

// ========================================
// SIMPLE HEADER (for pages without bottom nav)
// ========================================

export function SimpleHeader({ title, showBack = true, onBack, right }) {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 h-14">
      <div className="max-w-screen-md mx-auto h-full px-4 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-2 min-w-[60px]">
          {showBack && (
            <button
              onClick={onBack || (() => navigate(-1))}
              className="p-2 -ml-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <ChevronLeftIcon className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Center */}
        <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
          {title}
        </h1>

        {/* Right */}
        <div className="min-w-[60px] flex justify-end">
          {right}
        </div>
      </div>
    </header>
  )
}

export default AppLayout
