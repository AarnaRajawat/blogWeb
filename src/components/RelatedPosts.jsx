import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Clock, ArrowRight } from 'lucide-react'

export default function RelatedPosts({ currentPostId, category, allBlogs }) {
  // Find related posts of the same category (exclude current)
  let related = allBlogs.filter(
    (blog) => blog.category === category && blog.id !== currentPostId
  )

  // If we don't have enough, fill in with any other posts (exclude current)
  if (related.length < 3) {
    const additional = allBlogs.filter(
      (blog) => blog.id !== currentPostId && !related.find((r) => r.id === blog.id)
    )
    related = [...related, ...additional].slice(0, 3)
  } else {
    related = related.slice(0, 3)
  }

  if (related.length === 0) return null

  return (
    <div className="mt-16 border-t border-slate-900/60 pt-12">
      <h3 className="font-display font-bold text-2xl text-slate-100 mb-8 text-left">
        Recommended Reads
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {related.map((post) => (
          <Link 
            key={post.id} 
            to={`/blog/${post.id}`}
            className="glass-card flex flex-col rounded-xl overflow-hidden group text-left h-full"
          >
            {/* Thumbnail */}
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider text-white bg-slate-950/80 border border-slate-800">
                {post.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex items-center gap-3 text-[10px] text-slate-500 mb-2">
                <span className="flex items-center gap-1">
                  <Calendar size={10} />
                  {post.publishedDate}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={10} />
                  {post.readTime}
                </span>
              </div>
              <h4 className="font-display font-bold text-sm text-slate-200 group-hover:text-violet-400 transition-colors line-clamp-2 mb-2">
                {post.title}
              </h4>
              <p className="text-slate-400 text-xs font-light line-clamp-2 leading-relaxed mb-4">
                {post.excerpt}
              </p>
              
              <div className="mt-auto pt-2 flex items-center gap-1 text-[11px] font-semibold text-violet-400 group-hover:text-white transition-colors">
                <span>Read Article</span>
                <ArrowRight size={12} className="transform group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
