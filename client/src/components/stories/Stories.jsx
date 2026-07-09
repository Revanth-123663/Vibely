/*
  Vibely - Stories Component
  Instagram-style stories tray with gradient rings
  ===============================================
*/

import React, { useState, useContext, useRef } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { Avatar } from '../ui'
import { PlusIcon, CloseIcon, ChevronLeftIcon, ChevronRightIcon } from '../ui/Icons'

// Sample stories data (will be fetched from API)
const sampleStories = [
  { id: 1, user: { id: 'u1', name: 'Sarah', avatar: 'https://i.pravatar.cc/150?img=1' }, hasNew: true },
  { id: 2, user: { id: 'u2', name: 'Mike', avatar: 'https://i.pravatar.cc/150?img=2' }, hasNew: true },
  { id: 3, user: { id: 'u3', name: 'Emma', avatar: 'https://i.pravatar.cc/150?img=3' }, hasNew: true },
  { id: 4, user: { id: 'u4', name: 'Alex', avatar: 'https://i.pravatar.cc/150?img=4' }, hasNew: false },
  { id: 5, user: { id: 'u5', name: 'Lisa', avatar: 'https://i.pravatar.cc/150?img=5' }, hasNew: true },
  { id: 6, user: { id: 'u6', name: 'Tom', avatar: 'https://i.pravatar.cc/150?img=6' }, hasNew: false },
  { id: 7, user: { id: 'u7', name: 'Kate', avatar: 'https://i.pravatar.cc/150?img=7' }, hasNew: true },
]

// ========================================
// STORIES TRAY (Horizontal scroll)
// ========================================

export function StoriesTray({ stories = sampleStories, onStoryPress, onAddStory }) {
  const { user } = useContext(AuthContext)
  const scrollRef = useRef(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const handleScroll = () => {
    if (!scrollRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
    setShowLeftArrow(scrollLeft > 20)
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20)
  }

  const scroll = (direction) => {
    if (!scrollRef.current) return
    const scrollAmount = direction === 'left' ? -200 : 200
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
  }

  return (
    <div className="relative bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
      {/* Left Arrow (Desktop) */}
      {showLeftArrow && (
        <button
          onClick={() => scroll('left')}
          className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white dark:bg-gray-800 rounded-full shadow-lg items-center justify-center text-gray-600 dark:text-gray-300 hover:scale-110 transition-transform"
        >
          <ChevronLeftIcon className="w-5 h-5" />
        </button>
      )}

      {/* Stories Scroll */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-4 px-4 py-4 overflow-x-auto scrollbar-hide scroll-smooth"
      >
        {/* Your Story */}
        <StoryItem
          isYourStory
          user={user}
          onPress={onAddStory}
        />

        {/* Other Stories */}
        {stories.map((story) => (
          <StoryItem
            key={story.id}
            user={story.user}
            hasNew={story.hasNew}
            onPress={() => onStoryPress?.(story)}
          />
        ))}
      </div>

      {/* Right Arrow (Desktop) */}
      {showRightArrow && (
        <button
          onClick={() => scroll('right')}
          className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white dark:bg-gray-800 rounded-full shadow-lg items-center justify-center text-gray-600 dark:text-gray-300 hover:scale-110 transition-transform"
        >
          <ChevronRightIcon className="w-5 h-5" />
        </button>
      )}
    </div>
  )
}

// ========================================
// SINGLE STORY ITEM
// ========================================

export function StoryItem({ user, hasNew = false, isYourStory = false, onPress }) {
  return (
    <button
      onClick={onPress}
      className="flex flex-col items-center gap-1.5 flex-shrink-0 touch-manipulation group"
    >
      <div className="relative">
        {/* Story Ring */}
        {hasNew && !isYourStory ? (
          <div className="p-[3px] rounded-full bg-gradient-story">
            <div className="p-[2px] rounded-full bg-white dark:bg-gray-900">
              <Avatar
                src={user?.avatar}
                size="xl"
                fallback={user?.firstName?.[0] || user?.name?.[0]}
                className="group-active:scale-95 transition-transform"
              />
            </div>
          </div>
        ) : !isYourStory ? (
          <div className="p-[3px] rounded-full bg-gray-300 dark:bg-gray-600">
            <div className="p-[2px] rounded-full bg-white dark:bg-gray-900">
              <Avatar
                src={user?.avatar}
                size="xl"
                fallback={user?.firstName?.[0] || user?.name?.[0]}
                className="group-active:scale-95 transition-transform"
              />
            </div>
          </div>
        ) : (
          <div className="relative">
            <Avatar
              src={user?.avatar}
              size="xl"
              fallback={user?.firstName?.[0] || '?'}
              className="group-active:scale-95 transition-transform"
            />
            {/* Add Button */}
            <div className="absolute -bottom-0.5 -right-0.5 w-6 h-6 bg-primary-500 rounded-full border-2 border-white dark:border-gray-900 flex items-center justify-center">
              <PlusIcon className="w-4 h-4 text-white" />
            </div>
          </div>
        )}
      </div>

      {/* Name */}
      <span className="text-[11px] text-gray-700 dark:text-gray-300 w-16 truncate text-center font-medium">
        {isYourStory ? 'Your story' : (user?.firstName || user?.name || 'User')}
      </span>
    </button>
  )
}

// ========================================
// STORY VIEWER (Full screen)
// ========================================

export function StoryViewer({ stories, initialIndex = 0, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [progress, setProgress] = useState(0)
  const [paused, setPaused] = useState(false)

  const currentStory = stories[currentIndex]

  React.useEffect(() => {
    if (paused) return

    const duration = 5000 // 5 seconds per story
    const interval = 50
    const step = (interval / duration) * 100

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Move to next story
          if (currentIndex < stories.length - 1) {
            setCurrentIndex((i) => i + 1)
            return 0
          } else {
            onClose?.()
            return 100
          }
        }
        return prev + step
      })
    }, interval)

    return () => clearInterval(timer)
  }, [currentIndex, paused, stories.length, onClose])

  const goToPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1)
      setProgress(0)
    }
  }

  const goToNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex((i) => i + 1)
      setProgress(0)
    } else {
      onClose?.()
    }
  }

  const handleTap = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const third = rect.width / 3

    if (x < third) {
      goToPrev()
    } else if (x > third * 2) {
      goToNext()
    }
  }

  if (!currentStory) return null

  return (
    <div className="story-viewer">
      {/* Progress Bars */}
      <div className="absolute top-4 left-4 right-4 z-20 flex gap-1">
        {stories.map((_, i) => (
          <div key={i} className="story-progress flex-1">
            <div
              className="h-full bg-white rounded-full transition-all duration-100"
              style={{
                width: i < currentIndex ? '100%' : i === currentIndex ? `${progress}%` : '0%',
              }}
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="absolute top-10 left-4 right-4 z-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar
            src={currentStory.user?.avatar}
            size="sm"
            fallback={currentStory.user?.name?.[0]}
          />
          <div>
            <span className="text-white text-sm font-medium">
              {currentStory.user?.name}
            </span>
            <span className="text-white/60 text-xs ml-2">2h</span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-white hover:bg-white/10 rounded-full transition-colors"
        >
          <CloseIcon className="w-6 h-6" />
        </button>
      </div>

      {/* Story Content */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        onClick={handleTap}
        onMouseDown={() => setPaused(true)}
        onMouseUp={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        {currentStory.media?.type === 'video' ? (
          <video
            src={currentStory.media.url}
            className="w-full h-full object-cover"
            autoPlay
            muted
            playsInline
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center">
            <p className="text-white text-xl font-medium max-w-[80%] text-center">
              {currentStory.content || 'Story content'}
            </p>
          </div>
        )}
      </div>

      {/* Reply Input */}
      <div className="absolute bottom-8 left-4 right-4 z-20">
        <input
          type="text"
          placeholder="Send message..."
          className="w-full px-4 py-3 bg-transparent border border-white/30 rounded-full text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
        />
      </div>
    </div>
  )
}

export default StoriesTray
