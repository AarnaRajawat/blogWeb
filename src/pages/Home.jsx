import React, { useState } from 'react'
import { blogs } from '../data/blogs'
import Banner from '../components/Banner'
import TableOfContents from '../components/TableOfContents'
import BlogCard from '../components/BlogCard'
import { Ban } from 'lucide-react'

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  // Dynamically compute unique categories
  const categories = ['All', ...new Set(blogs.map((b) => b.category))]

  // Filter logic
  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory
    const matchesSearch = 
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.category.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesCategory && matchesSearch
  })

  return (
    <div className="w-full flex flex-col animate-slide-up">
      {/* Hero Banner */}
      <Banner />

      {/* Categories & Search Panel */}
      <TableOfContents 
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Blog Cards Grid */}
      {filteredBlogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-2xl bg-slate-900/40 border border-slate-900/60">
          <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mb-4">
            <Ban size={20} />
          </div>
          <h3 className="font-display font-semibold text-lg text-slate-200">No articles found</h3>
          <p className="text-slate-400 text-sm mt-2 max-w-sm">
            We couldn't find any articles matching your search query or selected category filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery('')
              setSelectedCategory('All')
            }}
            className="mt-6 px-4 py-2 text-xs font-semibold text-violet-400 hover:text-white border border-slate-800 hover:border-slate-700 bg-slate-900 rounded-lg transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  )
}
