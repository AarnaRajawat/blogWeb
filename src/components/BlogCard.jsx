import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Clock } from 'lucide-react'

export default function BlogCard({ blog }) {
  const { id, title, excerpt, author, publishedDate, category, coverImage, readTime } = blog;

  return (
    <article className="glass-card flex flex-col h-full rounded-2xl overflow-hidden group">
      {/* Cover Image Container */}
      <Link to={`/blog/${id}`} className="relative block overflow-hidden aspect-[16/10]">
        {/* Glow overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 z-10" />
        <img
          src={coverImage}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500"
        />
        {/* Category Badge overlay */}
        <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider text-white bg-slate-950/80 backdrop-blur-md border border-slate-800">
          {category}
        </span>
      </Link>

      {/* Card Body */}
      <div className="flex flex-col flex-grow p-6 text-left">
        {/* Date & Read time */}
        <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {publishedDate}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {readTime}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-xl text-slate-100 mb-3 group-hover:text-violet-400 transition-colors duration-300 line-clamp-2">
          <Link to={`/blog/${id}`}>{title}</Link>
        </h3>

        {/* Excerpt */}
        <p className="text-slate-400 text-sm font-light leading-relaxed mb-6 line-clamp-3">
          {excerpt}
        </p>

        {/* Divider */}
        <div className="border-t border-slate-900/60 my-auto pt-5 flex items-center justify-between">
          {/* Author Details */}
          <div className="flex items-center gap-3">
            <img
              src={author.avatar}
              alt={author.name}
              className="w-8 h-8 rounded-full border border-slate-800 object-cover"
            />
            <div>
              <p className="text-slate-200 text-xs font-medium">{author.name}</p>
              <p className="text-slate-500 text-[10px]">{author.role}</p>
            </div>
          </div>

          {/* Read More Button */}
          <Link
            to={`/blog/${id}`}
            className="flex items-center gap-1.5 text-xs font-semibold text-violet-400 hover:text-white transition-colors duration-300"
          >
            <span>Read More</span>
            <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  )
}
