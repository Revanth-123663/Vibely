# Vibely UX/UI Revamp - Developer Handoff Documentation

## 📋 Overview

This document provides a comprehensive guide for implementing the new Vibely UX/UI design system. The revamp focuses on creating a premium, mobile-first experience inspired by Instagram, BeReal, and Notion aesthetics.

---

## 🎨 Design System

### Color Palette

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `primary-500` | `#8B5CF6` | `#8B5CF6` | Primary actions, brand elements |
| `secondary-500` | `#EC4899` | `#EC4899` | Secondary actions, accents |
| `accent-500` | `#06B6D4` | `#06B6D4` | Highlights, notifications |
| `surface-0` | `#FFFFFF` | `#000000` | Base background |
| `surface-50` | `#F9FAFB` | `#0A0A0A` | Subtle backgrounds |
| `gray-900` | `#111827` | `#FFFFFF` | Primary text |
| `gray-500` | `#6B7280` | `#9CA3AF` | Secondary text |

### Typography Scale

```css
--font-display: 'Plus Jakarta Sans', sans-serif;  /* Headings */
--font-body: 'Inter', sans-serif;                  /* Body text */
```

| Class | Size | Weight | Line Height |
|-------|------|--------|-------------|
| `.heading-1` | 2.5rem (40px) | 800 | 1.1 |
| `.heading-2` | 2rem (32px) | 700 | 1.2 |
| `.heading-3` | 1.5rem (24px) | 700 | 1.3 |
| `.heading-4` | 1.25rem (20px) | 600 | 1.4 |
| `.heading-5` | 1rem (16px) | 600 | 1.5 |

### Spacing System

Based on 4px grid: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80`

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `rounded-sm` | 6px | Small elements |
| `rounded` | 8px | Buttons, inputs |
| `rounded-lg` | 12px | Cards |
| `rounded-xl` | 16px | Modals, larger cards |
| `rounded-2xl` | 20px | Feature cards |
| `rounded-full` | 9999px | Avatars, pills |

---

## 🧩 Component Library

### Location: `src/components/ui/index.jsx`

| Component | Props | Description |
|-----------|-------|-------------|
| `Button` | `variant`, `size`, `loading`, `fullWidth` | Primary action buttons |
| `IconButton` | `variant`, `size`, `badge` | Icon-only buttons with badge |
| `Input` | `label`, `icon`, `error`, `type` | Form text inputs |
| `PasswordInput` | `label`, `error` | Password with visibility toggle |
| `Textarea` | `label`, `maxLength`, `rows` | Multi-line text input |
| `Avatar` | `src`, `size`, `fallback`, `showStoryRing` | User avatars with story ring |
| `Badge` | `variant`, `dot` | Status indicators |
| `Card` | `variant`, `interactive` | Container cards |
| `Toast` | `message`, `type`, `onClose` | Notification toasts |
| `Skeleton` | `className` | Loading placeholders |
| `Modal` | `isOpen`, `onClose`, `title`, `size` | Modal dialogs |
| `BottomSheet` | `isOpen`, `onClose`, `title` | Mobile bottom sheets |
| `Switch` | `checked`, `onChange` | Toggle switches |
| `Tabs` | `tabs`, `activeTab`, `onChange` | Tab navigation |

### Icons: `src/components/ui/Icons.jsx`

70+ premium SVG icons including:
- Navigation: `HomeIcon`, `SearchIcon`, `ExploreIcon`, `NotificationIcon`, `ProfileIcon`
- Actions: `HeartIcon`, `CommentIcon`, `ShareIcon`, `BookmarkIcon`, `PlusIcon`
- Media: `CameraIcon`, `VideoIcon`, `ImageIcon`, `PlayIcon`
- UI: `CloseIcon`, `ChevronLeftIcon`, `SettingsIcon`, `MenuIcon`

---

## 📱 Page Implementations

### 1. Landing Page (`/`)
**File:** `src/pages/Landing.jsx`

- Gradient mesh background with blur effects
- Premium header with animated logo
- Hero section with phone mockup
- Features grid with gradient icons
- Social proof indicators
- CTA section with gradient card

### 2. Login Page (`/login`)
**File:** `src/pages/Login.jsx`

- Card-based form layout
- Email/password inputs with validation
- Error state handling
- Social login buttons (Google, GitHub)
- Forgot password link
- Sign up redirect

### 3. Signup Page (`/signup`)
**File:** `src/pages/Signup.jsx`

- 2-step registration flow
- Step 1: Avatar, name, email
- Step 2: Password with strength indicator
- Terms checkbox
- Social signup options

### 4. Dashboard/Home (`/dashboard`)
**File:** `src/pages/Dashboard.jsx`

- Stories tray at top
- Infinite scroll feed
- Mobile-first bottom navigation
- Pull-to-refresh support

### 5. Profile Page (`/profile`)
**File:** `src/pages/Profile.jsx`

- Instagram-style header with stats
- Avatar with edit button
- Bio and website
- Follow/Message actions
- Tabbed content (Posts, Saved, Tagged)
- Grid view for posts

### 6. Explore Page (`/explore`)
**File:** `src/pages/Explore.jsx`

- Search bar with focus state
- Category tabs
- Recent searches
- Masonry-style grid
- Hover overlay with stats

### 7. Notifications Page (`/notifications`)
**File:** `src/pages/Notifications.jsx`

- Tab filters (All, Follows, Mentions)
- Follow requests section
- Grouped by time (Today, This Week, etc.)
- Mark all read action

### 8. Settings Page (`/settings`)
**File:** `src/pages/Settings.jsx`

- Profile quick access
- Sectioned settings
- Toggle switches
- Dark mode control
- Logout with confirmation

---

## 🔧 New APIs Required

### User Endpoints

```javascript
// Get suggested users
GET /api/users/suggested
Response: User[]

// Update profile
PUT /api/users/me
Body: { firstName, lastName, bio, avatar, website }

// Follow/Unfollow user
POST /api/users/:id/follow
DELETE /api/users/:id/follow
```

### Posts Endpoints

```javascript
// Get explore posts
GET /api/posts/explore
Query: { page, limit }

// Save/Unsave post
POST /api/posts/:id/save
DELETE /api/posts/:id/save
```

### Stories Endpoints

```javascript
// Get stories feed
GET /api/stories/feed
Response: Story[]

// Create story
POST /api/stories
Body: FormData { media, content }

// View story (mark as seen)
POST /api/stories/:id/view
```

### Notifications Endpoints

```javascript
// Get notifications
GET /api/notifications
Query: { page, limit, type }
Response: Notification[]

// Mark as read
PUT /api/notifications/:id/read
PUT /api/notifications/read-all

// Get follow requests
GET /api/notifications/requests
```

---

## 📊 Data Models Updates

### User Model (additions)
```javascript
{
  website: String,
  verified: Boolean,
  postsCount: Number,
  followersCount: Number,
  followingCount: Number,
  isPrivate: Boolean,
  activityStatus: Boolean
}
```

### Story Model (new)
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User),
  media: { url: String, type: 'image' | 'video' },
  content: String,
  viewers: [ObjectId],
  expiresAt: Date, // 24 hours from creation
  createdAt: Date
}
```

### Notification Model (new)
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: User),  // recipient
  actor: ObjectId (ref: User), // who triggered
  type: 'like' | 'comment' | 'follow' | 'mention',
  post: ObjectId (ref: Post),  // optional
  message: String,
  read: Boolean,
  createdAt: Date
}
```

---

## 📈 Event Tracking Requirements

| Event | Parameters | Page |
|-------|------------|------|
| `page_view` | `page_name`, `user_id` | All |
| `login` | `method` | Login |
| `signup` | `step`, `method` | Signup |
| `post_view` | `post_id`, `author_id` | Feed, Profile |
| `post_like` | `post_id` | Feed, Profile |
| `post_comment` | `post_id` | Feed |
| `post_share` | `post_id`, `method` | Feed |
| `post_save` | `post_id` | Feed |
| `story_view` | `story_id`, `author_id` | Stories |
| `story_create` | `media_type` | Stories |
| `profile_view` | `profile_id`, `is_own` | Profile |
| `follow` | `user_id` | Profile |
| `search` | `query`, `result_count` | Explore |
| `notification_click` | `type`, `notification_id` | Notifications |

---

## 🎯 Mobile Optimization Guidelines

### Touch Targets
- Minimum 44x44px for all interactive elements
- Use `touch-manipulation` class for touch events
- Remove tap highlight with `tap-highlight-none`

### Safe Areas
- Use `safe-top`, `safe-bottom` utilities
- Bottom nav: `pb-safe` for home indicator

### Performance
- Lazy load images with `loading="lazy"`
- Use `scrollbar-hide` for horizontal scrollers
- Implement virtual scrolling for long lists

### Gestures
- Double-tap to like
- Swipe between stories
- Pull-to-refresh on feed
- Long-press for options menu

---

## 🚀 Implementation Checklist

### Phase 1: Foundation ✅
- [x] Design tokens (CSS variables)
- [x] Tailwind configuration
- [x] Global styles (index.css)
- [x] Icon library
- [x] UI component library

### Phase 2: Auth & Landing ✅
- [x] Landing page revamp
- [x] Login page revamp
- [x] Signup page revamp

### Phase 3: Core Experience ✅
- [x] App layout with bottom nav
- [x] Stories component
- [x] Feed component
- [x] Post card component
- [x] Dashboard page

### Phase 4: Profile & Social ✅
- [x] Profile page revamp
- [x] Edit profile modal
- [x] Posts grid view

### Phase 5: Discovery & Activity ✅
- [x] Explore page
- [x] Search functionality
- [x] Notifications page
- [x] Settings page

### Phase 6: Backend (Pending)
- [ ] Stories API
- [ ] Notifications API
- [ ] Enhanced user model
- [ ] Real-time updates

---

## 📁 File Structure

```
client/src/
├── components/
│   ├── layout/
│   │   └── AppLayout.jsx       # Main app shell
│   ├── stories/
│   │   └── Stories.jsx         # Stories tray & viewer
│   ├── ui/
│   │   ├── Icons.jsx          # SVG icon library
│   │   └── index.jsx          # UI components
│   ├── Feed.jsx               # Main feed
│   ├── PostCard.jsx           # Individual post
│   ├── CreatePostModal.jsx    # Post creation
│   └── Toast.jsx              # Notifications
├── pages/
│   ├── Landing.jsx            # Marketing page
│   ├── Login.jsx              # Sign in
│   ├── Signup.jsx             # Registration
│   ├── Dashboard.jsx          # Home feed
│   ├── Profile.jsx            # User profile
│   ├── Explore.jsx            # Search & discover
│   ├── Notifications.jsx      # Activity
│   └── Settings.jsx           # Preferences
├── styles/
│   └── design-tokens.css      # CSS variables
├── context/
│   └── AuthContext.jsx        # Auth state
├── mock/
│   └── sampleData.js          # Demo data
├── App.jsx                    # Routes
├── index.css                  # Global styles
└── main.jsx                   # Entry point
```

---

## 🔄 Migration Notes

### Breaking Changes
1. Removed `Header.jsx`, `LeftSidebar.jsx`, `RightSidebar.jsx` - replaced with `AppLayout.jsx`
2. Toast component moved to `components/ui/index.jsx`
3. New route structure with protected routes

### Dependencies
No new dependencies required. All components built with:
- React 18.2
- Tailwind CSS 3.4
- React Router 6

---

## 📞 Support

For questions about this implementation:
- Check component props in `src/components/ui/index.jsx`
- Review design tokens in `src/styles/design-tokens.css`
- See sample data structure in `src/mock/sampleData.js`
