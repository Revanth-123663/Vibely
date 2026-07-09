/*
  Vibely - Notifications Page
  Desktop-optimized activity/notifications page
  ==============================================
*/

import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'
import { Avatar, Button, Skeleton, EmptyState, Tabs } from '../components/ui'
import { 
  HeartIcon, 
  CommentIcon, 
  UserPlusIcon, 
  AtSignIcon,
  CheckIcon,
  BellIcon 
} from '../components/ui/Icons'

// Helper to get full media URL (handles local uploads)
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'
const getMediaUrl = (url) => {
  if (!url) return null
  if (url.startsWith('/uploads/')) {
    return `${API_BASE.replace('/api', '')}${url}`
  }
  return url
}

// ========================================
// NOTIFICATIONS PAGE
// ========================================

export default function Notifications() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('all')
  const [notifications, setNotifications] = useState([])
  const [followRequests, setFollowRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        // Fetch real notifications from API
        const res = await api.get('/notifications')
        const notifs = (res.data || []).map(n => ({
          ...n,
          // Add message based on type
          message: n.type === 'like' ? 'liked your post' 
            : n.type === 'comment' ? `commented: "${n.comment?.substring(0, 30)}${n.comment?.length > 30 ? '...' : ''}"`
            : n.type === 'activity_like' ? `liked ${n.targetUser?.firstName}'s post`
            : n.type === 'follow' ? 'started following you'
            : n.type === 'mention' ? 'mentioned you in a comment'
            : 'interacted with your post'
        }))
        setNotifications(notifs)
        
        // Fetch users for follow requests (demo - first 2 users)
        const usersRes = await api.get('/users')
        setFollowRequests((usersRes.data || []).slice(0, 2).map(u => ({ ...u, pending: true })))
      } catch (err) {
        console.error('Failed to fetch notifications:', err)
        setNotifications([])
      } finally {
        setLoading(false)
      }
    }

    loadNotifications()
  }, [])

  const handleAcceptFollow = (userId) => {
    setFollowRequests(prev => prev.filter(r => r.id !== userId))
  }

  const handleDeclineFollow = (userId) => {
    setFollowRequests(prev => prev.filter(r => r.id !== userId))
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const unreadCount = notifications.filter(n => !n.read).length

  // Group notifications by time
  const groupedNotifications = groupByTime(notifications)

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'follows', label: 'Follows' },
    { id: 'mentions', label: 'Mentions' },
  ]

  const filteredNotifications = activeTab === 'all' 
    ? notifications
    : notifications.filter(n => {
        if (activeTab === 'follows') return n.type === 'follow'
        if (activeTab === 'mentions') return n.type === 'mention'
        return true
      })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notifications</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Stay updated with your activity</p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-sm text-primary-500 font-medium hover:text-primary-600"
            >
              Mark all read
            </button>
          )}
        </div>
      </div>

      {/* Notification Card */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
        {/* Tabs */}
        <div className="flex px-4 pt-4 gap-2 border-b border-gray-100 dark:border-gray-800 pb-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <NotificationsSkeleton />
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {/* Follow Requests */}
            {followRequests.length > 0 && activeTab === 'all' && (
              <Link
                to="/notifications/requests"
                className="flex items-center gap-3 px-4 py-3"
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                    <UserPlusIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-medium">{followRequests.length}</span>
                </div>
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">
                  Follow requests
                </p>
                <p className="text-sm text-gray-500">
                  {followRequests[0]?.firstName} and {followRequests.length - 1} others
                </p>
              </div>
              <div className="flex -space-x-2">
                {followRequests.slice(0, 3).map((req) => (
                  <Avatar
                    key={req.id || req._id}
                    src={getMediaUrl(req.avatar)}
                    size="sm"
                    className="border-2 border-white dark:border-gray-900"
                  />
                ))}
              </div>
            </Link>
          )}

          {/* Notifications List */}
          {Object.entries(groupedNotifications).map(([timeGroup, items]) => {
            const filtered = items.filter(n => {
              if (activeTab === 'all') return true
              if (activeTab === 'follows') return n.type === 'follow'
              if (activeTab === 'mentions') return n.type === 'mention'
              return true
            })

            if (filtered.length === 0) return null

            return (
              <div key={timeGroup}>
                <div className="px-4 py-2 bg-gray-50 dark:bg-gray-950">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {timeGroup}
                  </h3>
                </div>
                <div className="bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800">
                  {filtered.map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      onAccept={handleAcceptFollow}
                    />
                  ))}
                </div>
              </div>
            )
          })}

          {/* Empty State */}
          {filteredNotifications.length === 0 && (
            <div className="flex items-center justify-center h-[60vh]">
              <EmptyState
                icon={<BellIcon className="w-12 h-12" />}
                title="No activity yet"
                description="When someone interacts with you, you'll see it here"
              />
            </div>
          )}
        </div>
        )}
      </div>
    </div>
  )
}

// ========================================
// NOTIFICATION ITEM
// ========================================

function NotificationItem({ notification, onAccept }) {
  const navigate = useNavigate()
  const [following, setFollowing] = useState(false)

  const getIcon = () => {
    switch (notification.type) {
      case 'like':
        return <HeartIcon className="w-4 h-4 text-red-500" fill="currentColor" />
      case 'comment':
        return <CommentIcon className="w-4 h-4 text-primary-500" />
      case 'follow':
        return <UserPlusIcon className="w-4 h-4 text-primary-500" />
      case 'mention':
        return <AtSignIcon className="w-4 h-4 text-secondary-500" />
      default:
        return null
    }
  }

  const handleFollowBack = () => {
    setFollowing(!following)
  }

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 ${
        !notification.read ? 'bg-primary-50/50 dark:bg-primary-900/10' : ''
      }`}
    >
      {/* Avatar with icon */}
      <div className="relative">
        <Avatar
          src={getMediaUrl(notification.user?.avatar)}
          size="md"
          fallback={notification.user?.firstName?.[0]}
        />
        <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-white dark:bg-gray-900 rounded-full flex items-center justify-center">
          {getIcon()}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-900 dark:text-white">
          <Link
            to={`/users/${notification.user?.id}`}
            className="font-semibold hover:underline"
          >
            {notification.user?.firstName}
          </Link>{' '}
          <span className="text-gray-600 dark:text-gray-400">
            {notification.message}
          </span>
        </p>
        <p className="text-xs text-gray-500 mt-0.5">
          {formatTimeAgo(notification.createdAt)}
        </p>
      </div>

      {/* Action */}
      {notification.type === 'follow' && (
        <Button
          variant={following ? 'secondary' : 'primary'}
          size="sm"
          onClick={handleFollowBack}
        >
          {following ? 'Following' : 'Follow'}
        </Button>
      )}

      {/* Post thumbnail */}
      {notification.post?.media && (
        <Link to={`/post/${notification.post.id}`}>
          <img
            src={getMediaUrl(notification.post.media)}
            alt=""
            className="w-10 h-10 rounded-md object-cover"
          />
        </Link>
      )}
    </div>
  )
}

// ========================================
// HELPERS
// ========================================

function groupByTime(notifications) {
  const now = new Date()
  const groups = {
    Today: [],
    'This Week': [],
    'This Month': [],
    Earlier: [],
  }

  notifications.forEach(n => {
    const date = new Date(n.createdAt)
    const diff = now - date
    const days = diff / (1000 * 60 * 60 * 24)

    if (days < 1) {
      groups.Today.push(n)
    } else if (days < 7) {
      groups['This Week'].push(n)
    } else if (days < 30) {
      groups['This Month'].push(n)
    } else {
      groups.Earlier.push(n)
    }
  })

  // Remove empty groups
  Object.keys(groups).forEach(key => {
    if (groups[key].length === 0) delete groups[key]
  })

  return groups
}

function formatTimeAgo(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const diff = (now - date) / 1000

  if (diff < 60) return 'now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`
  if (diff < 604800) return `${Math.floor(diff / 86400)}d`
  return `${Math.floor(diff / 604800)}w`
}

// ========================================
// SKELETON
// ========================================

function NotificationsSkeleton() {
  return (
    <div className="divide-y divide-gray-100 dark:divide-gray-800">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-gray-900">
          <Skeleton className="w-12 h-12 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="w-3/4 h-4" />
            <Skeleton className="w-1/4 h-3" />
          </div>
          <Skeleton className="w-10 h-10 rounded-md" />
        </div>
      ))}
    </div>
  )
}
