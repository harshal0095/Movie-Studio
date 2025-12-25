
import React from 'react';
import { GENRES } from '../data/movies';

const Genres: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        <header className="mb-20 text-center max-w-2xl mx-auto">
          <h1 className="text-5xl md:text-8xl cinematic-font mb-6">GENRES</h1>
          <p className="text-gray-500 tracking-widest text-sm font-medium leading-relaxed">
            DIVE INTO SPECIFIC REALMS OF STORYTELLING. FROM THE EDGES OF THE UNIVERSE TO THE DEPTHS OF THE HUMAN PSYCHE.
          </p>
        </header>

        <div className="space-y-32">
          {GENRES.map((genre, idx) => (
            <div 
              key={genre.id} 
              className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24`}
            >
              <div className="flex-1 w-full relative overflow-hidden group">
                <div className="aspect-[16/9] overflow-hidden">
                   <img 
                    src={genre.image} 
                    alt={genre.name}
                    className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
                  />
                </div>
                <div className="absolute inset-0 bg-rose-600/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>

              <div className="flex-1 max-w-lg">
                <span className="text-rose-600 text-[10px] font-black tracking-[0.5em] block mb-4">CATEGORY 0{idx + 1}</span>
                <h2 className="text-5xl md:text-7xl cinematic-font mb-6">{genre.name}</h2>
                <p className="text-xl text-gray-400 font-light leading-relaxed mb-10">
                  {genre.description} 
                  Experience curated narratives that define the {genre.name.toLowerCase()} category. Our collection features award-winning masterpieces and underground cult classics.
                </p>
                <button className="group relative text-xs font-bold tracking-[0.3em] flex items-center gap-4">
                  DISCOVER COLLECTION
                  <div className="w-12 h-[1px] bg-white group-hover:w-24 group-hover:bg-rose-600 transition-all duration-500"></div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Genres;
