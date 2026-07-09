/*
  Vibely - Profile Page (Revamped)
  Desktop-optimized profile with grid view
  =========================================
*/

import React, { useContext, useState, useEffect, useCallback } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import api from '../api'
import { sampleUsers, samplePosts } from '../mock/sampleData'
import { Avatar, Button, Skeleton, Modal, Input, Textarea, Tabs, EmptyState, Toast } from '../components/ui'
import {
  SettingsIcon,
  GridIcon,
  BookmarkIcon,
  UserTagIcon,
  VerifiedIcon,
  LinkIcon,
  ChevronLeftIcon,
  CameraIcon,
  ImageIcon,
} from '../components/ui/Icons'

// ========================================
// PROFILE PAGE
// ========================================

// Helper to get full media URL (handles local uploads)
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'
const getMediaUrl = (url) => {
  if (!url) return null
  if (url.startsWith('/uploads/')) {
    return `${API_BASE.replace('/api', '')}${url}`
  }
  return url
}

// Helper function to format large numbers
const formatNumber = (num) => {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
  return num?.toString() || '0'
}

export default function Profile() {
  const { user: me, setUser } = useContext(AuthContext)
  const navigate = useNavigate()
  const params = useParams()
  const viewingId = params.id

  const isOwn = !viewingId || (me && (viewingId === (me.id || me._id)))
  
  const [profileUser, setProfileUser] = useState(isOwn ? me : null)
  const [loading, setLoading] = useState(!isOwn)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('posts')
  const [showEditModal, setShowEditModal] = useState(false)
  const [isFollowing, setIsFollowing] = useState(false)
  const [toast, setToast] = useState('')

  // Load profile if viewing another user
  useEffect(() => {
    if (isOwn) {
      setProfileUser(me)
      setLoading(false)
      return
    }

    const loadProfile = async () => {
      setError('')
      setLoading(true)
      try {
        // Fetch real user data from API
        const res = await api.get(`/users/${viewingId}`)
        if (res.data) {
          setProfileUser(res.data)
        } else {
          setError('User not found')
        }
      } catch (err) {
        console.error('Failed to load user', err)
        // Try to get user from the users list as fallback
        try {
          const usersRes = await api.get('/users')
          const foundUser = (usersRes.data || []).find(u => 
            u.id === viewingId || u._id === viewingId
          )
          if (foundUser) {
            setProfileUser(foundUser)
          } else if (err.response?.status === 404) {
            setError('User not found')
          } else {
            setError('Failed to load profile')
          }
        } catch (fallbackErr) {
          setError('Failed to load profile')
        }
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [viewingId, isOwn, me])

  const handleFollow = async () => {
    setIsFollowing(!isFollowing)
    setToast(isFollowing ? 'Unfollowed' : 'Following')
    // API call would go here
  }

  const handleMessage = () => {
    navigate(`/messages/${viewingId}`)
  }

  const formatCount = (num) => {
    if (!num) return '0'
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const user = profileUser || me

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Profile</h1>
        <ProfileSkeleton />
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Profile</h1>
        <div className="flex items-center justify-center h-[60vh]">
          <EmptyState
            title="User not found"
            description="This account may have been removed or doesn't exist."
            action={{ label: 'Go Home', onClick: () => navigate('/dashboard') }}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Profile Header Section */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 mb-6 overflow-hidden">
        {/* Cover Image */}
        <div className="h-32 bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500"></div>
        
        {/* Profile Info */}
        <div className="px-6 pb-6">
          <div className="flex items-end gap-4 -mt-12 mb-4">
            <Avatar
              src={getMediaUrl(user.avatar)}
              size="2xl"
              className="border-4 border-white dark:border-gray-900"
              fallback={user.firstName?.[0]}
            />
            <div className="flex-1 flex justify-end gap-2 pb-2">
              {isOwn ? (
                <>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setShowEditModal(true)}
                  >
                    Edit Profile
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('/settings')}
                  >
                    <SettingsIcon className="w-5 h-5" />
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant={isFollowing ? 'secondary' : 'primary'}
                    size="sm"
                    onClick={handleFollow}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </Button>
                  <Button variant="secondary" size="sm" onClick={handleMessage}>
                    Message
                  </Button>
                </>
              )}
            </div>
          </div>
          
          <div className="mb-4">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                {user.firstName} {user.lastName}
              </h1>
              {user.verified && <VerifiedIcon className="w-5 h-5 text-primary-500" />}
            </div>
            <p className="text-gray-500">@{user.email?.split('@')?.[0] || 'user'}</p>
          </div>

          {user.bio && (
            <p className="text-gray-700 dark:text-gray-300 mb-4">{user.bio}</p>
          )}

          {/* Stats */}
          <div className="flex gap-6">
            <div className="text-center">
              <span className="font-bold text-gray-900 dark:text-white">{formatNumber(user.postsCount || 0)}</span>
              <span className="text-gray-500 text-sm ml-1">Posts</span>
            </div>
            <div className="text-center">
              <span className="font-bold text-gray-900 dark:text-white">{formatNumber(user.followers?.length || user.followersCount || 0)}</span>
              <span className="text-gray-500 text-sm ml-1">Followers</span>
            </div>
            <div className="text-center">
              <span className="font-bold text-gray-900 dark:text-white">{formatNumber(user.following?.length || user.followingCount || 0)}</span>
              <span className="text-gray-500 text-sm ml-1">Following</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
        <div className="flex border-b border-gray-100 dark:border-gray-800">
          <button
            onClick={() => setActiveTab('posts')}
            className={`flex-1 py-3 text-center font-medium transition-colors ${
              activeTab === 'posts'
                ? 'text-primary-500 border-b-2 border-primary-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <GridIcon className="w-5 h-5 mx-auto" />
          </button>
          {isOwn && (
            <button
              onClick={() => setActiveTab('saved')}
              className={`flex-1 py-3 text-center font-medium transition-colors ${
                activeTab === 'saved'
                  ? 'text-primary-500 border-b-2 border-primary-500'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <BookmarkIcon className="w-5 h-5 mx-auto" />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-4 min-h-[300px]">
          {activeTab === 'posts' && <PostsGrid userId={user.id || user._id} />}
          {activeTab === 'saved' && (
            <EmptyState
              icon={<BookmarkIcon className="w-10 h-10" />}
              title="No saved posts yet"
              description="Save posts to view them later"
            />
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <EditProfileModal
          user={user}
          onClose={() => setShowEditModal(false)}
          onSave={(updatedUser) => {
            setProfileUser(updatedUser)
            if (isOwn) setUser(updatedUser)
            setShowEditModal(false)
            setToast('Profile updated!')
          }}
        />
      )}

      {/* Toast */}
      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  )
}

// ========================================
// TAB BUTTON
// ========================================

function TabButton({ active, onClick, icon }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center py-3 border-t-2 transition-colors ${
        active
          ? 'border-gray-900 dark:border-white text-gray-900 dark:text-white'
          : 'border-transparent text-gray-400 dark:text-gray-500'
      }`}
    >
      {icon}
    </button>
  )
}

// ========================================
// POSTS GRID
// ========================================

function PostsGrid({ userId }) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedPost, setSelectedPost] = useState(null)

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const res = await api.getWithFallback('/posts/feed', samplePosts)
        const all = res.data || []
        const filtered = all.filter(p => 
          p.author && (
            p.author.id === userId || 
            p.author._id === userId || 
            p.author === userId
          )
        )
        setPosts(filtered)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [userId])

  if (loading) {
    return (
      <div className="grid grid-cols-3 gap-0.5">
        {[...Array(9)].map((_, i) => (
          <Skeleton key={i} className="aspect-square" />
        ))}
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="flex items-center justify-center py-16">
        <EmptyState
          icon={<ImageIcon className="w-10 h-10" />}
          title="No posts yet"
          description="Start sharing to see your posts here"
        />
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-0.5">
        {posts.map((post) => (
          <button
            key={post.id || post._id}
            onClick={() => setSelectedPost(post)}
            className="aspect-square bg-gray-100 dark:bg-gray-800 relative group"
          >
            {post.media ? (
              <img
                src={getMediaUrl(post.media)}
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-2">
                <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-4 text-center">
                  {post.content}
                </p>
              </div>
            )}
            
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
              <span className="text-white font-semibold text-sm">
                ❤️ {post.likes?.length || 0}
              </span>
              <span className="text-white font-semibold text-sm">
                💬 {post.comments?.length || 0}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Post Detail Modal */}
      {selectedPost && (
        <PostDetailModal post={selectedPost} onClose={() => setSelectedPost(null)} />
      )}
    </>
  )
}

// ========================================
// EDIT PROFILE MODAL
// ========================================

function EditProfileModal({ user, onClose, onSave }) {
  const [firstName, setFirstName] = useState(user?.firstName || '')
  const [lastName, setLastName] = useState(user?.lastName || '')
  const [bio, setBio] = useState(user?.bio || '')
  const [website, setWebsite] = useState(user?.website || '')
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar)
  const [saving, setSaving] = useState(false)

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setAvatarFile(file)
    const reader = new FileReader()
    reader.onload = (e) => setAvatarPreview(e.target.result)
    reader.readAsDataURL(file)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      let avatar = user?.avatar
      
      if (avatarFile) {
        try {
          const fd = new FormData()
          fd.append('file', avatarFile)
          const up = await api.post('/uploads', fd, {
            headers: { 'Content-Type': 'multipart/form-data' }
          })
          avatar = up.data.url
        } catch (err) {
          // Use preview URL if upload fails
          avatar = avatarPreview
        }
      }

      const updated = {
        ...user,
        firstName,
        lastName,
        bio,
        website,
        avatar
      }

      // Save to localStorage
      try {
        localStorage.setItem('vibely_user', JSON.stringify(updated))
      } catch (e) {}

      // Notify other components
      window.dispatchEvent(new CustomEvent('user-updated', { detail: updated }))

      onSave(updated)
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal isOpen onClose={onClose} title="Edit Profile" size="md">
      <div className="p-4 space-y-6">
        {/* Avatar */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <Avatar
              src={avatarPreview}
              size="3xl"
              fallback={firstName?.[0] || '?'}
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
              id="avatar-upload"
            />
            <label
              htmlFor="avatar-upload"
              className="absolute bottom-0 right-0 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center cursor-pointer border-2 border-white dark:border-gray-800"
            >
              <CameraIcon className="w-4 h-4 text-white" />
            </label>
          </div>
          <label
            htmlFor="avatar-upload"
            className="mt-2 text-sm text-primary-500 font-medium cursor-pointer"
          >
            Change Photo
          </label>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <Input
            label="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Enter your first name"
          />
          <Input
            label="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Enter your last name"
          />
          <Textarea
            label="Bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell us about yourself"
            rows={3}
            maxLength={150}
          />
          <Input
            label="Website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://yourwebsite.com"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button
            variant="secondary"
            className="flex-1"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            className="flex-1"
            onClick={handleSave}
            loading={saving}
          >
            Save
          </Button>
        </div>
      </div>
    </Modal>
  )
}

// ========================================
// POST DETAIL MODAL
// ========================================

function PostDetailModal({ post, onClose }) {
  const [comment, setComment] = useState('')
  const [comments, setComments] = useState(post.comments || [])
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(post.likes?.length || 0)
  const { user } = useContext(AuthContext)

  const handleLike = async () => {
    try {
      await api.post(`/posts/${post.id || post._id}/like`)
      setLiked(!liked)
      setLikeCount(prev => liked ? prev - 1 : prev + 1)
    } catch (err) {
      console.error('Failed to like post', err)
    }
  }

  const handleAddComment = async () => {
    if (!comment.trim()) return
    try {
      const res = await api.post(`/posts/${post.id || post._id}/comment`, { text: comment })
      if (res.data?.comments) {
        setComments(res.data.comments)
      } else {
        // Optimistic update
        setComments([...comments, { 
          id: Date.now(), 
          text: comment, 
          author: { firstName: user?.firstName || 'You' },
          createdAt: new Date().toISOString()
        }])
      }
      setComment('')
    } catch (err) {
      console.error('Failed to add comment', err)
    }
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <Modal open onClose={onClose} size="xl">
      <div className="flex flex-col md:flex-row max-h-[80vh]">
        {/* Media Section */}
        <div className="flex-1 bg-black flex items-center justify-center min-h-[300px]">
          {post.media ? (
            <img
              src={getMediaUrl(post.media)}
              alt=""
              className="max-w-full max-h-[60vh] object-contain"
            />
          ) : (
            <div className="p-8 text-white text-lg text-center">
              {post.content}
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="w-full md:w-80 flex flex-col bg-white dark:bg-gray-900">
          {/* Author Header */}
          <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
            <Avatar
              src={getMediaUrl(post.author?.avatar)}
              size="sm"
              fallback={post.author?.firstName?.[0]}
            />
            <span className="font-semibold text-gray-900 dark:text-white">
              {post.author?.firstName} {post.author?.lastName}
            </span>
          </div>

          {/* Content & Comments */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Post content if has media */}
            {post.media && post.content && (
              <div className="flex gap-3">
                <Avatar
                  src={getMediaUrl(post.author?.avatar)}
                  size="xs"
                  fallback={post.author?.firstName?.[0]}
                />
                <div>
                  <span className="font-semibold text-gray-900 dark:text-white text-sm">
                    {post.author?.firstName}
                  </span>{' '}
                  <span className="text-gray-700 dark:text-gray-300 text-sm">
                    {post.content}
                  </span>
                </div>
              </div>
            )}

            {/* Comments */}
            {comments.map((c, idx) => (
              <div key={c.id || c._id || idx} className="flex gap-3">
                <Avatar
                  src={getMediaUrl(c.author?.avatar)}
                  size="xs"
                  fallback={c.author?.firstName?.[0] || 'U'}
                />
                <div>
                  <span className="font-semibold text-gray-900 dark:text-white text-sm">
                    {c.author?.firstName || 'User'}
                  </span>{' '}
                  <span className="text-gray-700 dark:text-gray-300 text-sm">
                    {c.text}
                  </span>
                  <p className="text-xs text-gray-400 mt-1">
                    {formatDate(c.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Actions & Add Comment */}
          <div className="border-t border-gray-100 dark:border-gray-800 p-4">
            <div className="flex items-center gap-4 mb-3">
              <button 
                onClick={handleLike}
                className={`text-2xl transition-transform active:scale-125 ${liked ? 'text-red-500' : ''}`}
              >
                {liked ? '❤️' : '🤍'}
              </button>
              <span className="text-gray-700 dark:text-gray-300 font-semibold">
                {likeCount} likes
              </span>
            </div>
            
            <div className="flex gap-2">
              <Input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1"
                onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
              />
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleAddComment}
                disabled={!comment.trim()}
              >
                Post
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}

// ========================================
// PROFILE SKELETON
// ========================================

function ProfileSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="px-4 py-6">
        <div className="flex items-start gap-6">
          <Skeleton className="w-20 h-20 rounded-full flex-shrink-0" />
          <div className="flex-1 grid grid-cols-3 gap-4">
            <div className="text-center">
              <Skeleton className="w-8 h-5 mx-auto mb-1" />
              <Skeleton className="w-10 h-3 mx-auto" />
            </div>
            <div className="text-center">
              <Skeleton className="w-8 h-5 mx-auto mb-1" />
              <Skeleton className="w-10 h-3 mx-auto" />
            </div>
            <div className="text-center">
              <Skeleton className="w-8 h-5 mx-auto mb-1" />
              <Skeleton className="w-10 h-3 mx-auto" />
            </div>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <Skeleton className="w-32 h-4" />
          <Skeleton className="w-full h-3" />
          <Skeleton className="w-2/3 h-3" />
        </div>
        <div className="mt-4 flex gap-2">
          <Skeleton className="flex-1 h-9 rounded-lg" />
          <Skeleton className="flex-1 h-9 rounded-lg" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-0.5 mt-4">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="aspect-square" />
        ))}
      </div>
    </div>
  )
}
