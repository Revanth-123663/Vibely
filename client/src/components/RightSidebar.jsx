import React from 'react'

export default function RightSidebar(){
  return (
    <aside className="lg:col-span-1 space-y-6">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Trending Topics</h3>
        <div className="space-y-3">
          <a href="#" className="block p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <div className="font-medium text-slate-900 dark:text-white">#WebDevelopment</div>
            <div className="text-sm text-slate-600 dark:text-slate-300">1.2K posts</div>
          </a>
          <a href="#" className="block p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <div className="font-medium text-slate-900 dark:text-white">#AIRevolution</div>
            <div className="text-sm text-slate-600 dark:text-slate-300">856 posts</div>
          </a>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Suggested Connections</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src="https://via.placeholder.com/40" alt="Profile" className="w-10 h-10 rounded-full" />
              <div>
                <div className="font-medium text-slate-900 dark:text-white">Alex Turner</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">@alext</div>
              </div>
            </div>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-lg text-sm">Follow</button>
          </div>
        </div>
      </div>
    </aside>
  )
}
