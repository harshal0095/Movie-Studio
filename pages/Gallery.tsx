
import React from 'react';
import { GALLERY } from '../data/movies';

const Gallery: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        <header className="mb-20">
          <h1 className="text-5xl md:text-7xl cinematic-font mb-4">GALLERY</h1>
          <div className="flex items-center gap-4">
            <div className="h-[2px] w-20 bg-rose-600"></div>
            <span className="text-xs tracking-[0.4em] font-bold text-gray-500 uppercase">Production Stills & BTS</span>
          </div>
        </header>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {GALLERY.map((item) => (
            <div 
              key={item.id} 
              className="relative group overflow-hidden bg-zinc-900 cursor-none clickable"
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full object-cover transition-all duration-700 group-hover:scale-110 filter brightness-75 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-[10px] font-black text-rose-600 tracking-widest mb-1">{item.category}</span>
                <h3 className="text-xl cinematic-font">{item.title}</h3>
              </div>
              
              {/* Animated Border */}
              <div className="absolute inset-4 border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-95 group-hover:scale-100"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
