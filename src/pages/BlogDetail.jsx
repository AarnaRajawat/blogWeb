import React, { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { blogs } from '../data/blogs'
import Gallery from '../components/Gallery'
import RelatedPosts from '../components/RelatedPosts'
import { ArrowLeft, Calendar, Clock, ChevronRight, MessageSquare, Heart } from 'lucide-react'

export default function BlogDetail() {
  const { id } = useParams()
  
  // Find matching blog post
  const blog = blogs.find((b) => b.id === id)

  // Scroll to top on page load or ID change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!blog) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <h1 className="text-4xl font-bold font-display text-gradient">Post Not Found</h1>
        <p className="mt-4 text-slate-400 max-w-md">
          The blog post you are trying to view does not exist. It may have been deleted.
        </p>
        <Link 
          to="/" 
          className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-medium shadow-lg transition-all"
        >
          <ArrowLeft size={16} />
          <span>Back to Blogs</span>
        </Link>
      </div>
    )
  }

  return (
    <article className="max-w-4xl mx-auto w-full animate-slide-up text-left">
      {/* Breadcrumbs & Back Button */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors group"
        >
          <ArrowLeft size={16} className="transform group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Blogs</span>
        </Link>

        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
          <Link to="/" className="hover:text-slate-300">Blogs</Link>
          <ChevronRight size={12} />
          <span className="text-violet-400 bg-violet-950/20 px-2 py-0.5 rounded border border-violet-900/30">
            {blog.category}
          </span>
        </div>
      </div>

      {/* Header Info */}
      <header className="mb-8">
        <h1 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight text-white mb-6 leading-tight">
          {blog.title}
        </h1>

        {/* Author / Date / Time */}
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-slate-900/60 pb-6">
          <div className="flex items-center gap-3">
            <img
              src={blog.author.avatar}
              alt={blog.author.name}
              className="w-12 h-12 rounded-full border border-slate-800 object-cover"
            />
            <div>
              <p className="text-slate-200 font-semibold text-sm">{blog.author.name}</p>
              <p className="text-slate-500 text-xs">{blog.author.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-400 font-light">
            <span className="flex items-center gap-1.5 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-800">
              <Calendar size={13} className="text-violet-400" />
              {blog.publishedDate}
            </span>
            <span className="flex items-center gap-1.5 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-800">
              <Clock size={13} className="text-pink-400" />
              {blog.readTime}
            </span>
          </div>
        </div>
      </header>

      {/* Main Cover Image */}
      <div className="relative rounded-2xl overflow-hidden aspect-[21/10] mb-12 border border-slate-900/60 shadow-2xl">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Blog Article Content Body */}
      <div className="prose prose-invert max-w-none text-slate-300 space-y-6 text-base leading-relaxed font-light">
        {blog.content.map((section, idx) => {
          switch (section.type) {
            case 'paragraph':
              return (
                <p key={idx} className="text-slate-300 font-light text-base md:text-lg leading-relaxed">
                  {section.text}
                </p>
              )
            case 'heading':
              return (
                <h2 
                  key={idx} 
                  className="font-display font-bold text-2xl md:text-3xl text-slate-100 pt-6 pb-2"
                >
                  {section.text}
                </h2>
              )
            case 'quote':
              return (
                <blockquote 
                  key={idx} 
                  className="pl-5 border-l-4 border-violet-500 my-8 py-2 bg-slate-900/30 rounded-r-xl border-r border-y border-slate-900/50 pr-4"
                >
                  <p className="italic text-slate-200 font-normal text-lg">
                    "{section.text}"
                  </p>
                </blockquote>
              )
            case 'image':
              return (
                <figure key={idx} className="my-8 space-y-2.5">
                  <div className="rounded-xl overflow-hidden border border-slate-900/60 max-h-[450px]">
                    <img 
                      src={section.url} 
                      alt={section.caption || 'Article graphic'} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {section.caption && (
                    <figcaption className="text-xs text-slate-500 text-center italic">
                      {section.caption}
                    </figcaption>
                  )}
                </figure>
              )
            default:
              return null
          }
        })}
      </div>

      {/* Gallery Showcase */}
      <Gallery images={blog.gallery} />

      {/* Related Posts Recommendations */}
      <RelatedPosts 
        currentPostId={blog.id} 
        category={blog.category} 
        allBlogs={blogs} 
      />
    </article>
  )
}
