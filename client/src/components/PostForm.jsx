import React, { useState, useContext } from 'react'
import api from '../api'
import { AuthContext } from '../context/AuthContext'

export default function PostForm({ onPosted }){
  const [content, setContent] = useState('')
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const { user } = useContext(AuthContext)

  const submit = async (e) => {
    e.preventDefault()
    if (!content && !file) return
    setLoading(true)
    try {
      let media = null
      if (file) {
        const fd = new FormData()
        fd.append('file', file)
        const up = await api.post('/uploads', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
        media = up.data.url
      }
      const body = { content, media }
      await api.post('/posts/create', body)
      setContent('')
      setFile(null)
      if (onPosted) onPosted()
    } catch (err) {
      console.error(err)
    } finally { setLoading(false) }
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl">
      <div className="flex space-x-4">
        <img src={user?.avatar || 'https://via.placeholder.com/40'} alt="Profile" className="w-10 h-10 rounded-full" />
        <form className="flex-1" onSubmit={submit}>
          <textarea value={content} onChange={e=>setContent(e.target.value)} placeholder="What's on your mind?" rows={3} className="w-full px-4 py-3 bg-white dark:bg-slate-700 border rounded-lg text-slate-900 dark:text-white" />
          <div className="flex justify-between items-center mt-3">
            <div className="flex items-center space-x-2">
              <label className="p-2 text-gray-600 dark:text-gray-300 hover:text-indigo-600 cursor-pointer">
                <input type="file" className="hidden" onChange={e=>setFile(e.target.files[0])} />
                <span>📷</span>
              </label>
            </div>
            <button disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg">{loading? 'Posting...' : 'Post'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
