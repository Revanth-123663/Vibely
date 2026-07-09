/*
  Vibely - Explore Page
  Desktop-optimized discover page with search
  ============================================
*/

import React, { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Input, Skeleton, EmptyState, Avatar, Toast } from '../components/ui'
import { SearchIcon, CloseIcon, TrendingIcon, GridIcon } from '../components/ui/Icons'
import api from '../api'
import { samplePosts, sampleUsers } from '../mock/sampleData'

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
// EXPLORE PAGE
// ========================================

export default function Explore() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [activeTab, setActiveTab] = useState('top')
  const [posts, setPosts] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchResults, setSearchResults] = useState({ users: [], posts: [] })
  const [searching, setSearching] = useState(false)
  const [recentSearches, setRecentSearches] = useState([])

  // Load explore content
  useEffect(() => {
    const loadContent = async () => {
      try {
        // Try to get real data from API, fallback to samples
        const postsRes = await api.getWithFallback('/posts/feed', samplePosts)
        const usersRes = await api.getWithFallback('/users', sampleUsers)
        setPosts(postsRes.data || samplePosts)
        setUsers(usersRes.data || sampleUsers)
      } catch (err) {
        console.error(err)
        setPosts(samplePosts)
        setUsers(sampleUsers)
      } finally {
        setLoading(false)
      }
    }

    loadContent()

    // Load recent searches from localStorage
    try {
      const saved = localStorage.getItem('vibely_recent_searches')
      if (saved) setRecentSearches(JSON.parse(saved))
    } catch (e) {}
  }, [])

  // Search handler
  const handleSearch = useCallback(async (query) => {
    if (!query.trim()) {
      setSearchResults({ users: [], posts: [] })
      return
    }

    setSearching(true)
    try {
      // Filter sample data for demo
      const matchedUsers = sampleUsers.filter(u => 
        u.firstName?.toLowerCase().includes(query.toLowerCase()) ||
        u.lastName?.toLowerCase().includes(query.toLowerCase()) ||
        u.email?.toLowerCase().includes(query.toLowerCase())
      )
      const matchedPosts = samplePosts.filter(p =>
        p.content?.toLowerCase().includes(query.toLowerCase())
      )
      setSearchResults({ users: matchedUsers, posts: matchedPosts })
    } catch (err) {
      console.error(err)
    } finally {
      setSearching(false)
    }
  }, [])

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(searchQuery)
    }, 300)
    return () => clearTimeout(timer)
  }, [searchQuery, handleSearch])

  const addToRecentSearches = (item) => {
    const updated = [item, ...recentSearches.filter(r => r.id !== item.id)].slice(0, 10)
    setRecentSearches(updated)
    try {
      localStorage.setItem('vibely_recent_searches', JSON.stringify(updated))
    } catch (e) {}
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem('vibely_recent_searches')
  }

  const handleUserClick = (user) => {
    addToRecentSearches({ type: 'user', ...user })
    navigate(`/users/${user.id}`)
  }

  const showSearchOverlay = searchFocused || searchQuery

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Explore</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Discover new content and people</p>
      </div>

      {/* Search Box */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 mb-6">
        <div className="p-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              placeholder="Search users, posts, tags..."
              className="w-full pl-10 pr-10 py-2.5 bg-gray-100 dark:bg-gray-800 rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSearchFocused(false)
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs (when not searching) */}
        {!showSearchOverlay && (
          <div className="flex gap-2 px-4 pb-4 overflow-x-auto scrollbar-hide">
            {['Top', 'Accounts', 'Reels', 'Places', 'Tags'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.toLowerCase()
                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Search Overlay */}
      {showSearchOverlay && (
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-4">
          {/* Searching */}
          {searching && (
            <div className="flex items-center justify-center py-8">
              <div className="w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {/* Search Results */}
          {!searching && searchQuery && (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {/* Users */}
              {searchResults.users.length > 0 && (
                <div className="py-2">
                  {searchResults.users.map((user) => (
                    <SearchUserItem
                      key={user.id}
                      user={user}
                      onClick={() => handleUserClick(user)}
                    />
                  ))}
                </div>
              )}

              {/* Posts */}
              {searchResults.posts.length > 0 && (
                <div className="py-2">
                  <p className="px-4 py-2 text-xs font-medium text-gray-500 uppercase">Posts</p>
                  {searchResults.posts.map((post) => (
                    <Link
                      key={post.id}
                      to={`/post/${post.id}`}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      {post.media ? (
                        <img src={getMediaUrl(post.media)} alt="" className="w-12 h-12 rounded-lg object-cover" />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                          <GridIcon className="w-5 h-5 text-gray-400" />
                        </div>
                      )}
                      <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                        {post.content}
                      </p>
                    </Link>
                  ))}
                </div>
              )}

              {/* No Results */}
              {searchResults.users.length === 0 && searchResults.posts.length === 0 && (
                <div className="flex items-center justify-center py-12">
                  <EmptyState
                    title="No results found"
                    description={`No results for "${searchQuery}"`}
                  />
                </div>
              )}
            </div>
          )}

          {/* Recent Searches (when focused but no query) */}
          {!searching && !searchQuery && searchFocused && (
            <div>
              <div className="flex items-center justify-between px-4 py-3">
                <h3 className="font-semibold text-gray-900 dark:text-white">Recent</h3>
                {recentSearches.length > 0 && (
                  <button
                    onClick={clearRecentSearches}
                    className="text-sm text-primary-500 font-medium"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {recentSearches.length === 0 ? (
                <p className="text-center text-sm text-gray-500 py-8">
                  No recent searches
                </p>
              ) : (
                <div className="divide-y divide-gray-100 dark:divide-gray-800">
                  {recentSearches.map((item) => (
                    <SearchUserItem
                      key={item.id}
                      user={item}
                      onClick={() => handleUserClick(item)}
                      showRemove
                      onRemove={() => {
                        const updated = recentSearches.filter(r => r.id !== item.id)
                        setRecentSearches(updated)
                        localStorage.setItem('vibely_recent_searches', JSON.stringify(updated))
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Explore Grid */}
      {!showSearchOverlay && (
        <div>
          {loading ? (
            <ExploreGridSkeleton />
          ) : (
            <ExploreGrid posts={posts} />
          )}
        </div>
      )}
    </div>
  )
}

// ========================================
// SEARCH USER ITEM
// ========================================

function SearchUserItem({ user, onClick, showRemove, onRemove }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
    >
      <Avatar
        src={user.avatar}
        size="md"
        fallback={user.firstName?.[0]}
      />
      <div className="flex-1 text-left">
        <p className="font-medium text-sm text-gray-900 dark:text-white">
          {user.firstName} {user.lastName}
        </p>
        <p className="text-xs text-gray-500">
          @{user.email?.split('@')?.[0]}
        </p>
      </div>
      {showRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onRemove?.()
          }}
          className="p-2 text-gray-400 hover:text-gray-600"
        >
          <CloseIcon className="w-4 h-4" />
        </button>
      )}
    </button>
  )
}

// ========================================
// EXPLORE GRID
// ========================================

function ExploreGrid({ posts }) {
  // Create a masonry-like layout pattern
  const pattern = [
    'single', 'single', 'single',
    'large', 'single', 'single',
    'single', 'single', 'large',
    'single', 'single', 'single',
  ]

  return (
    <div className="grid grid-cols-3 gap-0.5">
      {posts.map((post, index) => {
        const layoutType = pattern[index % pattern.length]
        const isLarge = layoutType === 'large'

        return (
          <Link
            key={post.id}
            to={`/post/${post.id}`}
            className={`relative bg-gray-100 dark:bg-gray-800 ${
              isLarge ? 'col-span-2 row-span-2' : ''
            } aspect-square group`}
          >
            {post.media ? (
              <img
                src={getMediaUrl(post.media)}
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center line-clamp-4">
                  {post.content}
                </p>
              </div>
            )}

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
              <span className="text-white font-semibold">❤️ {post.likes?.length || 0}</span>
              <span className="text-white font-semibold">💬 {post.comments?.length || 0}</span>
            </div>
          </Link>
        )
      })}
    </div>
  )
}

// ========================================
// EXPLORE GRID SKELETON
// ========================================

function ExploreGridSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-0.5">
      {[...Array(12)].map((_, i) => (
        <Skeleton
          key={i}
          className={`aspect-square ${
            i === 3 || i === 8 ? 'col-span-2 row-span-2' : ''
          }`}
        />
      ))}
    </div>
  )
}
