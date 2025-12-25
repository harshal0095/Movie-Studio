
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Search, User, LogIn, UserPlus, Settings, LogOut, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { MOVIES } from '../data/movies';
import { useAudio } from './AudioManager';
import gsap from 'gsap';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { isMuted, toggleMute } = useAudio();
  const location = useLocation();
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'MOVIES', path: '/movies' },
    { name: 'GENRES', path: '/genres' },
    { name: 'GALLERY', path: '/gallery' },
    { name: 'ABOUT', path: '/about' },
    { name: 'CONTACT', path: '/contact' },
  ];

  const filteredSearch = MOVIES.filter(movie => 
    movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.genre.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()))
  ).slice(0, 5);

  const handleSearchSelect = (id: string) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    navigate(`/movie/${id}`);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-black/95 backdrop-blur-xl py-4 border-b border-white/5 shadow-2xl' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-4 md:px-12 flex justify-between items-center">
          <Link to="/" className="text-xl md:text-2xl font-black tracking-tighter cinematic-font group">
            <span className="text-white group-hover:text-amber-500 transition-colors uppercase">Aesthetix</span>
            <span className="text-amber-500 group-hover:text-white transition-colors">.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[10px] font-black tracking-[0.3em] transition-all hover:text-amber-500 relative py-2 ${location.pathname === link.path ? 'text-amber-500' : 'text-zinc-400'}`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-amber-500"></span>
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4 md:space-x-8">
            <button 
              onClick={toggleMute}
              className={`relative flex items-center gap-3 group px-4 py-2 rounded-full border border-white/5 bg-white/5 hover:bg-white/10 transition-all ${!isMuted ? 'text-amber-500 border-amber-500/20' : 'text-zinc-500'}`}
              title={isMuted ? "Unmute Ambient Sound" : "Mute Ambient Sound"}
            >
              <div className="flex items-end gap-[2px] h-3">
                {[0.4, 0.8, 0.6, 1.0, 0.5, 0.7].map((h, i) => (
                  <div 
                    key={i} 
                    className={`w-[2px] bg-current transition-all duration-300 ${!isMuted ? 'animate-bounce' : 'h-[2px]'}`} 
                    style={{ 
                      height: isMuted ? '2px' : `${h * 100}%`, 
                      animationDelay: `${i * 0.15}s`,
                      animationDuration: '1.5s'
                    }}
                  />
                ))}
              </div>
              <span className="text-[9px] font-black tracking-[0.2em] hidden md:block">{isMuted ? 'SOUND OFF' : 'SOUND ON'}</span>
              {!isMuted ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>

            <button 
              onClick={() => setIsSearchOpen(true)}
              className="text-zinc-400 hover:text-amber-500 transition-colors"
            >
              <Search size={18} />
            </button>
            
            <div className="relative" ref={userMenuRef}>
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className={`text-zinc-400 hover:text-amber-500 transition-colors p-2 rounded-full border border-transparent ${isUserMenuOpen ? 'border-amber-500/20 text-amber-500 bg-amber-500/5' : ''}`}
              >
                <User size={18} />
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-4 w-56 bg-zinc-900 border border-white/10 p-2 shadow-2xl z-[110]">
                  <div className="p-3 border-b border-white/5 mb-2">
                    <p className="text-[9px] font-black text-amber-500 tracking-widest uppercase mb-1">Guest Session</p>
                    <p className="text-xs font-bold text-white truncate">Login to sync watchlist</p>
                  </div>
                  <Link to="/login" onClick={() => setIsUserMenuOpen(false)} className="w-full flex items-center gap-3 px-3 py-2 text-[10px] font-bold tracking-widest text-zinc-400 hover:text-white hover:bg-white/5 transition-all">
                    <LogIn size={14} /> LOGIN
                  </Link>
                  <Link to="/register" onClick={() => setIsUserMenuOpen(false)} className="w-full flex items-center gap-3 px-3 py-2 text-[10px] font-bold tracking-widest text-zinc-400 hover:text-white hover:bg-white/5 transition-all">
                    <UserPlus size={14} /> REGISTER
                  </Link>
                  <button className="w-full flex items-center gap-3 px-3 py-2 text-[10px] font-bold tracking-widest text-zinc-400 hover:text-white hover:bg-white/5 transition-all border-t border-white/5 mt-2 pt-2">
                    <Settings size={14} /> SETTINGS
                  </button>
                </div>
              )}
            </div>

            <button 
              className="lg:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-black z-[120] lg:hidden transition-all duration-700 flex flex-col ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none translate-y-10'}`}>
          <div className="p-6 flex justify-between items-center border-b border-white/5">
             <span className="cinematic-font text-lg font-black tracking-widest">MENU</span>
             <button onClick={() => setIsMenuOpen(false)} className="text-white"><X size={24} /></button>
          </div>
          <div className="flex flex-col items-center justify-center flex-1 space-y-8 p-12">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`text-4xl font-black cinematic-font tracking-widest hover:text-amber-500 transition-all ${location.pathname === link.path ? 'text-amber-500' : 'text-zinc-600'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="p-12 border-t border-white/5 text-center">
            <p className="text-[10px] tracking-[0.4em] text-zinc-600 font-bold uppercase">&copy; Aesthetix Studios 2025</p>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-3xl flex flex-col p-6 md:p-24 animate-in fade-in duration-300">
          <div className="container mx-auto max-w-4xl w-full">
            <div className="flex justify-between items-center mb-12">
              <span className="text-amber-500 text-[10px] font-black tracking-[0.5em] uppercase">Global Search</span>
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="relative mb-20">
              <input 
                ref={searchInputRef}
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="TYPE TO EXPLORE..."
                className="w-full bg-transparent border-b-2 border-white/20 py-8 text-3xl md:text-6xl cinematic-font outline-none focus:border-amber-500 transition-colors placeholder:text-zinc-800"
              />
              <Search className="absolute right-0 top-1/2 -translate-y-1/2 text-zinc-700" size={40} />
            </div>

            <div className="space-y-6">
              {searchQuery && filteredSearch.length > 0 ? (
                filteredSearch.map(movie => (
                  <button 
                    key={movie.id}
                    onClick={() => handleSearchSelect(movie.id)}
                    className="flex items-center gap-8 w-full group p-4 hover:bg-white/5 transition-all text-left"
                  >
                    <div className="w-16 h-24 overflow-hidden border border-white/10">
                      <img src={movie.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" alt="" />
                    </div>
                    <div>
                      <h4 className="text-xl md:text-2xl cinematic-font uppercase tracking-tight group-hover:text-amber-500 transition-colors">{movie.title}</h4>
                      <p className="text-[10px] tracking-widest text-zinc-500 font-bold mt-1 uppercase">{movie.genre.join(' / ')} • {movie.year}</p>
                    </div>
                    <ArrowRight className="ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all text-amber-500" />
                  </button>
                ))
              ) : searchQuery ? (
                <div className="py-20 text-center">
                  <p className="text-zinc-600 text-xl font-bold tracking-widest">NO RESULTS FOUND IN THIS REALM</p>
                </div>
              ) : (
                <div>
                   <p className="text-zinc-600 text-[10px] font-black tracking-[0.3em] mb-8 uppercase">Suggested Titles</p>
                   <div className="flex flex-wrap gap-4">
                      {MOVIES.slice(0, 4).map(m => (
                        <button key={m.id} onClick={() => handleSearchSelect(m.id)} className="px-6 py-3 border border-white/5 hover:border-amber-500/40 text-[10px] font-bold tracking-widest hover:text-amber-500 transition-all">
                          {m.title}
                        </button>
                      ))}
                   </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
