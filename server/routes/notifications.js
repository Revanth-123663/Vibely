const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const localDb = require('../lib/localDb')

// GET /api/notifications - get notifications for current user
// Derives notifications from recent likes and comments on user's posts
router.get('/', auth, async (req, res) => {
  try {
    const userId = req.user.id
    const posts = localDb.getFeed()
    const allUsers = localDb.getAllUsers()
    
    const notifications = []
    
    // Find posts by current user and extract activity
    posts.forEach(post => {
      const postAuthorId = post.author?.id || post.author?._id || post.author
      
      // Check if this is the current user's post
      if (postAuthorId === userId) {
        // Add notifications for likes (excluding self-likes)
        if (post.likes && post.likes.length > 0) {
          post.likes.forEach(likerId => {
            if (likerId !== userId) {
              const liker = allUsers.find(u => u.id === likerId || u._id === likerId)
              if (liker) {
                notifications.push({
                  id: `like-${post.id}-${likerId}`,
                  type: 'like',
                  user: {
                    id: liker.id || liker._id,
                    firstName: liker.firstName,
                    lastName: liker.lastName,
                    avatar: liker.avatar,
                    verified: liker.verified
                  },
                  post: {
                    id: post.id || post._id,
                    media: post.media,
                    content: post.content?.substring(0, 50)
                  },
                  createdAt: post.createdAt,
                  read: false
                })
              }
            }
          })
        }
        
        // Add notifications for comments (excluding self-comments)
        if (post.comments && post.comments.length > 0) {
          post.comments.forEach(comment => {
            const commenterId = comment.author?.id || comment.author?._id || comment.author
            if (commenterId !== userId) {
              const commenter = allUsers.find(u => u.id === commenterId || u._id === commenterId) || comment.author
              notifications.push({
                id: `comment-${post.id}-${comment.id}`,
                type: 'comment',
                user: {
                  id: commenter.id || commenter._id,
                  firstName: commenter.firstName,
                  lastName: commenter.lastName,
                  avatar: commenter.avatar,
                  verified: commenter.verified
                },
                post: {
                  id: post.id || post._id,
                  media: post.media,
                  content: post.content?.substring(0, 50)
                },
                comment: comment.text,
                createdAt: comment.createdAt || post.createdAt,
                read: false
              })
            }
          })
        }
      }
      
      // Add follow notifications (when someone follows current user)
      // Check if current user is in someone's following list
    })
    
    // Also add notifications for likes/comments on any post by anyone
    // (for demo purposes, show activity feed of all users)
    posts.forEach(post => {
      const postAuthorId = post.author?.id || post.author?._id || post.author
      
      // Skip current user's own posts (already handled above)
      if (postAuthorId === userId) return
      
      // Show when other users like posts
      if (post.likes && post.likes.length > 0) {
        post.likes.slice(0, 3).forEach(likerId => {
          const liker = allUsers.find(u => u.id === likerId || u._id === likerId)
          const postAuthor = allUsers.find(u => u.id === postAuthorId || u._id === postAuthorId) || post.author
          if (liker && postAuthor) {
            notifications.push({
              id: `activity-like-${post.id}-${likerId}`,
              type: 'activity_like',
              user: {
                id: liker.id || liker._id,
                firstName: liker.firstName,
                lastName: liker.lastName,
                avatar: liker.avatar,
                verified: liker.verified
              },
              targetUser: {
                id: postAuthor.id || postAuthor._id,
                firstName: postAuthor.firstName,
                lastName: postAuthor.lastName
              },
              post: {
                id: post.id || post._id,
                media: post.media
              },
              createdAt: post.createdAt,
              read: true
            })
          }
        })
      }
    })
    
    // Sort by date (newest first)
    notifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    
    res.json(notifications.slice(0, 50)) // Limit to 50 notifications
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
