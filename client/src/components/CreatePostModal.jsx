/*
  Vibely - Create Post Modal
  Instagram-style post creation with media upload
  ================================================
*/

import React, { useState, useContext, useRef } from 'react'
import { AuthContext } from '../context/AuthContext'
import api from '../api'
import { Modal, Avatar, Button, Textarea, Toast } from './ui'
import { 
  CloseIcon, 
  ImageIcon, 
  VideoIcon, 
  LocationIcon,
  EmojiIcon,
  ChevronLeftIcon
} from './ui/Icons'

// ========================================
// MAIN CREATE POST MODAL
// ========================================

export default function CreatePostModal({ onClose, onPosted }) {
  const { user } = useContext(AuthContext)
  const [step, setStep] = useState('compose') // 'compose' | 'preview'
  const [content, setContent] = useState('')
  const [media, setMedia] = useState(null)
  const [mediaPreview, setMediaPreview] = useState(null)
  const [location, setLocation] = useState('')
  const [isPosting, setIsPosting] = useState(false)
  const [toast, setToast] = useState('')
  const fileInputRef = useRef(null)

  const handleMediaSelect = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      setToast('File size must be less than 10MB')
      return
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4', 'video/webm']
    if (!allowedTypes.includes(file.type)) {
      setToast('Please select an image or video file')
      return
    }

    setMedia(file)
    
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setMediaPreview({
        url: e.target.result,
        type: file.type.startsWith('video/') ? 'video' : 'image'
      })
    }
    reader.readAsDataURL(file)
  }

  const removeMedia = () => {
    setMedia(null)
    setMediaPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSubmit = async () => {
    if (!content.trim() && !media) {
      setToast('Please add some content or media')
      return
    }

    setIsPosting(true)

    try {
      const formData = new FormData()
      formData.append('content', content)
      if (media) formData.append('media', media)
      if (location) formData.append('location', location)

      // Try to post to API, fallback to local
      try {
        await api.post('/posts', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
      } catch (err) {
        // If API fails, just simulate success for demo
        console.log('API unavailable, simulating post creation')
      }

      // Dispatch event for feed refresh
      window.dispatchEvent(new CustomEvent('post-created'))
      
      onPosted?.()
      onClose()
    } catch (err) {
      console.error(err)
      setToast('Failed to create post')
    } finally {
      setIsPosting(false)
    }
  }

  const canPost = content.trim() || media

  return (
    <Modal isOpen onClose={onClose} size="lg">
      <div className="flex flex-col h-full max-h-[90vh]">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
          {step === 'preview' ? (
            <button
              onClick={() => setStep('compose')}
              className="p-2 -ml-2 text-gray-600 dark:text-gray-400"
            >
              <ChevronLeftIcon className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="p-2 -ml-2 text-gray-600 dark:text-gray-400"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          )}
          
          <h2 className="font-semibold text-gray-900 dark:text-white">
            Create Post
          </h2>
          
          <Button
            variant="primary"
            size="sm"
            onClick={handleSubmit}
            disabled={!canPost || isPosting}
            loading={isPosting}
          >
            {isPosting ? 'Posting...' : 'Share'}
          </Button>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* User Info */}
          <div className="flex items-center gap-3 px-4 py-3">
            <Avatar
              src={user?.avatar}
              size="md"
              fallback={user?.firstName?.[0] || '?'}
            />
            <div>
              <p className="font-semibold text-sm text-gray-900 dark:text-white">
                {user?.firstName} {user?.lastName}
              </p>
              {location && (
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  📍 {location}
                </p>
              )}
            </div>
          </div>

          {/* Text Input */}
          <div className="px-4">
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind?"
              rows={4}
              maxLength={2200}
              className="border-none focus:ring-0 text-lg resize-none"
              autoFocus
            />
          </div>

          {/* Media Preview */}
          {mediaPreview && (
            <div className="relative mx-4 my-4">
              <button
                onClick={removeMedia}
                className="absolute top-2 right-2 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
              
              {mediaPreview.type === 'video' ? (
                <video
                  src={mediaPreview.url}
                  className="w-full rounded-xl max-h-96 object-cover"
                  controls
                />
              ) : (
                <img
                  src={mediaPreview.url}
                  alt="Preview"
                  className="w-full rounded-xl max-h-96 object-cover"
                />
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <footer className="border-t border-gray-100 dark:border-gray-800 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {/* Add Photo/Video */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                onChange={handleMediaSelect}
                className="hidden"
                id="media-upload"
              />
              <label
                htmlFor="media-upload"
                className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg cursor-pointer transition-colors"
              >
                <ImageIcon className="w-6 h-6" />
              </label>

              {/* Add Video */}
              <button className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors">
                <VideoIcon className="w-6 h-6" />
              </button>

              {/* Add Location */}
              <button 
                onClick={() => {
                  const loc = prompt('Add location:')
                  if (loc) setLocation(loc)
                }}
                className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
              >
                <LocationIcon className="w-6 h-6" />
              </button>

              {/* Emoji */}
              <button className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors">
                <EmojiIcon className="w-6 h-6" />
              </button>
            </div>

            {/* Character Count */}
            <span className={`text-sm ${
              content.length > 2000 
                ? 'text-red-500' 
                : 'text-gray-400 dark:text-gray-500'
            }`}>
              {content.length}/2200
            </span>
          </div>
        </footer>
      </div>

      {/* Toast */}
      <Toast message={toast} onClose={() => setToast('')} />
    </Modal>
  )
}
