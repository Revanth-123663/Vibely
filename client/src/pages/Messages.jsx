/*
  Vibely - Messages Page
  Desktop-first chat interface
  =============================
*/

import React, { useState, useEffect, useContext } from 'react'
import api from '../api'
import { AuthContext } from '../context/AuthContext'

// Helper to get full media URL (handles local uploads)
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'
const getMediaUrl = (url) => {
  if (!url) return null
  if (url.startsWith('/uploads/')) {
    return `${API_BASE.replace('/api', '')}${url}`
  }
  return url
}

export default function Messages() {
  const { user: currentUser } = useContext(AuthContext)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedChat, setSelectedChat] = useState(null)
  const [message, setMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  // Fetch real users from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get('/users')
        // Filter out current user and add chat metadata
        const otherUsers = (res.data || [])
          .filter(u => u.id !== currentUser?.id && u._id !== currentUser?.id)
          .map((user, i) => ({
            ...user,
            lastMessage: ['Hey! How are you?', 'Check out this post!', 'Thanks for following!', 'Love your content!', 'See you tomorrow!'][i % 5],
            time: ['2m', '15m', '1h', '3h', 'Yesterday'][i % 5],
            unread: i < 2
          }))
        setUsers(otherUsers)
      } catch (err) {
        console.error('Failed to fetch users:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [currentUser])

  // Filter users by search query
  const chats = users.filter(user => {
    if (!searchQuery.trim()) return true
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase()
    const email = (user.email || '').toLowerCase()
    const query = searchQuery.toLowerCase()
    return fullName.includes(query) || email.includes(query)
  })

  return (
    <div className="h-full flex bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
      {/* Chat List */}
      <div className="w-80 border-r border-gray-200 dark:border-gray-800 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Messages</h2>
          <div className="mt-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-4 space-y-4">
              {[1,2,3,4,5].map(i => (
                <div key={i} className="flex items-center gap-3 animate-pulse">
                  <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24" />
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-32" />
                  </div>
                </div>
              ))}
            </div>
          ) : chats.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <p>{searchQuery ? `No users found matching "${searchQuery}"` : 'No users found'}</p>
            </div>
          ) : (
            chats.map((chat) => (
            <button
              key={chat.id || chat._id}
              onClick={() => setSelectedChat(chat)}
              className={`w-full p-4 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                (selectedChat?.id || selectedChat?._id) === (chat.id || chat._id) ? 'bg-primary-50 dark:bg-primary-900/20' : ''
              }`}
            >
              <div className="relative">
                <img
                  src={getMediaUrl(chat.avatar) || `https://ui-avatars.com/api/?name=${encodeURIComponent(chat.firstName || 'U')}&background=8b5cf6&color=fff`}
                  alt={chat.firstName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                {chat.unread && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary-500 rounded-full border-2 border-white dark:border-gray-900" />
                )}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center justify-between">
                  <span className={`font-medium ${chat.unread ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                    {chat.firstName} {chat.lastName}
                  </span>
                  <span className="text-xs text-gray-400">{chat.time}</span>
                </div>
                <p className={`text-sm truncate ${chat.unread ? 'text-gray-700 dark:text-gray-300 font-medium' : 'text-gray-500'}`}>
                  {chat.lastMessage}
                </p>
              </div>
            </button>
          ))
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center gap-3">
              <img
                src={getMediaUrl(selectedChat.avatar) || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedChat.firstName || 'U')}&background=8b5cf6&color=fff`}
                alt={selectedChat.firstName}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {selectedChat.firstName} {selectedChat.lastName}
                </h3>
                <p className="text-xs text-green-500">Online</p>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="space-y-4">
                <div className="flex justify-start">
                  <div className="max-w-xs bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-md px-4 py-2">
                    <p className="text-gray-900 dark:text-white">Hey! How are you doing? 👋</p>
                    <span className="text-xs text-gray-400 mt-1 block">10:30 AM</span>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-xs bg-primary-500 text-white rounded-2xl rounded-br-md px-4 py-2">
                    <p>I'm great! Just working on some new content 🎨</p>
                    <span className="text-xs text-primary-200 mt-1 block">10:32 AM</span>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-xs bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-md px-4 py-2">
                    <p className="text-gray-900 dark:text-white">That sounds awesome! Can't wait to see it!</p>
                    <span className="text-xs text-gray-400 mt-1 block">10:33 AM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button className="px-6 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors">
                  Send
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <p className="font-medium">Select a conversation</p>
              <p className="text-sm">Choose from your existing chats or start a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
