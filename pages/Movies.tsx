
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter } from 'lucide-react';
import { MOVIES } from '../data/movies';
import CinematicImage from '../components/CinematicImage';

const Movies: React.FC = () => {
  const [filter, setFilter] = useState('ALL');
  
  const genres = ['ALL', ...Array.from(new Set(MOVIES.flatMap(m => m.genre))).sort()];

  const filteredMovies = filter === 'ALL' 
    ? MOVIES 
    : MOVIES.filter(m => m.genre.includes(filter));

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        <header className="mb-16">
          <span className="text-amber-500 text-xs font-bold tracking-[0.4em] block mb-2 uppercase">EXPLORE OUR UNIVERSE</span>
          <h1 className="text-5xl md:text-7xl cinematic-font mb-8 uppercase">Movies</h1>
          
          <div className="flex flex-wrap items-center gap-4 border-y border-white/10 py-6">
            <div className="flex items-center gap-2 text-zinc-500 mr-4">
              <Filter size={14} />
              <span className="text-[10px] font-black tracking-widest">GENRE</span>
            </div>
            {genres.map(g => (
              <button
                key={g}
                onClick={() => setFilter(g)}
                className={`text-[10px] font-black tracking-widest px-6 py-2 border transition-all uppercase ${filter === g ? 'bg-amber-600 text-white border-amber-600 shadow-[0_5px_20px_rgba(217,119,6,0.3)]' : 'border-white/10 text-zinc-500 hover:border-white/40 hover:text-white'}`}
              >
                {g}
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {filteredMovies.map((movie) => (
            <Link 
              to={`/movie/${movie.id}`} 
              key={movie.id}
              className="group"
            >
              <div className="relative aspect-[2/3] overflow-hidden bg-zinc-900 shadow-2xl transition-all duration-700 hover:shadow-[0_20px_60px_rgba(217,119,6,0.15)]">
                <CinematicImage 
                  src={movie.image} 
                  alt={movie.title}
                  className="w-full h-full grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
                
                {/* Overlay Details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-14 h-14 rounded-full border border-amber-500/50 backdrop-blur-sm flex items-center justify-center mb-4 transform scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-0 h-0 border-t-[7px] border-t-transparent border-l-[12px] border-l-amber-500 border-b-[7px] border-b-transparent ml-1"></div>
                    </div>
                    <span className="text-[10px] tracking-[0.4em] font-black text-white">VIEW DETAILS</span>
                  </div>
                </div>

                <div className="absolute top-4 left-4 z-20">
                   <span className="bg-amber-600 text-white text-[10px] font-black px-2 py-1 tracking-tighter">{movie.year}</span>
                </div>
              </div>

              <div className="mt-6 pl-2 border-l border-amber-600/0 group-hover:border-amber-600/50 transition-all duration-500">
                <h3 className="text-xl cinematic-font tracking-tight group-hover:text-amber-500 transition-colors uppercase">{movie.title}</h3>
                <div className="flex items-center gap-4 mt-2 text-[10px] text-zinc-500 font-bold tracking-[0.2em] uppercase">
                   <span>{movie.duration}</span>
                   <span className="w-1 h-1 bg-zinc-800 rounded-full"></span>
                   <span className="text-amber-500 flex items-center gap-1">★ {movie.rating}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Movies;
