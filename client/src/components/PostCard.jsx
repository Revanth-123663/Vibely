/*
  Vibely - PostCard Component (Revamped)
  Premium Instagram-style post card with animations
  =================================================
*/

import React, { useState, useContext, useRef } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import { AuthContext } from '../context/AuthContext'
import { Avatar, Spinner } from './ui'
import {
  HeartIcon,
  CommentIcon,
  ShareIcon,
  BookmarkIcon,
  MoreHorizontalIcon,
  SendIcon,
  VerifiedIcon,
} from './ui/Icons'

// Helper to get full media URL (handles local uploads)
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'
const getMediaUrl = (url) => {
  if (!url) return null
  if (url.startsWith('/uploads/')) {
    return `${API_BASE.replace('/api', '')}${url}`
  }
  return url
}

// Helper: Format timestamp
const formatTime = (date) => {
  const now = new Date()
  const d = new Date(date)
  const diff = (now - d) / 1000 // seconds

  if (diff < 60) return 'now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`
  if (diff < 604800) return `${Math.floor(diff / 86400)}d`
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

// ========================================
// MAIN POST CARD COMPONENT
// ========================================

export default function PostCard({ post: initialPost, onUpdated, setToast }) {
  const { user } = useContext(AuthContext)
  const [post, setPost] = useState(initialPost)
  const [commentText, setCommentText] = useState('')
  const [showComments, setShowComments] = useState(false)
  const [showOptions, setShowOptions] = useState(false)
  const [isLiking, setIsLiking] = useState(false)
  const [likeAnimation, setLikeAnimation] = useState(false)
  const [saved, setSaved] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isCommenting, setIsCommenting] = useState(false)
  const doubleClickRef = useRef(null)

  const userId = user?.id || user?._id || 
    (localStorage.getItem('vibely_user') && JSON.parse(localStorage.getItem('vibely_user')).id)
  
  const postId = post._id || post.id
  const isLiked = post.likes?.includes(userId)
  const isOwner = post.author && (
    post.author.id === userId || 
    post.author._id === userId || 
    post.author === userId
  )

  // Double-tap to like
  const handleDoubleClick = () => {
    if (!isLiked && !isLiking) {
      toggleLike()
      setLikeAnimation(true)
      setTimeout(() => setLikeAnimation(false), 1000)
    }
  }

  const toggleLike = async () => {
    if (isLiking) return
    setIsLiking(true)

    const likes = post.likes ? [...post.likes] : []
    const has = likes.includes(userId)
    const newLikes = has ? likes.filter(l => l !== userId) : [...likes, userId]
    
    // Optimistic update
    setPost({ ...post, likes: newLikes })
    
    try {
      await api.post(`/posts/${postId}/like`)
    } catch (err) {
      // Rollback
      setPost({ ...post, likes })
      console.error(err)
      setToast?.('Action failed')
    } finally {
      setIsLiking(false)
    }
  }

  const deletePost = async () => {
    if (isDeleting) return
    setIsDeleting(true)
    
    try {
      await api.delete(`/posts/${postId}`)
      setToast?.('Post deleted')
      onUpdated?.()
    } catch (err) {
      console.error(err)
      setToast?.('Delete failed')
    } finally {
      setIsDeleting(false)
      setShowOptions(false)
    }
  }

  const addComment = async (e) => {
    e.preventDefault()
    if (!commentText.trim() || isCommenting) return
    
    setIsCommenting(true)
    const tempComment = {
      id: 'temp-' + Date.now(),
      author: { 
        id: userId, 
        firstName: user?.firstName || 'You',
        lastName: user?.lastName || '',
        avatar: user?.avatar 
      },
      text: commentText,
      createdAt: new Date().toISOString()
    }
    
    const oldComments = post.comments ? [...post.comments] : []
    setPost({ ...post, comments: [...oldComments, tempComment] })
    setCommentText('')
    
    try {
      const res = await api.post(`/posts/${postId}/comment`, { text: tempComment.text })
      const real = res.data
      const updatedComments = (post.comments || []).map(c => 
        c.id === tempComment.id ? real : c
      )
      setPost(p => ({ ...p, comments: updatedComments }))
      onUpdated?.()
    } catch (err) {
      setPost({ ...post, comments: oldComments })
      console.error(err)
      setToast?.('Comment failed')
    } finally {
      setIsCommenting(false)
    }
  }

  const toggleSave = () => {
    setSaved(!saved)
    setToast?.(saved ? 'Removed from saved' : 'Saved')
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Check out this post on Vibely',
          text: post.content?.substring(0, 100),
          url: `${window.location.origin}/post/${postId}`
        })
      } catch (err) {
        // User cancelled
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard?.writeText(`${window.location.origin}/post/${postId}`)
      setToast?.('Link copied!')
    }
  }

  const authorName = post.author?.firstName 
    ? `${post.author.firstName} ${post.author.lastName || ''}`.trim()
    : post.author?.name || 'User'

  const authorUsername = post.author?.email?.split('@')?.[0] || 
    post.author?.username || 
    authorName.toLowerCase().replace(/\s/g, '')

  return (
    <article className="post-card bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3">
        <Link 
          to={isOwner ? '/profile' : `/users/${post.author?.id || post.author?._id}`}
          className="flex items-center gap-3 touch-manipulation"
        >
          <Avatar
            src={getMediaUrl(post.author?.avatar)}
            size="md"
            fallback={authorName[0]}
            showStoryRing={false}
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-sm text-gray-900 dark:text-white">
                {authorName}
              </span>
              {post.author?.verified && (
                <VerifiedIcon className="w-4 h-4 text-primary-500" />
              )}
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {formatTime(post.createdAt)}
            </span>
          </div>
        </Link>

        {/* Options Menu */}
        <div className="relative">
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="p-2 -mr-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <MoreHorizontalIcon className="w-5 h-5" />
          </button>

          {showOptions && (
            <>
              <div 
                className="fixed inset-0 z-40"
                onClick={() => setShowOptions(false)}
              />
              <div className="absolute right-0 top-full mt-1 z-50 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <button 
                  className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
                  onClick={() => { setShowOptions(false) }}
                >
                  Copy link
                </button>
                {isOwner && (
                  <>
                    <hr className="border-gray-100 dark:border-gray-700" />
                    <button 
                      className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-red-500 font-medium"
                      onClick={deletePost}
                      disabled={isDeleting}
                    >
                      {isDeleting ? 'Deleting...' : 'Delete post'}
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </header>

      {/* Content */}
      {post.content && (
        <div className="px-4 pb-3">
          <p className="text-gray-900 dark:text-white text-[15px] leading-relaxed whitespace-pre-wrap">
            {post.content}
          </p>
        </div>
      )}

      {/* Media */}
      {post.media && (
        <div 
          className="relative aspect-square bg-gray-100 dark:bg-gray-800 cursor-pointer select-none"
          onDoubleClick={handleDoubleClick}
        >
          <img 
            src={getMediaUrl(post.media)} 
            alt="Post media" 
            className="w-full h-full object-cover"
            loading="lazy"
          />
          
          {/* Double-tap heart animation */}
          {likeAnimation && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <HeartIcon 
                className="w-24 h-24 text-white drop-shadow-lg animate-heart-beat"
                fill="white"
              />
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Like */}
            <button
              onClick={toggleLike}
              disabled={isLiking}
              className={`post-action group ${isLiked ? 'text-red-500' : 'text-gray-700 dark:text-gray-300'}`}
            >
              <HeartIcon 
                className={`w-6 h-6 transition-transform group-active:scale-125 ${
                  isLiked ? 'fill-current' : ''
                }`}
                fill={isLiked ? 'currentColor' : 'none'}
              />
            </button>

            {/* Comment */}
            <button
              onClick={() => setShowComments(!showComments)}
              className="post-action text-gray-700 dark:text-gray-300"
            >
              <CommentIcon className="w-6 h-6" />
            </button>

            {/* Share */}
            <button
              onClick={handleShare}
              className="post-action text-gray-700 dark:text-gray-300"
            >
              <ShareIcon className="w-6 h-6" />
            </button>
          </div>

          {/* Save */}
          <button
            onClick={toggleSave}
            className={`post-action ${saved ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}
          >
            <BookmarkIcon 
              className="w-6 h-6"
              fill={saved ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        {/* Likes count */}
        {(post.likes?.length || 0) > 0 && (
          <button className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">
            {post.likes.length.toLocaleString()} {post.likes.length === 1 ? 'like' : 'likes'}
          </button>
        )}

        {/* Caption preview (if no separate content) */}
        {!post.content && post.caption && (
          <p className="mt-2 text-sm text-gray-900 dark:text-white">
            <Link to={`/users/${post.author?.id}`} className="font-semibold mr-1">
              {authorName}
            </Link>
            {post.caption}
          </p>
        )}

        {/* View comments link */}
        {(post.comments?.length || 0) > 0 && !showComments && (
          <button
            onClick={() => setShowComments(true)}
            className="mt-1 text-sm text-gray-500 dark:text-gray-400"
          >
            View all {post.comments.length} comment{post.comments.length !== 1 ? 's' : ''}
          </button>
        )}
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="px-4 pb-4 space-y-3 border-t border-gray-100 dark:border-gray-800 pt-3">
          {/* Comments list */}
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {(post.comments || []).map((comment, idx) => (
              <Comment key={comment.id || idx} comment={comment} />
            ))}
            
            {(!post.comments || post.comments.length === 0) && (
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
                No comments yet. Be the first!
              </p>
            )}
          </div>

          {/* Comment form */}
          <form onSubmit={addComment} className="flex items-center gap-3 pt-2">
            <Avatar
              src={user?.avatar}
              size="sm"
              fallback={user?.firstName?.[0] || '?'}
            />
            <div className="flex-1 relative">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment..."
                className="w-full pr-10 py-2 text-sm bg-transparent border-none focus:ring-0 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
              />
              <button
                type="submit"
                disabled={!commentText.trim() || isCommenting}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-primary-500 disabled:text-gray-300 dark:disabled:text-gray-600 disabled:cursor-not-allowed"
              >
                {isCommenting ? (
                  <Spinner size="sm" />
                ) : (
                  <SendIcon className="w-5 h-5" />
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </article>
  )
}

// ========================================
// COMMENT COMPONENT
// ========================================

function Comment({ comment }) {
  const authorName = comment.author?.firstName
    ? `${comment.author.firstName} ${comment.author.lastName || ''}`.trim()
    : comment.authorName || comment.author || 'User'

  return (
    <div className="flex items-start gap-3">
      <Avatar
        src={comment.author?.avatar}
        size="xs"
        fallback={authorName[0]}
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm">
          <Link 
            to={`/users/${comment.author?.id || comment.author?._id}`}
            className="font-semibold text-gray-900 dark:text-white mr-1.5 hover:underline"
          >
            {authorName}
          </Link>
          <span className="text-gray-700 dark:text-gray-300">
            {comment.text}
          </span>
        </p>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-xs text-gray-400">
            {formatTime(comment.createdAt)}
          </span>
          <button className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 font-medium">
            Reply
          </button>
        </div>
      </div>
    </div>
  )
}
