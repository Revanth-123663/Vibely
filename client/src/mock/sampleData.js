// Sample data used when API is unreachable during local development
// Updated for Vibely UX revamp

export const sampleUsers = [
  {
    id: 'u_local_1',
    firstName: 'Alex',
    lastName: 'Turner',
    email: 'alex@example.com',
    avatar: 'https://i.pravatar.cc/150?img=32',
    bio: 'Music lover and front-end tinkerer 🎸',
    postsCount: 12,
    followers: 1234,
    following: 89,
    verified: true
  },
  {
    id: 'u_local_2',
    firstName: 'Emma',
    lastName: 'Wilson',
    email: 'emma@example.com',
    avatar: 'https://i.pravatar.cc/150?img=56',
    bio: 'Designer & coffee enthusiast ☕',
    postsCount: 45,
    followers: 8420,
    following: 234,
    verified: true
  },
  {
    id: 'u_local_3',
    firstName: 'Sam',
    lastName: 'Lee',
    email: 'sam@example.com',
    avatar: 'https://i.pravatar.cc/150?img=12',
    bio: 'Backend dev who loves JS 💻',
    postsCount: 28,
    followers: 567,
    following: 42,
    verified: false
  },
  {
    id: 'u_local_4',
    firstName: 'Sofia',
    lastName: 'Garcia',
    email: 'sofia@example.com',
    avatar: 'https://i.pravatar.cc/150?img=23',
    bio: 'Travel & Photography 📸',
    postsCount: 89,
    followers: 15200,
    following: 178,
    verified: true
  },
  {
    id: 'u_local_5',
    firstName: 'Marcus',
    lastName: 'Chen',
    email: 'marcus@example.com',
    avatar: 'https://i.pravatar.cc/150?img=8',
    bio: 'Fitness & Motivation 💪',
    postsCount: 156,
    followers: 45600,
    following: 312,
    verified: true
  }
]

export const samplePosts = [
  {
    id: 'p_local_1',
    content: 'Just shipped a new feature! The feeling of seeing your code in production never gets old. 🚀',
    media: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=600&fit=crop',
    author: { id: 'u_local_1', firstName: 'Alex', lastName: 'Turner', avatar: 'https://i.pravatar.cc/150?img=32', email: 'alex@example.com', verified: true },
    likes: ['u_local_2', 'u_local_3', 'u_local_4', 'u_local_5'],
    comments: [
      { id: 'c1', author: { id: 'u_local_2', firstName: 'Emma', avatar: 'https://i.pravatar.cc/150?img=56' }, text: 'Congrats! Looks amazing! 🎉', createdAt: new Date(Date.now() - 3600000).toISOString() },
      { id: 'c2', author: { id: 'u_local_3', firstName: 'Sam', avatar: 'https://i.pravatar.cc/150?img=12' }, text: 'Great work!', createdAt: new Date(Date.now() - 1800000).toISOString() }
    ],
    createdAt: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: 'p_local_2',
    content: 'Design is intelligence made visible. ✨',
    media: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=600&fit=crop',
    author: { id: 'u_local_2', firstName: 'Emma', lastName: 'Wilson', avatar: 'https://i.pravatar.cc/150?img=56', email: 'emma@example.com', verified: true },
    likes: ['u_local_1', 'u_local_3'],
    comments: [
      { id: 'c3', author: { id: 'u_local_4', firstName: 'Sofia', avatar: 'https://i.pravatar.cc/150?img=23' }, text: 'Love this aesthetic! 😍', createdAt: new Date(Date.now() - 5400000).toISOString() }
    ],
    createdAt: new Date(Date.now() - 14400000).toISOString()
  },
  {
    id: 'p_local_3',
    content: 'Golden hour at the beach. These moments are what life is about. 🌅',
    media: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=600&fit=crop',
    author: { id: 'u_local_4', firstName: 'Sofia', lastName: 'Garcia', avatar: 'https://i.pravatar.cc/150?img=23', email: 'sofia@example.com', verified: true },
    likes: ['u_local_1', 'u_local_2', 'u_local_3', 'u_local_5'],
    comments: [],
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'p_local_4',
    content: 'Morning workout done! Remember: discipline is choosing between what you want now and what you want most. 💪',
    media: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=600&fit=crop',
    author: { id: 'u_local_5', firstName: 'Marcus', lastName: 'Chen', avatar: 'https://i.pravatar.cc/150?img=8', email: 'marcus@example.com', verified: true },
    likes: ['u_local_1', 'u_local_2', 'u_local_3', 'u_local_4'],
    comments: [
      { id: 'c4', author: { id: 'u_local_1', firstName: 'Alex', avatar: 'https://i.pravatar.cc/150?img=32' }, text: 'Motivation on point! 🔥', createdAt: new Date(Date.now() - 43200000).toISOString() }
    ],
    createdAt: new Date(Date.now() - 172800000).toISOString()
  },
  {
    id: 'p_local_5',
    content: 'Small backend note: always handle errors gracefully. Your future self will thank you! 🙏',
    author: { id: 'u_local_3', firstName: 'Sam', lastName: 'Lee', avatar: 'https://i.pravatar.cc/150?img=12', email: 'sam@example.com', verified: false },
    likes: ['u_local_1'],
    comments: [],
    createdAt: new Date(Date.now() - 259200000).toISOString()
  }
]

export const sampleStories = [
  {
    id: 'story_1',
    user: { id: 'u_local_2', name: 'Emma', avatar: 'https://i.pravatar.cc/150?img=56' },
    hasNew: true,
    content: "Just finished this new design! What do you think? 🎨"
  },
  {
    id: 'story_2',
    user: { id: 'u_local_4', name: 'Sofia', avatar: 'https://i.pravatar.cc/150?img=23' },
    hasNew: true,
    content: "Exploring hidden gems in Barcelona today! 🇪🇸"
  },
  {
    id: 'story_3',
    user: { id: 'u_local_5', name: 'Marcus', avatar: 'https://i.pravatar.cc/150?img=8' },
    hasNew: true,
    content: "5AM club check-in! Who's with me? 💪"
  },
  {
    id: 'story_4',
    user: { id: 'u_local_3', name: 'Sam', avatar: 'https://i.pravatar.cc/150?img=12' },
    hasNew: false,
    content: "Late night coding session..."
  },
  {
    id: 'story_5',
    user: { id: 'u_local_1', name: 'Alex', avatar: 'https://i.pravatar.cc/150?img=32' },
    hasNew: true,
    content: "New track dropping soon! 🎵"
  }
]

export const sampleNotifications = [
  {
    id: 'n1',
    type: 'like',
    user: { id: 'u_local_2', firstName: 'Emma', avatar: 'https://i.pravatar.cc/150?img=56' },
    post: { id: 'p_local_1', media: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=100&h=100&fit=crop' },
    message: 'liked your post',
    createdAt: new Date(Date.now() - 1800000).toISOString(),
    read: false
  },
  {
    id: 'n2',
    type: 'follow',
    user: { id: 'u_local_4', firstName: 'Sofia', avatar: 'https://i.pravatar.cc/150?img=23' },
    message: 'started following you',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    read: false
  },
  {
    id: 'n3',
    type: 'comment',
    user: { id: 'u_local_3', firstName: 'Sam', avatar: 'https://i.pravatar.cc/150?img=12' },
    post: { id: 'p_local_1', media: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=100&h=100&fit=crop' },
    message: 'commented: "Great work!"',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    read: true
  },
  {
    id: 'n4',
    type: 'mention',
    user: { id: 'u_local_5', firstName: 'Marcus', avatar: 'https://i.pravatar.cc/150?img=8' },
    message: 'mentioned you in a comment',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    read: true
  }
]

export default { sampleUsers, samplePosts, sampleStories, sampleNotifications }
