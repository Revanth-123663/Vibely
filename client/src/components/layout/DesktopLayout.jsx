/*
  Vibely - Desktop App Layout
  Unique sidebar + content layout for web browsers
  Different from Instagram - more like a creative workspace
  ========================================================
*/

import React, { useState, useContext, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import api from '../../api'

// ========================================
// ICONS (Unique style - outlined with rounded corners)
// ========================================

const HomeIcon = ({ filled }) => (
  <svg className="w-6 h-6" fill={filled ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
    {filled ? (
      <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    ) : (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    )}
  </svg>
)

const ExploreIcon = ({ filled }) => (
  <svg className="w-6 h-6" fill={filled ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
)

const CreateIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
)

const MessageIcon = ({ filled }) => (
  <svg className="w-6 h-6" fill={filled ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
)

const NotificationIcon = ({ filled }) => (
  <svg className="w-6 h-6" fill={filled ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
)

const ProfileIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
)

const SettingsIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const LogoutIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
)

// ========================================
// MAIN DESKTOP LAYOUT
// ========================================

export function DesktopLayout({ children }) {
  const { user, logout } = useContext(AuthContext)
  const location = useLocation()
  const navigate = useNavigate()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [suggestedUsers, setSuggestedUsers] = useState([])

  // Pages where right sidebar should be visible
  const showRightSidebar = ['/', '/dashboard', '/explore'].includes(location.pathname)

  // Fetch real users from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get('/users')
        // Filter out current user and take up to 5 suggestions
        const others = (res.data || []).filter(u => u.id !== user?.id && u._id !== user?.id)
        setSuggestedUsers(others.slice(0, 5))
      } catch (err) {
        console.error('Failed to fetch users:', err)
      }
    }
    fetchUsers()
  }, [user])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navItems = [
    { path: '/dashboard', label: 'Home', icon: HomeIcon },
    { path: '/explore', label: 'Discover', icon: ExploreIcon },
    { path: '/messages', label: 'Messages', icon: MessageIcon, badge: 3 },
    { path: '/notifications', label: 'Activity', icon: NotificationIcon, badge: 5 },
  ]

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 flex">
      {/* Left Sidebar - Unique vertical design */}
      <aside className={`fixed left-0 top-0 h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col transition-all duration-300 z-50 ${isCollapsed ? 'w-20' : 'w-64'}`}>
        {/* Logo */}
        <div className="p-6 border-b border-gray-100 dark:border-gray-800">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-lg font-bold">V</span>
            </div>
            {!isCollapsed && (
              <span className="text-xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                Vibely
              </span>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            const Icon = item.icon
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group relative ${
                  isActive 
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <Icon filled={isActive} />
                {!isCollapsed && <span className="font-medium">{item.label}</span>}
                {item.badge && (
                  <span className={`${isCollapsed ? 'absolute -top-1 -right-1' : 'ml-auto'} px-2 py-0.5 text-xs font-semibold bg-primary-500 text-white rounded-full`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}

          {/* Create Button - Unique centered design */}
          <Link
            to="/create"
            className="flex items-center gap-4 px-4 py-3 mt-4 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 text-white transition-all duration-200 hover:shadow-lg hover:shadow-primary-500/30"
          >
            <CreateIcon />
            {!isCollapsed && <span className="font-semibold">Create Post</span>}
          </Link>
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-800 space-y-2">
          <Link
            to="/profile"
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
              location.pathname === '/profile'
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            <img
              src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.firstName || 'U'}&background=8b5cf6&color=fff`}
              alt={user?.firstName}
              className="w-6 h-6 rounded-full object-cover"
            />
            {!isCollapsed && <span className="font-medium">Profile</span>}
          </Link>

          <Link
            to="/settings"
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
              location.pathname === '/settings'
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            <SettingsIcon />
            {!isCollapsed && <span className="font-medium">Settings</span>}
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all duration-200"
          >
            <LogoutIcon />
            {!isCollapsed && <span className="font-medium">Logout</span>}
          </button>
        </div>

        {/* Collapse Toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 hover:text-gray-600 shadow-sm"
        >
          <svg className={`w-4 h-4 transition-transform ${isCollapsed ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </aside>

      {/* Main Content Area */}
      <main className={`flex-1 transition-all duration-300 ${isCollapsed ? 'ml-20' : 'ml-64'}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-40 h-16 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white capitalize">
              {location.pathname.replace('/', '') || 'Dashboard'}
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search posts, people, tags..."
                className="w-full pl-12 pr-4 py-2.5 bg-gray-100 dark:bg-gray-800 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              />
              <ExploreIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* User Quick Actions */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <NotificationIcon />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full" />
            </button>
            <Link to="/profile" className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <img
                src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.firstName || 'U'}&background=8b5cf6&color=fff`}
                alt={user?.firstName}
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="font-medium text-gray-700 dark:text-gray-300 hidden lg:block">
                {user?.firstName}
              </span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <div className={`p-8 ${showRightSidebar ? 'xl:mr-80' : ''}`}>
          {children}
        </div>
      </main>

      {/* Right Sidebar - Suggestions & Trends (only on dashboard/explore) */}
      {showRightSidebar && (
      <aside className="hidden xl:block w-80 fixed right-0 top-0 h-full p-6 overflow-y-auto">
        <div className="sticky top-6 space-y-6">
          {/* Suggested Users */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-200 dark:border-gray-800">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Suggested for you</h3>
            <div className="space-y-4">
              {suggestedUsers.length > 0 ? suggestedUsers.map((suggestedUser) => (
                <Link key={suggestedUser.id || suggestedUser._id} to={`/users/${suggestedUser.id || suggestedUser._id}`} className="flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 -mx-2 px-2 py-1 rounded-lg transition-colors">
                  <img
                    src={suggestedUser.avatar || `https://ui-avatars.com/api/?name=${suggestedUser.firstName || 'U'}&background=8b5cf6&color=fff`}
                    alt={suggestedUser.firstName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 dark:text-white text-sm truncate">
                      {suggestedUser.firstName} {suggestedUser.lastName}
                    </p>
                    <p className="text-xs text-gray-500 truncate">@{suggestedUser.email?.split('@')[0]}</p>
                  </div>
                  <button 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                    className="text-sm font-semibold text-primary-500 hover:text-primary-600"
                  >
                    Follow
                  </button>
                </Link>
              )) : (
                <p className="text-sm text-gray-500">No suggestions yet. Invite friends to join!</p>
              )}
            </div>
          </div>

          {/* Trending Topics */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-200 dark:border-gray-800">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Trending Now</h3>
            <div className="space-y-3">
              {['#creativity', '#webdesign', '#photography', '#travel'].map((tag) => (
                <Link
                  key={tag}
                  to={`/explore?tag=${tag}`}
                  className="block px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <span className="font-medium">{tag}</span>
                  <p className="text-xs text-gray-500">2.5k posts</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="text-xs text-gray-400 space-y-1">
            <p>© 2026 Vibely. All rights reserved.</p>
            <div className="flex flex-wrap gap-2">
              <a href="#" className="hover:text-gray-600">About</a>
              <a href="#" className="hover:text-gray-600">Help</a>
              <a href="#" className="hover:text-gray-600">Privacy</a>
              <a href="#" className="hover:text-gray-600">Terms</a>
            </div>
          </div>
        </div>
      </aside>
      )}
    </div>
  )
}

export default DesktopLayout
