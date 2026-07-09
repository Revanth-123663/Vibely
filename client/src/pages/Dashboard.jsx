/*
  Vibely - Dashboard Page
  Desktop-first feed layout with unique card design
  =================================================
*/

import React, { useState, useEffect, useCallback, useContext } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import { AuthContext } from '../context/AuthContext'
import { samplePosts, sampleStories } from '../mock/sampleData'

// Helper to get full media URL (handles local uploads)
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'
const getMediaUrl = (url) => {
  if (!url) return null
  // If it's a relative upload path, prefix with API base
  if (url.startsWith('/uploads/')) {
    return `${API_BASE.replace('/api', '')}${url}`
  }
  return url
}

// ========================================
// POST CARD - Unique horizontal card design
// ========================================

function PostCard({ post, onCommentAdded }) {
  const { user } = useContext(AuthContext)
  const [liked, setLiked] = useState(post.likes?.includes(user?.id) || post.likes?.includes(user?._id))
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0)
  const [saved, setSaved] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [comment, setComment] = useState('')
  const [comments, setComments] = useState(post.comments || [])
  const [submitting, setSubmitting] = useState(false)

  const handleLike = async () => {
    try {
      await api.post(`/posts/${post.id || post._id}/like`)
      setLiked(!liked)
      setLikesCount(prev => liked ? prev - 1 : prev + 1)
    } catch (err) {
      console.error('Failed to like post:', err)
      // Optimistic update anyway for better UX
      setLiked(!liked)
      setLikesCount(prev => liked ? prev - 1 : prev + 1)
    }
  }

  const handleComment = async () => {
    if (!comment.trim() || submitting) return
    
    setSubmitting(true)
    try {
      const res = await api.post(`/posts/${post.id || post._id}/comment`, { text: comment })
      // Add new comment to local state
      const newComment = {
        id: Date.now(),
        author: { id: user?.id, firstName: user?.firstName, avatar: user?.avatar },
        text: comment,
        createdAt: new Date().toISOString()
      }
      setComments(prev => [...prev, newComment])
      setComment('')
      if (onCommentAdded) onCommentAdded()
    } catch (err) {
      console.error('Failed to add comment:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleComment()
    }
  }

  return (
    <article className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <Link to={`/users/${post.author?.id || post.author?._id}`} className="flex items-center gap-3">
          <img
            src={getMediaUrl(post.author?.avatar) || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.author?.firstName || 'U')}&background=8b5cf6&color=fff`}
            alt={post.author?.firstName}
            className="w-11 h-11 rounded-full object-cover ring-2 ring-primary-100 dark:ring-primary-900"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900 dark:text-white">
                {post.author?.firstName} {post.author?.lastName}
              </span>
              {post.author?.verified && (
                <svg className="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <span className="text-sm text-gray-500">
              {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          </div>
        </Link>
        <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      {post.content && (
        <div className="px-4 pb-3">
          <p className="text-gray-800 dark:text-gray-200 leading-relaxed">{post.content}</p>
        </div>
      )}

      {/* Media */}
      {post.media && (
        <div className="relative">
          <img
            src={getMediaUrl(post.media)}
            alt="Post"
            className="w-full max-h-[500px] object-cover"
            onDoubleClick={handleLike}
          />
        </div>
      )}

      {/* Actions */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                liked 
                  ? 'bg-red-50 dark:bg-red-900/20 text-red-500' 
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}
            >
              <svg className="w-5 h-5" fill={liked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="font-medium">{likesCount}</span>
            </button>
            <button 
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="font-medium">{comments.length}</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              <span className="font-medium">Share</span>
            </button>
          </div>
          <button 
            onClick={() => setSaved(!saved)}
            className={`p-2 rounded-xl transition-all ${
              saved 
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-500' 
                : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400'
            }`}
          >
            <svg className="w-5 h-5" fill={saved ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="pt-3 border-t border-gray-100 dark:border-gray-800 space-y-3">
            {comments.length === 0 ? (
              <p className="text-center text-gray-500 text-sm py-2">No comments yet. Be the first!</p>
            ) : (
              comments.slice(-5).map((c, i) => (
                <div key={c.id || i} className="flex gap-3">
                  <img src={getMediaUrl(c.author?.avatar) || `https://ui-avatars.com/api/?name=${c.author?.firstName || 'U'}&background=8b5cf6&color=fff`} alt="" className="w-8 h-8 rounded-full object-cover" />
                  <div className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-xl px-3 py-2">
                    <span className="font-medium text-sm text-gray-900 dark:text-white">{c.author?.firstName || 'User'}</span>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{c.text}</p>
                  </div>
                </div>
              ))
            )}
            <div className="flex gap-3">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Write a comment..."
                className="flex-1 px-4 py-2 bg-gray-50 dark:bg-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm text-gray-900 dark:text-white"
                disabled={submitting}
              />
              <button 
                onClick={handleComment}
                disabled={submitting || !comment.trim()}
                className="px-4 py-2 bg-primary-500 text-white rounded-xl font-medium text-sm hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? '...' : 'Post'}
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

// ========================================
// STORIES ROW - Horizontal scroll
// ========================================

function StoriesRow({ stories }) {
  const { user } = useContext(AuthContext)
  
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
        {/* Add Story */}
        <div className="flex-shrink-0 flex flex-col items-center gap-2">
          <div className="relative w-16 h-16">
            <img
              src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.firstName || 'U'}&background=8b5cf6&color=fff`}
              alt="Your story"
              className="w-full h-full rounded-full object-cover"
            />
            <button className="absolute bottom-0 right-0 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center text-white border-2 border-white dark:border-gray-900">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Your story</span>
        </div>

        {/* Stories */}
        {stories.map((story) => (
          <button key={story.id} className="flex-shrink-0 flex flex-col items-center gap-2">
            <div className={`w-16 h-16 rounded-full p-0.5 ${story.hasNew ? 'bg-gradient-to-tr from-primary-500 to-secondary-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
              <img
                src={story.user?.avatar}
                alt={story.user?.name}
                className="w-full h-full rounded-full object-cover border-2 border-white dark:border-gray-900"
              />
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-400 truncate w-16 text-center">{story.user?.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

// ========================================
// QUICK POST COMPOSER
// ========================================

function QuickComposer() {
  const { user } = useContext(AuthContext)
  
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
      <div className="flex items-center gap-4">
        <img
          src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.firstName || 'U'}&background=8b5cf6&color=fff`}
          alt={user?.firstName}
          className="w-11 h-11 rounded-full object-cover"
        />
        <Link
          to="/create"
          className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-left"
        >
          What's on your mind, {user?.firstName}?
        </Link>
      </div>
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
        <Link
          to="/create"
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
        >
          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="font-medium text-sm">Photo</span>
        </Link>
        <Link
          to="/create"
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
        >
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <span className="font-medium text-sm">Video</span>
        </Link>
        <Link
          to="/create"
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
        >
          <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium text-sm">Feeling</span>
        </Link>
      </div>
    </div>
  )
}

// ========================================
// MAIN DASHBOARD COMPONENT
// ========================================

export default function Dashboard() {
  const [posts, setPosts] = useState([])
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const res = await api.getWithFallback('/posts/feed', samplePosts)
      setPosts(res.data)
      setStories(sampleStories)
    } catch (err) {
      console.error(err)
      setPosts(samplePosts)
      setStories(sampleStories)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    const handlePostCreated = () => fetchData()
    window.addEventListener('post-created', handlePostCreated)
    return () => window.removeEventListener('post-created', handlePostCreated)
  }, [fetchData])

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 animate-pulse">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full bg-gray-200 dark:bg-gray-700" />
              <div className="space-y-2">
                <div className="w-32 h-4 bg-gray-200 dark:bg-gray-700 rounded" />
                <div className="w-20 h-3 bg-gray-200 dark:bg-gray-700 rounded" />
              </div>
            </div>
            <div className="w-full h-64 bg-gray-200 dark:bg-gray-700 rounded-xl" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Stories */}
      <StoriesRow stories={stories} />

      {/* Quick Composer */}
      <QuickComposer />

      {/* Posts Feed */}
      {posts.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No posts yet</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">Be the first to share something with the community!</p>
          <Link to="/create" className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create Post
          </Link>
        </div>
      ) : (
        posts.map((post) => (
          <PostCard key={post.id || post._id} post={post} />
        ))
      )}

      {/* End of Feed */}
      {posts.length > 0 && (
        <div className="text-center py-8">
          <div className="inline-flex items-center gap-2 text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>You're all caught up!</span>
          </div>
        </div>
      )}
    </div>
  )
}
