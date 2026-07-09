/*
  Vibely - Main App Component
  React Router configuration with all routes
  Desktop-first layout with unique design
  ===========================================
*/

import React, { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

// Pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Explore from './pages/Explore'
import Notifications from './pages/Notifications'
import Settings from './pages/Settings'
import Messages from './pages/Messages'
import CreatePost from './pages/CreatePost'

// Layout
import { DesktopLayout } from './components/layout/DesktopLayout'

// Components
import { Toast } from './components/ui'

// Context
import { AuthContext } from './context/AuthContext'

// ========================================
// PROTECTED ROUTE WRAPPER
// ========================================

function ProtectedRoute({ children, useLayout = true }) {
  const { user } = useContext(AuthContext)
  
  if (!user) {
    return <Navigate to="/login" replace />
  }
  
  if (useLayout) {
    return <DesktopLayout>{children}</DesktopLayout>
  }
  
  return children
}

// ========================================
// PUBLIC ROUTE WRAPPER (redirect if logged in)
// ========================================

function PublicRoute({ children }) {
  const { user } = useContext(AuthContext)
  
  if (user) {
    return <Navigate to="/dashboard" replace />
  }
  
  return children
}

// ========================================
// MAIN APP COMPONENT
// ========================================

export default function App() {
  const { notification, setNotification } = useContext(AuthContext)

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">
      <Routes>
        {/* Public Routes - redirect to dashboard if logged in */}
        <Route 
          path="/" 
          element={
            <PublicRoute>
              <Landing />
            </PublicRoute>
          } 
        />
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } 
        />
        <Route 
          path="/signup" 
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          } 
        />

        {/* Protected Routes with Desktop Layout */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/explore"
          element={
            <ProtectedRoute>
              <Explore />
            </ProtectedRoute>
          }
        />
        <Route
          path="/messages"
          element={
            <ProtectedRoute>
              <Messages />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create"
          element={
            <ProtectedRoute>
              <CreatePost />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users/:id"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        {/* Catch-all redirect to dashboard if logged in, otherwise landing */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>

      {/* Global Toast for real-time notifications */}
      {notification && (
        <Toast
          message={`${notification.type} on post`}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  )
}
