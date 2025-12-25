
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, Star, Zap, MoveRight, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CinematicButton from '../components/CinematicButton';
import MagneticButton from '../components/MagneticButton';
import ThreeScene from '../components/ThreeScene';
import CinematicImage from '../components/CinematicImage';
import { useAudio } from '../components/AudioManager';
import { MOVIES } from '../data/movies';

gsap.registerPlugin(ScrollTrigger);

const HERO_REEL = [
  {
    ...MOVIES[0],
    tag: "AESTHETIX PRESTIGE",
    backdrop: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1920",
    color: "#d97706"
  },
  {
    ...MOVIES[1],
    tag: "GOLDEN ERA SERIES",
    backdrop: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=1920",
    color: "#c2410c"
  },
  {
    ...MOVIES[2],
    tag: "OBSIDIAN ANTHOLOGY",
    backdrop: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=1920",
    color: "#7c2d12"
  }
];

const Home: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { playWhoosh, setSection } = useAudio();

  // Auto-slide logic
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 10000);
    return () => clearInterval(timer);
  }, [activeSlide]);

  const handleNext = () => {
    const next = (activeSlide + 1) % HERO_REEL.length;
    transitionSlide(next);
  };

  const handlePrev = () => {
    const prev = (activeSlide - 1 + HERO_REEL.length) % HERO_REEL.length;
    transitionSlide(prev);
  };

  const transitionSlide = (index: number) => {
    playWhoosh();
    gsap.to(heroContentRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.4,
      onComplete: () => {
        setActiveSlide(index);
        gsap.to(heroContentRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out"
        });
      }
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Parallax
      gsap.to(parallaxRef.current, {
        y: '30%',
        scale: 1.15,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Spotlight Reveal & Image Parallax
      const spotlightCards = gsap.utils.toArray('.spotlight-card');
      spotlightCards.forEach((card: any) => {
        // Reveal animation
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          }
        });

        // Background parallax for each spotlight card
        const img = card.querySelector('.spotlight-parallax-img');
        if (img) {
          gsap.to(img, {
            y: '10%',
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          });
        }
      });

      // Audio Section Tracking
      ScrollTrigger.create({
        trigger: ".hero-section",
        start: "top center",
        onEnter: () => setSection('hero'),
        onEnterBack: () => setSection('hero')
      });
      ScrollTrigger.create({
        trigger: ".spotlight-section",
        start: "top center",
        onEnter: () => setSection('spotlight'),
        onEnterBack: () => setSection('spotlight')
      });
      ScrollTrigger.create({
        trigger: ".narrative-section",
        start: "top center",
        onEnter: () => setSection('narrative'),
        onEnterBack: () => setSection('narrative')
      });
      ScrollTrigger.create({
        trigger: ".trending-section",
        start: "top center",
        onEnter: () => setSection('trending'),
        onEnterBack: () => setSection('trending')
      });
      ScrollTrigger.create({
        trigger: ".final-cta",
        start: "top center",
        onEnter: () => setSection('cta'),
        onEnterBack: () => setSection('cta')
      });

      // Other Animations
      gsap.from(".hero-init", {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.3
      });

      gsap.utils.toArray('.reveal-text').forEach((text: any) => {
        gsap.from(text, {
          y: 30,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: text,
            start: "top 90%",
            toggleActions: "play none none reverse"
          }
        });
      });

      gsap.from('.movie-card', {
        y: 60,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: '.movie-grid',
          start: "top 85%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const slide = HERO_REEL[activeSlide];

  return (
    <div ref={containerRef} className="relative bg-[#020202] w-full overflow-x-hidden selection:bg-amber-600">
      
      {/* SECTION 1: CINEMATIC HERO SLIDER */}
      <section className="hero-section relative h-[90vh] md:h-screen w-full flex items-center overflow-hidden z-40 bg-black">
        <div ref={parallaxRef} className="absolute inset-0 z-0 h-[120%] -top-[10%] will-change-transform">
          <CinematicImage 
            key={slide.backdrop}
            src={slide.backdrop} 
            alt="Hero Background"
            className="w-full h-full opacity-40 brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#020202] via-transparent to-transparent"></div>
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <ThreeScene color={slide.color} />
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-12 relative z-10">
          <div ref={heroContentRef} className="max-w-4xl">
            <div className="hero-init flex items-center gap-3 mb-6 md:mb-8">
              <span className="w-8 md:w-12 h-[1px] bg-amber-500"></span>
              <span className="text-amber-500 text-[10px] md:text-xs font-black tracking-[0.5em] md:tracking-[0.8em] uppercase">
                {slide.tag}
              </span>
            </div>
            <h1 className="hero-init text-4xl sm:text-6xl md:text-8xl cinematic-font leading-[1.1] mb-6 md:mb-8 uppercase tracking-tighter text-white">
              {slide.title}
            </h1>
            <p className="hero-init text-sm md:text-xl text-zinc-400 font-medium leading-relaxed mb-10 md:mb-12 max-w-2xl border-l-[1px] border-amber-500/30 pl-6 md:pl-10">
              {slide.description}
            </p>
            <div className="hero-init flex flex-col sm:flex-row gap-6 sm:gap-12 items-start sm:items-center">
              <MagneticButton>
                <CinematicButton className="bg-amber-600 border-amber-600 px-10 md:px-14 py-5 md:py-7 text-[10px] md:text-xs font-black tracking-[0.3em] shadow-xl">
                  <div className="flex items-center gap-3">
                    <Play size={14} fill="white" /> WATCH TRAILER
                  </div>
                </CinematicButton>
              </MagneticButton>
              <Link to={`/movie/${slide.id}`}>
                <MagneticButton>
                  <button className="group text-white text-[9px] md:text-[10px] font-black tracking-[0.4em] flex items-center gap-4 md:gap-6 uppercase opacity-60 hover:opacity-100 transition-all">
                    DETAILS
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                      <ArrowRight size={12} />
                    </div>
                  </button>
                </MagneticButton>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 md:bottom-16 left-4 md:left-auto right-4 md:right-12 z-50 flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <div className="flex gap-2 md:gap-4 order-2 md:order-1">
            {HERO_REEL.map((_, i) => (
              <button 
                key={i}
                onClick={() => transitionSlide(i)}
                className={`h-0.5 transition-all duration-500 ${activeSlide === i ? 'bg-amber-500 w-12 md:w-20' : 'bg-white/10 w-8 md:w-12'}`}
              />
            ))}
          </div>
          <div className="flex gap-3 md:gap-4 order-1 md:order-2">
             <button onClick={handlePrev} className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-amber-500 transition-colors">
               <ChevronLeft size={18} />
             </button>
             <button onClick={handleNext} className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-amber-500 transition-colors">
               <ChevronRight size={18} />
             </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE FEATURED SPOTLIGHT */}
      <section className="spotlight-section relative bg-[#050505] py-32 md:py-48 overflow-hidden z-30">
        <div className="container mx-auto px-4 md:px-12">
          <div className="max-w-4xl mb-20 md:mb-32">
            <span className="text-amber-500 text-[10px] font-black tracking-[0.6em] block mb-4 uppercase opacity-60">Director's Elite Showcase</span>
            <h2 className="text-5xl md:text-8xl cinematic-font uppercase tracking-tighter leading-none mb-8">The Spotlight <br/><span className="text-amber-500 italic">Prestige</span></h2>
            <div className="w-24 h-1 bg-amber-500/30 mb-8"></div>
            <p className="text-zinc-500 text-base md:text-xl max-w-2xl font-medium leading-relaxed border-l border-white/10 pl-8">
              A curated anthology of cinematic mastery. These selected works represent our most profound explorations into light, shadow, and human narrative.
            </p>
          </div>

          <div className="space-y-12 md:space-y-32">
            {/* Main Featured Highlight */}
            {MOVIES.slice(0, 1).map((movie) => (
              <div key={movie.id} className="spotlight-card relative group">
                <Link to={`/movie/${movie.id}`} className="block relative aspect-[16/9] overflow-hidden bg-zinc-950 border border-white/5 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
                  <div className="spotlight-parallax-img absolute -inset-[15%] z-0">
                    <CinematicImage src={movie.backdrop} alt={movie.title} className="w-full h-full grayscale brightness-50 transition-all duration-1000 group-hover:grayscale-0 group-hover:brightness-90 scale-[1.1]" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90 transition-opacity group-hover:opacity-70"></div>
                  <div className="absolute inset-0 p-10 md:p-20 flex flex-col justify-end z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="px-4 py-2 bg-amber-600 text-[9px] font-black tracking-widest text-white uppercase shadow-lg">Featured Archive</div>
                      <div className="flex items-center gap-2">
                        <Star size={12} className="text-amber-500" fill="currentColor" />
                        <span className="text-amber-500 text-[10px] font-black tracking-widest uppercase">{movie.rating} Prestige Score</span>
                      </div>
                    </div>
                    <h3 className="text-4xl md:text-7xl cinematic-font uppercase tracking-tight mb-8 group-hover:text-amber-500 transition-colors duration-700 leading-none">{movie.title}</h3>
                    <p className="text-zinc-400 text-sm md:text-lg max-w-xl mb-10 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700 delay-100">
                      {movie.description}
                    </p>
                    <div className="w-24 md:w-40 h-1 bg-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-left"></div>
                  </div>
                </Link>
              </div>
            ))}

            {/* Sub-spotlight Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
              {MOVIES.slice(1, 3).map((movie) => (
                <div key={movie.id} className="spotlight-card relative group">
                  <Link to={`/movie/${movie.id}`} className="block relative aspect-[16/10] overflow-hidden bg-zinc-950 border border-white/5 shadow-2xl">
                    <div className="spotlight-parallax-img absolute -inset-[15%] z-0">
                      <CinematicImage src={movie.backdrop} alt={movie.title} className="w-full h-full grayscale brightness-50 transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-90 scale-[1.1]" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-95 transition-opacity group-hover:opacity-75"></div>
                    <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-10">
                      <span className="text-white/40 text-[9px] md:text-[10px] font-black tracking-[0.4em] mb-3 uppercase">ARCHIVE_SERIES_{movie.year}</span>
                      <h3 className="text-2xl md:text-4xl cinematic-font uppercase tracking-tight mb-6 group-hover:text-amber-500 transition-colors duration-500 leading-tight">{movie.title}</h3>
                      <div className="w-16 md:w-24 h-1 bg-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE NARRATIVE */}
      <section className="narrative-section relative py-32 md:py-48 bg-black flex items-center justify-center z-25 overflow-hidden">
        <div className="container mx-auto px-4 md:px-12 text-center max-w-5xl">
          <div className="space-y-12 md:space-y-16">
            <h2 className="reveal-text text-2xl sm:text-3xl md:text-5xl cinematic-font uppercase leading-tight tracking-tighter text-zinc-300">
              Capturing the <span className="text-amber-500 italic">unseen</span> through <br className="hidden md:block" /> precise cinematic engineering.
            </h2>
            <div className="reveal-text w-[1px] h-20 md:h-32 bg-gradient-to-b from-amber-500 to-transparent mx-auto"></div>
            <p className="reveal-text text-zinc-500 text-[9px] md:text-xs tracking-[0.3em] md:tracking-[0.4em] font-black uppercase">Defining the Modern Mythology</p>
          </div>
        </div>
      </section>

      {/* SECTION 4: TRENDING REEL */}
      <section className="trending-section relative py-20 md:py-32 bg-[#020202] z-20">
        <div className="container mx-auto px-4 md:px-12 mb-12 md:mb-16 flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-white/5 pb-8 md:pb-10 gap-4 sm:gap-0">
          <div>
            <span className="reveal-text text-amber-500 text-[10px] font-black tracking-[0.5em] block mb-3 md:mb-4 uppercase">Global Feed</span>
            <h2 className="reveal-text text-3xl md:text-5xl cinematic-font uppercase tracking-tighter leading-none">Current Motion</h2>
          </div>
          <Link to="/movies" className="flex items-center gap-3 text-[9px] md:text-[10px] font-black tracking-[0.3em] text-zinc-500 hover:text-white transition-colors uppercase group">
            All Works <MoveRight size={14} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
        <div className="movie-grid container mx-auto px-4 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {MOVIES.map((movie) => (
            <Link to={`/movie/${movie.id}`} key={movie.id} className="movie-card group">
              <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900 shadow-xl transition-all duration-700 hover:scale-[1.02] hover:shadow-[0_15px_40px_rgba(217,119,6,0.1)]">
                <CinematicImage src={movie.image} alt={movie.title} className="w-full h-full grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                <div className="absolute inset-0 border border-amber-500/0 group-hover:border-amber-500/10 transition-all duration-700"></div>
                <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap size={10} className="text-amber-500" fill="currentColor" />
                    <span className="text-[8px] md:text-[9px] font-black tracking-[0.2em] text-white/40 uppercase">{movie.genre[0]}</span>
                  </div>
                  <h4 className="text-lg md:text-xl cinematic-font uppercase tracking-tighter leading-none group-hover:text-amber-500 transition-colors">{movie.title}</h4>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 5: FINAL ODYSSEY */}
      <section className="final-cta relative h-[80vh] md:h-screen flex items-center justify-center bg-black z-10 overflow-hidden">
        <div className="cta-bg absolute inset-0 z-0">
           <CinematicImage src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1920" alt="CTA Background" className="w-full h-full opacity-20 brightness-[0.2]" />
        </div>
        <div className="text-center max-w-4xl relative z-10 px-4 md:px-6">
          <span className="reveal-text text-amber-500 text-[10px] md:text-xs font-black tracking-[1.5em] md:tracking-[2em] mb-8 md:mb-12 block uppercase opacity-50">Legacy in Motion</span>
          <h2 className="reveal-text text-4xl sm:text-6xl md:text-8xl cinematic-font mb-12 md:mb-16 uppercase leading-tight tracking-tighter text-white">
            Vision is <br /> <span className="text-amber-500 italic">Eternal.</span>
          </h2>
          <div className="reveal-text flex flex-col sm:flex-row justify-center gap-6 md:gap-10">
            <MagneticButton>
              <CinematicButton className="bg-amber-600 border-amber-600 px-12 md:px-20 py-6 md:py-8 text-[10px] md:text-[11px] font-black tracking-[0.4em] md:tracking-[0.5em] shadow-2xl">
                JOIN THE STUDIO
              </CinematicButton>
            </MagneticButton>
            <MagneticButton>
              <Link to="/contact" className="px-12 md:px-20 py-6 md:py-8 text-[10px] md:text-[11px] font-black tracking-[0.4em] md:tracking-[0.5em] border border-white/10 hover:border-white/40 transition-all inline-block uppercase bg-transparent text-white hover:bg-white hover:text-black">
                PARTNERSHIPS
              </Link>
            </MagneticButton>
          </div>
          <div className="mt-20 md:mt-32 opacity-20 flex flex-col items-center gap-8 md:gap-10">
            <div className="w-[1px] h-24 md:h-32 bg-amber-500/40"></div>
            <p className="text-[8px] md:text-[9px] tracking-[0.8em] md:tracking-[1em] font-black uppercase text-zinc-500">MMXII - MMXXV Aesthetix Global</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
