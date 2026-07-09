import React, { createContext, useState, useEffect, useRef } from 'react'
import api from '../api'
import { io as ioClient } from 'socket.io-client'

export const AuthContext = createContext(null)

export function AuthProvider({ children }){
  const [user, setUser] = useState(()=>{
    try { return JSON.parse(localStorage.getItem('vibely_user')) } catch { return null }
  })
  const [token, setToken] = useState(()=> localStorage.getItem('vibely_token'))

  useEffect(()=>{
    if (token) {
      api.setAuthToken(token)
      localStorage.setItem('vibely_token', token)
    } else {
      api.setAuthToken(null)
      localStorage.removeItem('vibely_token')
    }
  }, [token])

  useEffect(()=>{
    if (user) localStorage.setItem('vibely_user', JSON.stringify(user))
    else localStorage.removeItem('vibely_user')
  }, [user])

  const logout = () => { setUser(null); setToken(null) }

  // socket and notifications
  const [notification, setNotification] = useState(null)
  const socketRef = useRef(null)

  useEffect(()=>{
    if (token) {
      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
      const serverUrl = apiBase.replace(/\/api\/?$/, '')
      socketRef.current = ioClient(serverUrl)
      socketRef.current.on('notification', (payload) => {
        setNotification(payload)
      })
    }
    return ()=>{
      if (socketRef.current) socketRef.current.disconnect()
      socketRef.current = null
    }
  }, [token])

  return (
    <AuthContext.Provider value={{ user, setUser, token, setToken, logout, notification, setNotification }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
