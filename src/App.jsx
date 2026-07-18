import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './router/AppRoutes'
import { BookOpen, Github, Heart } from 'lucide-react'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#060913] text-slate-100 flex flex-col font-sans selection:bg-purple-600/30 selection:text-purple-200">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-50 glass-panel border-b border-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <a href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-violet-900/30 group-hover:scale-105 transition-all duration-300">
                <BookOpen size={20} className="group-hover:rotate-6 transition-transform" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
                Chronicle<span className="text-violet-500">.</span>
              </span>
            </a>

            {/* <nav className="flex items-center gap-6">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900 transition-colors"
                aria-label="GitHub Repository"
              >
                <Github size={20} />
              </a>
            </nav> */}
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
          <AppRoutes />
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-900/60 bg-slate-950/80 py-8 mt-12 text-slate-500 text-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-display font-semibold text-slate-400">Chronicle</span>
              <span>&copy; {new Date().getFullYear()} - All rights reserved.</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Crafted with</span>
              <Heart size={14} className="text-rose-500 fill-rose-500 animate-pulse" />
              <span>using React + Vite + Tailwind CSS</span>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
