import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import api from '../api'
import { sampleUsers } from '../mock/sampleData'

export default function LeftSidebar(){
  const { user } = useContext(AuthContext)
  const [people, setPeople] = useState([])

  useEffect(()=>{
    let cancelled = false
    const load = async () => {
      try {
        const res = await api.getWithFallback('/users', sampleUsers)
        if (!cancelled) setPeople(res.data || [])
      } catch (err) { console.error('Failed to load users', err) }
    }
    load()
    return ()=>{ cancelled = true }
  }, [])

  return (
    <aside className="lg:col-span-1 space-y-6">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl">
        <div className="text-center">
          <img src={user?.avatar || 'https://via.placeholder.com/80'} alt="Profile" className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white dark:border-gray-800" />
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{user ? `${user.firstName} ${user.lastName}` : 'Guest'}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-300">@{user?.email?.split('@')?.[0]}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl">
        <nav className="space-y-2">
          <Link to="/dashboard" className="flex items-center space-x-3 p-3 rounded-lg bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400">Feed</Link>
          <div className="mt-4">
            <div className="text-xs text-slate-500 mb-2">People</div>
            {people.map(p=> (
              <div key={p.id || p._id} className="flex items-center justify-between p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                <div className="flex items-center space-x-3">
                  <img src={p.avatar || 'https://via.placeholder.com/40'} className="w-8 h-8 rounded-full" />
                  <div>
                    <div className="text-sm font-medium">{p.firstName ? `${p.firstName} ${p.lastName}` : (p.name || 'User')}</div>
                    <div className="text-xs text-slate-500">@{(p.email || '').split('@')?.[0] || 'user'}</div>
                  </div>
                </div>
                <Link to={`/users/${p.id || p._id}`} className="text-sm text-indigo-600">View</Link>
              </div>
            ))}
          </div>
        </nav>
      </div>
    </aside>
  )
}
