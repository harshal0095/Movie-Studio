
import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Play, Plus, Share2, Calendar, Clock, Star } from 'lucide-react';
import CinematicButton from '../components/CinematicButton';
import { MOVIES } from '../data/movies';

const MovieDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const movie = MOVIES.find(m => m.id === id);

  if (!movie) return <Navigate to="/movies" />;

  return (
    <div className="bg-[#050505] min-h-screen">
      {/* Immersive Banner */}
      <section className="relative h-[85vh] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={movie.backdrop} 
            alt={movie.title}
            className="w-full h-full object-cover brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent"></div>
        </div>

        <div className="absolute bottom-0 left-0 w-full pb-20">
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row gap-12 items-end">
              <div className="hidden md:block w-64 aspect-[2/3] shadow-2xl relative z-10 transform -translate-y-12">
                <img src={movie.image} className="w-full h-full object-cover border border-white/10" alt="Poster" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  {movie.genre.map(g => (
                    <span key={g} className="text-[10px] font-bold tracking-[0.2em] px-3 py-1 bg-white/10 backdrop-blur-md rounded-full">{g.toUpperCase()}</span>
                  ))}
                </div>
                <h1 className="text-5xl md:text-8xl cinematic-font mb-6">{movie.title}</h1>
                
                <div className="flex flex-wrap items-center gap-8 mb-8 text-gray-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-rose-600" />
                    <span className="text-sm font-bold tracking-widest">{movie.year}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={18} className="text-rose-600" />
                    <span className="text-sm font-bold tracking-widest">{movie.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star size={18} className="text-yellow-500" fill="currentColor" />
                    <span className="text-sm font-bold tracking-widest">{movie.rating} / 10</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <CinematicButton>
                    <div className="flex items-center gap-2">
                      <Play size={16} fill="white" /> WATCH NOW
                    </div>
                  </CinematicButton>
                  <CinematicButton variant="outline">
                    <div className="flex items-center gap-2">
                      <Plus size={16} /> ADD TO LIST
                    </div>
                  </CinematicButton>
                  <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
                    <Share2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            <div className="lg:col-span-2">
              <h2 className="text-3xl cinematic-font mb-8 border-l-4 border-rose-600 pl-6">THE STORY</h2>
              <p className="text-xl text-gray-400 font-light leading-relaxed mb-12">
                {movie.description}
                <br /><br />
                Deep in the uncharted territories of human emotion and discovery, {movie.title} challenges our perception of reality. 
                With breathtaking cinematography and a haunting score, it takes the audience on a journey that defines modern cinema.
              </p>

              {movie.cast.length > 0 && (
                <div className="mt-20">
                  <h2 className="text-3xl cinematic-font mb-10">THE CAST</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {movie.cast.map(person => (
                      <div key={person.name} className="group text-center">
                        <div className="aspect-square overflow-hidden rounded-full mb-4 border-2 border-transparent group-hover:border-rose-600 transition-all p-1">
                           <img src={person.image} alt={person.name} className="w-full h-full object-cover rounded-full filter grayscale group-hover:grayscale-0" />
                        </div>
                        <h4 className="font-bold tracking-wider">{person.name}</h4>
                        <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">{person.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="bg-zinc-900/50 p-10 border border-white/5 sticky top-32">
                <h3 className="text-xl cinematic-font mb-8">PRODUCTION INFO</h3>
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-white/5 pb-4">
                    <span className="text-xs text-gray-500 tracking-[0.2em] font-bold">DIRECTOR</span>
                    <span className="text-xs font-bold">Christopher Nolan</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-4">
                    <span className="text-xs text-gray-500 tracking-[0.2em] font-bold">WRITER</span>
                    <span className="text-xs font-bold">Jonathan Nolan</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-4">
                    <span className="text-xs text-gray-500 tracking-[0.2em] font-bold">STUDIO</span>
                    <span className="text-xs font-bold">Aesthetix Pictures</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500 tracking-[0.2em] font-bold">RELEASE</span>
                    <span className="text-xs font-bold">Dec 14, {movie.year}</span>
                  </div>
                </div>
                
                <div className="mt-12">
                  <h4 className="text-[10px] font-bold tracking-[0.4em] mb-4 text-rose-500">TAGS</h4>
                  <div className="flex flex-wrap gap-2">
                    {movie.genre.map(tag => (
                      <span key={tag} className="text-[9px] font-bold px-2 py-1 border border-white/10 text-gray-500">#{tag.toUpperCase()}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MovieDetails;
