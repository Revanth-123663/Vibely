import React, { useEffect } from 'react'

export default function Toast({ message, onClose, duration = 3000 }){
  useEffect(()=>{
    if (!message) return
    const t = setTimeout(()=>{ if (onClose) onClose() }, duration)
    return ()=> clearTimeout(t)
  }, [message, duration, onClose])

  if (!message) return null

  return (
    <div className="fixed right-4 bottom-6 z-50">
      <div className="bg-white dark:bg-slate-800 border rounded-md px-4 py-2 shadow">
        <div className="text-sm text-slate-900 dark:text-white">{message}</div>
      </div>
    </div>
  )
}
