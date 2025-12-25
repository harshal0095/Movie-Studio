
import React from 'react';

interface CinematicButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline';
  onClick?: () => void;
  className?: string;
}

const CinematicButton: React.FC<CinematicButtonProps> = ({ children, variant = 'primary', onClick, className = '' }) => {
  const baseStyles = "relative font-bold tracking-[0.3em] text-[10px] transition-all duration-700 overflow-hidden group uppercase active:scale-95";
  const primaryStyles = "bg-amber-600 text-white border border-amber-600";
  const outlineStyles = "border border-white/20 text-white hover:border-white/60";

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variant === 'primary' ? primaryStyles : outlineStyles} ${className}`}
    >
      <span className="relative z-10 flex items-center justify-center gap-3">{children}</span>
      
      {/* Shine Overlay */}
      <div className="absolute inset-0 bg-white/20 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-700 ease-out"></div>
      
      {/* Top Border Glow Animation */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-200/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1.5s]"></div>
    </button>
  );
};

export default CinematicButton;
