import React from 'react'
import { Filter, Search } from 'lucide-react'

export default function TableOfContents({
  categories,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery
}) {
  return (
    <div className="glass-panel border border-slate-900/60 rounded-2xl p-4 md:p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Category Tabs */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase tracking-wider">
          <Filter size={14} className="text-violet-500" />
          <span>Quick Navigation By Category</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${isActive
                    ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-md shadow-violet-900/30'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
                  }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {/* Search Input */}

    </div>
  )
}
