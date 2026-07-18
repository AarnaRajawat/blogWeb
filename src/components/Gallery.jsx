import React, { useState } from 'react'
import { Maximize2, X } from 'lucide-react'

export default function Gallery({ images }) {
  const [activeImage, setActiveImage] = useState(null)

  if (!images || images.length === 0) return null

  return (
    <div className="mt-12 border-t border-slate-900/60 pt-10">
      <h3 className="font-display font-bold text-2xl text-slate-100 mb-6 text-left">
        Media Showcase
      </h3>
      
      {/* Grid of gallery items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((imgUrl, index) => (
          <div 
            key={index}
            onClick={() => setActiveImage(imgUrl)}
            className="relative rounded-xl overflow-hidden aspect-video group cursor-pointer border border-slate-900/60 hover:border-violet-600/30 transition-all duration-300"
          >
            {/* Overlay hover effect */}
            <div className="absolute inset-0 bg-violet-950/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 z-10">
              <div className="w-10 h-10 rounded-full bg-slate-950/80 border border-slate-800 text-white flex items-center justify-center">
                <Maximize2 size={16} />
              </div>
            </div>

            <img
              src={imgUrl}
              alt={`Gallery image ${index + 1}`}
              className="w-full h-full object-cover transform scale-100 group-hover:scale-102 transition-transform duration-300"
            />
          </div>
        ))}
      </div>

      {/* Lightbox Modal overlay */}
      {activeImage && (
        <div 
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[100] flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setActiveImage(null)}
        >
          {/* Close button */}
          <button 
            onClick={() => setActiveImage(null)}
            className="absolute top-6 right-6 p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>

          {/* Large image */}
          <div 
            className="relative max-w-5xl w-full max-h-[85vh] rounded-2xl overflow-hidden border border-slate-800"
            onClick={(e) => e.stopPropagation()} // Stop closing when clicking image container
          >
            <img
              src={activeImage}
              alt="Expanded view"
              className="w-full h-auto max-h-[85vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  )
}
