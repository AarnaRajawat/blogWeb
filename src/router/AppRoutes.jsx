import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import BlogDetail from '../pages/BlogDetail'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog/:id" element={<BlogDetail />} />
      <Route path="*" element={
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
          <h1 className="text-5xl font-bold font-display text-gradient">404 - Not Found</h1>
          <p className="mt-4 text-slate-400 max-w-md">
            The page you are looking for does not exist or has been moved.
          </p>
          <a 
            href="/" 
            className="mt-8 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-medium shadow-lg shadow-violet-900/20 transition-all hover:-translate-y-0.5"
          >
            Go Back Home
          </a>
        </div>
      } />
    </Routes>
  )
}
