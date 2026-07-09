/*
  Vibely - Feed Component (Revamped)
  Premium Instagram-style feed with infinite scroll
  =================================================
*/

import React, { useEffect, useState, useRef, useCallback } from 'react'
import api from '../api'
import PostCard from './PostCard'
import { StoriesTray, StoryViewer } from './stories/Stories'
import { Toast, Skeleton, EmptyState } from './ui'
import { ImageIcon } from './ui/Icons'

// ========================================
// FEED SKELETON
// ========================================

function FeedSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
          {/* Header skeleton */}
          <div className="flex items-center gap-3 px-4 py-3">
            <Skeleton className="w-10 h-10 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="w-24 h-3" />
              <Skeleton className="w-16 h-2" />
            </div>
          </div>
          {/* Image skeleton */}
          <Skeleton className="w-full aspect-square" />
          {/* Actions skeleton */}
          <div className="px-4 py-3 space-y-3">
            <div className="flex gap-4">
              <Skeleton className="w-6 h-6 rounded" />
              <Skeleton className="w-6 h-6 rounded" />
              <Skeleton className="w-6 h-6 rounded" />
            </div>
            <Skeleton className="w-20 h-3" />
            <Skeleton className="w-full h-4" />
          </div>
        </div>
      ))}
    </div>
  )
}

// ========================================
// MAIN FEED COMPONENT
// ========================================

export default function Feed({ showStories = true, showCreatePost = false }) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [toast, setToast] = useState({ message: '', type: 'success' })
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)
  const [activeStory, setActiveStory] = useState(null)
  const [stories, setStories] = useState([])

  const observerRef = useRef(null)
  const mountedRef = useRef(false)

  // Fetch feed posts
  const fetchFeed = useCallback(async (pageNum = 1, append = false) => {
    if (pageNum === 1) setLoading(true)
    else setLoadingMore(true)

    try {
      const { samplePosts, sampleStories } = await import('../mock/sampleData')
      const res = await api.getWithFallback('/posts/feed', samplePosts, { 
        params: { page: pageNum, limit: 10 } 
      })
      
      const newPosts = res.data
      setPosts(prev => append ? [...prev, ...newPosts] : newPosts)
      setHasMore(newPosts.length >= 10)
      
      // Also set stories on first load
      if (pageNum === 1 && sampleStories) {
        setStories(sampleStories)
      }
    } catch (err) {
      console.error(err)
      setToast({ message: 'Failed to load feed', type: 'error' })
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }, [])

  // Initial fetch
  useEffect(() => {
    if (mountedRef.current) return
    mountedRef.current = true
    fetchFeed()
  }, [fetchFeed])

  // Listen for updates
  useEffect(() => {
    const onUserUpdated = () => fetchFeed(1, false)
    const onPostCreated = () => fetchFeed(1, false)
    
    window.addEventListener('user-updated', onUserUpdated)
    window.addEventListener('post-created', onPostCreated)
    
    return () => {
      window.removeEventListener('user-updated', onUserUpdated)
      window.removeEventListener('post-created', onPostCreated)
    }
  }, [fetchFeed])

  // Infinite scroll observer
  const lastPostRef = useCallback((node) => {
    if (loadingMore) return
    if (observerRef.current) observerRef.current.disconnect()
    
    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        setPage(prev => prev + 1)
        fetchFeed(page + 1, true)
      }
    }, { threshold: 0.1 })

    if (node) observerRef.current.observe(node)
  }, [loadingMore, hasMore, page, fetchFeed])

  // Refresh handler (for pull-to-refresh)
  const handleRefresh = () => {
    setPage(1)
    fetchFeed(1, false)
  }

  // Story handlers
  const handleStoryPress = (story) => {
    setActiveStory(story)
  }

  const handleAddStory = () => {
    // Navigate to story creation
    setToast({ message: 'Story creation coming soon!', type: 'info' })
  }

  const handleCloseStory = () => {
    setActiveStory(null)
  }

  return (
    <div className="feed-container w-full max-w-lg mx-auto">
      {/* Stories Tray */}
      {showStories && !loading && (
        <StoriesTray
          stories={stories}
          onStoryPress={handleStoryPress}
          onAddStory={handleAddStory}
        />
      )}

      {/* Posts Feed */}
      <div className="space-y-4 p-4">
        {/* Loading State */}
        {loading && <FeedSkeleton />}

        {/* Posts List */}
        {!loading && posts.map((post, index) => {
          const isLast = index === posts.length - 1
          return (
            <div 
              key={post._id || post.id}
              ref={isLast ? lastPostRef : null}
            >
              <PostCard
                post={post}
                onUpdated={handleRefresh}
                setToast={(msg) => setToast({ message: msg, type: 'success' })}
              />
            </div>
          )
        })}

        {/* Loading More Indicator */}
        {loadingMore && (
          <div className="flex justify-center py-4">
            <div className="w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Empty State */}
        {!loading && posts.length === 0 && (
          <EmptyState
            icon={<ImageIcon className="w-12 h-12" />}
            title="No posts yet"
            description="Follow people to see their posts here, or create your first post!"
            action={{
              label: 'Create Post',
              onClick: () => setToast({ message: 'Opening post creator...', type: 'info' })
            }}
          />
        )}

        {/* End of Feed */}
        {!loading && !hasMore && posts.length > 0 && (
          <div className="text-center py-8">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              You're all caught up! ✨
            </p>
          </div>
        )}
      </div>

      {/* Story Viewer Modal */}
      {activeStory && (
        <StoryViewer
          stories={[activeStory]}
          initialIndex={0}
          onClose={handleCloseStory}
        />
      )}

      {/* Toast */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </div>
  )
}
