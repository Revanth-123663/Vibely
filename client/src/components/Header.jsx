import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function Header(){
  const { user, logout } = useContext(AuthContext)
  return (
    <header className="p-4 border-b bg-white dark:bg-slate-800 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to={user ? "/dashboard" : "/login"} className="font-bold text-xl">Vibely</Link>
        <div className="flex items-center space-x-4">
          <input placeholder="Search posts, people, topics..." className="hidden md:block px-3 py-2 border rounded-full w-80 bg-transparent" />
          {user ? (
            <div className="flex items-center space-x-2">
              <img src={user.avatar || 'https://via.placeholder.com/40'} className="w-8 h-8 rounded-full" alt="avatar" />
              <Link to="/profile" className="text-sm hidden sm:block hover:underline">{user.firstName}</Link>
              <button onClick={logout} className="text-sm text-red-600">Sign out</button>
            </div>
          ) : (
            <div className="space-x-2">
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/signup" className="text-sm">Signup</Link>
            </div>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

function ThemeToggle(){
  const [dark, setDark] = React.useState(() => {
    if (typeof window === 'undefined') return false
    return localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
  })
  React.useEffect(()=>{
    const html = document.documentElement
    if (dark) html.classList.add('dark')
    else html.classList.remove('dark')
    localStorage.theme = dark ? 'dark' : 'light'
  }, [dark])
  return (
    <button onClick={()=>setDark(d=>!d)} title="Toggle theme" className="ml-2 p-2 rounded-full bg-gray-200 dark:bg-gray-700">
      {dark ? '🌙' : '☀️'}
    </button>
  )
}
