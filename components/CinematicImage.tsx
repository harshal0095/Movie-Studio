
import React, { useState, useEffect } from 'react';

interface CinematicImageProps {
  src: string;
  alt: string;
  className?: string;
}

const CinematicImage: React.FC<CinematicImageProps> = ({ src, alt, className = "" }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Pre-check for image availability to prevent empty frames
  useEffect(() => {
    if (!src) {
      setHasError(true);
      setIsLoading(false);
      return;
    }

    const img = new Image();
    img.src = src;
    img.onload = () => setIsLoading(false);
    img.onerror = () => {
      setIsLoading(false);
      setHasError(true);
    };
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-[#0a0a0a] ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div className="w-full h-full animate-pulse bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 bg-[length:200%_100%] opacity-50"></div>
        </div>
      )}
      
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950 p-4 text-center border border-white/5">
          <div className="w-8 h-8 rounded-full border border-amber-500/20 flex items-center justify-center mb-3">
            <span className="text-amber-500/40 text-[10px]">!</span>
          </div>
          <span className="text-[8px] font-black text-amber-500/30 uppercase tracking-[0.3em]">Frame Missing</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover transition-all duration-[1.5s] ease-[cubic-bezier(0.23,1,0.32,1)] ${isLoading ? 'opacity-0 scale-110 blur-xl' : 'opacity-100 scale-100 blur-0'}`}
        />
      )}
      
      {/* Cinematic Vignette Overlay for all images */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
    </div>
  );
};

export default CinematicImage;
